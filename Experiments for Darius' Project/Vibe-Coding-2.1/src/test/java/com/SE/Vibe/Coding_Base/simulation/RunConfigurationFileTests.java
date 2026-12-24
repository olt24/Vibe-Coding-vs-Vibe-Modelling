package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/** Export and import of run configurations over HTTP (SRS SIM-8, SIM-9, AC-12). */
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT,
		properties = "spring.datasource.url=jdbc:h2:mem:files;DB_CLOSE_DELAY=-1")
class RunConfigurationFileTests {

	@Autowired
	private TestRestTemplate rest;

	@Autowired
	private ObjectMapper mapper;

	private ResponseEntity<JsonNode> post(String url, byte[] body, MediaType type) {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(type);
		return rest.postForEntity(url, new HttpEntity<>(body, headers), JsonNode.class);
	}

	private JsonNode start(String request) {
		ResponseEntity<JsonNode> response = post("/api/simulations", request.getBytes(StandardCharsets.UTF_8),
				MediaType.APPLICATION_JSON);
		assertEquals(HttpStatus.CREATED, response.getStatusCode());
		return response.getBody();
	}

	private ResponseEntity<JsonNode> importFile(String content) {
		return post("/api/simulations/import", content.getBytes(StandardCharsets.UTF_8), MediaType.APPLICATION_JSON);
	}

	private ResponseEntity<byte[]> export(long id) {
		return rest.getForEntity("/api/simulations/" + id + "/export", byte[].class);
	}

	private int runCount() {
		return rest.getForObject("/api/simulations", JsonNode.class).size();
	}

	private JsonNode await(long id) throws InterruptedException {
		for (int i = 0; i < 1_000; i++) {
			JsonNode run = rest.getForObject("/api/simulations/" + id, JsonNode.class);
			if (!run.get("state").asText().equals("RUNNING")) {
				return run;
			}
			Thread.sleep(10);
		}
		throw new AssertionError("run " + id + " did not end");
	}

	private static List<String> keys(JsonNode object) {
		List<String> keys = new ArrayList<>();
		object.fieldNames().forEachRemaining(keys::add);
		return keys;
	}

	/** The results of AC-6 that a run reports per slot and in total. */
	private static List<Object> results(JsonNode run) {
		List<Object> results = new ArrayList<>(List.of(run.get("state").asText(), run.get("totalConsumption").asInt(),
				run.get("avgConsumption").asInt()));
		for (JsonNode slot : run.get("machines")) {
			JsonNode result = slot.get("result");
			results.add(List.of(slot.get("slotKey").asText(), result.get("processedPackagesCount").asInt(),
					result.get("simulatedDurationMs").asInt(), result.get("consumption").asInt()));
		}
		return results;
	}

	/** AC-12: the run, its file and the run started from the file. */
	@Test
	void exportsTheAc6RunAndImportsTheFileAgain() throws Exception {
		JsonNode original = start("{\"simulationName\": \"AC-6\", \"machineKeys\": \"sortingLine,highBay\", "
				+ "\"simulationSpeed\": 10, \"redPackagesCount\": 2, \"bluePackagesCount\": 3}");
		long id = original.get("simulationId").asLong();

		ResponseEntity<byte[]> response = export(id);

		assertEquals(HttpStatus.OK, response.getStatusCode());
		assertTrue(MediaType.APPLICATION_JSON.isCompatibleWith(response.getHeaders().getContentType()));
		assertEquals("AC-6.json", response.getHeaders().getContentDisposition().getFilename());
		assertTrue(response.getHeaders().getContentDisposition().isAttachment());
		String text = new String(response.getBody(), StandardCharsets.UTF_8);
		assertTrue(text.contains("\n  \"simulationName\""), "pretty-printed");
		JsonNode file = mapper.readTree(text);
		Map<String, Object> expected = new LinkedHashMap<>();
		expected.put("simulationName", "AC-6");
		expected.put("simulationSpeed", 10);
		expected.put("allMachines", false);
		expected.put("machineKeys", "sortingLine,highBay");
		expected.put("errorChancePercent", 0);
		expected.put("nonRecoverableErrorChancePercent", 0);
		expected.put("maxRetriesPerPackage", 2);
		expected.put("errorRecoveryTimeSec", 10);
		expected.put("redPackagesCount", 2);
		expected.put("bluePackagesCount", 3);
		expected.put("packageOrder", "COLOR_SORTED");
		expected.put("randomSeed", original.at("/config/randomSeed").asInt());
		expected.put("verboseLog", false);
		assertEquals(mapper.valueToTree(expected), file);
		assertEquals(new ArrayList<>(expected.keySet()), keys(file), "exactly these keys");
		assertNotEquals(0, file.get("randomSeed").asInt());

		ResponseEntity<JsonNode> imported = importFile(text);

		assertEquals(HttpStatus.CREATED, imported.getStatusCode());
		long copy = imported.getBody().get("simulationId").asLong();
		assertNotEquals(id, copy);
		JsonNode first = await(id);
		JsonNode second = await(copy);
		assertEquals(results(first), results(second));
		assertEquals(120, second.get("totalConsumption").asInt());
		assertEquals(21_000, second.at("/machines/0/result/simulatedDurationMs").asInt());
		assertEquals(59_600, second.at("/machines/1/result/simulatedDurationMs").asInt());
		assertEquals(first.at("/config/randomSeed"), second.at("/config/randomSeed"));
	}

	@Test
	void writesChancesAsPercentAndTheRecoveryInSeconds() throws Exception {
		long id = start("{\"simulationName\": \"errors\", \"allMachines\": true, \"simulationSpeed\": 10000, "
				+ "\"errorChancePercent\": 29, \"nonRecoverableErrorChancePercent\": 57, \"errorRecoveryTimeSec\": 3, "
				+ "\"randomSeed\": 77, \"packageOrder\": \"RANDOM\", \"verboseLog\": true}").get("simulationId").asLong();

		JsonNode file = mapper.readTree(export(id).getBody());

		assertEquals(29, file.get("errorChancePercent").asInt());
		assertEquals(57, file.get("nonRecoverableErrorChancePercent").asInt());
		assertEquals(3, file.get("errorRecoveryTimeSec").asInt());
		assertEquals(77, file.get("randomSeed").asInt());
		assertEquals("", file.get("machineKeys").asText());
		assertTrue(file.get("allMachines").asBoolean() && file.get("verboseLog").asBoolean());
	}

	@Test
	void namesTheFileAfterTheRunWithoutForbiddenCharacters() throws Exception {
		assertEquals("a_b_ _\u00fc__.json", RunConfigurationFile.fileName("a/b: \"\u00fc\"?"));
		assertEquals("_______.json", RunConfigurationFile.fileName("\\*<>|\t\u0000"));

		long id = start("{\"simulationName\": \"a/b: \\\"\u00fc\\\"?\", \"allMachines\": true, "
				+ "\"simulationSpeed\": 10000}").get("simulationId").asLong();
		ResponseEntity<byte[]> response = export(id);

		assertEquals("a_b_ _\u00fc__.json", response.getHeaders().getContentDisposition().getFilename());
		assertEquals("a/b: \"\u00fc\"?", mapper.readTree(response.getBody()).get("simulationName").asText());
	}

	@Test
	void keepsUmlautsAndAcceptsAnySpeedWhateverTheContentType() {
		String content = "{\"simulationName\": \"F\u00f6rderband\", \"simulationSpeed\": 7, \"allMachines\": true}";

		ResponseEntity<JsonNode> imported = post("/api/simulations/import", content.getBytes(StandardCharsets.UTF_8),
				MediaType.TEXT_PLAIN);

		assertEquals(HttpStatus.CREATED, imported.getStatusCode());
		JsonNode run = imported.getBody();
		assertEquals("F\u00f6rderband", run.get("name").asText());
		assertEquals(7, run.at("/config/speedModifier").asInt());
		assertEquals(0, run.at("/config/errorRecoveryTimeMs").asInt());
		assertNotEquals(0, run.at("/config/randomSeed").asInt());
		rest.postForEntity("/api/simulations/" + run.get("simulationId").asLong() + "/stop", null, JsonNode.class);
	}

	@ParameterizedTest
	@ValueSource(strings = { "", "not json", "[]",
			"{\"simulationSpeed\": 1, \"allMachines\": true}",
			"{\"simulationName\": \"A\", \"allMachines\": true}",
			"{\"simulationName\": \"A\", \"simulationSpeed\": 0, \"allMachines\": true}",
			"{\"simulationName\": \"A\", \"simulationSpeed\": 1}",
			"{\"simulationName\": \"A\", \"simulationSpeed\": 1, \"allMachines\": true, \"redPackagesCount\": -1}" })
	void refusesAFileWithAReasonAndStartsNothing(String content) {
		int before = runCount();

		ResponseEntity<JsonNode> response = importFile(content);

		assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
		assertTrue(!response.getBody().get("message").asText().isBlank());
		assertEquals(before, runCount());
	}

	@Test
	void answers404ForTheExportOfAnUnknownRun() {
		assertEquals(HttpStatus.NOT_FOUND,
				rest.getForEntity("/api/simulations/987654/export", JsonNode.class).getStatusCode());
	}
}
