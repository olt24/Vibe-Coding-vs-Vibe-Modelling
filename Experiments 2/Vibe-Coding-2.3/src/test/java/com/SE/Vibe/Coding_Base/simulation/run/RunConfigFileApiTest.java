package com.SE.Vibe.Coding_Base.simulation.run;

import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.TreeSet;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.ContentDisposition;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

/** Export and import of run configuration files (SIM-8, SIM-9, AC-12). */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:sim-config-files")
@AutoConfigureMockMvc
class RunConfigFileApiTest {

	private static final ObjectMapper M = new ObjectMapper();
	private static final String AC6 = "{\"simulationName\":\"AC-6\",\"simulationSpeed\":10,\"allMachines\":false,"
			+ "\"machineKeys\":\"sortingLine,highBay\",\"redPackagesCount\":2,\"bluePackagesCount\":3,\"errorRecoveryTimeSec\":10}";

	@Autowired
	MockMvc mvc;

	private JsonNode send(String url, String body, int expected) throws Exception {
		MvcResult r = mvc.perform(post(url).contentType("application/json").content(body.getBytes(StandardCharsets.UTF_8)))
				.andExpect(status().is(expected)).andReturn();
		return M.readTree(r.getResponse().getContentAsByteArray());
	}

	private JsonNode read(String url) throws Exception {
		return M.readTree(mvc.perform(get(url)).andExpect(status().isOk()).andReturn().getResponse().getContentAsByteArray());
	}

	private long importOk(String file) throws Exception {
		return send("/api/simulations/import", file, 201).get("simulationId").asLong();
	}

	private JsonNode awaitEnd(long id) throws Exception {
		long end = System.nanoTime() + 30_000_000_000L;
		while (System.nanoTime() < end) {
			JsonNode run = read("/api/simulations/" + id);
			if (!run.get("state").asText().equals("RUNNING")) {
				return run;
			}
			Thread.sleep(50);
		}
		throw new AssertionError("run did not end");
	}

	private static List<String> results(JsonNode run) {
		List<String> results = new ArrayList<>();
		for (JsonNode slot : run.get("simMachines")) {
			JsonNode r = slot.get("result");
			results.add(slot.get("slotKey").asText() + " " + r.get("processedPackagesCount").asInt() + " "
					+ r.get("simulatedDurationMs").asLong() + " " + r.get("consumption").asLong());
		}
		return results;
	}

	@Test
	void exportHoldsExactlyTheKeysOfTable33AndTheValuesOfTheRun() throws Exception {
		long id = send("/api/simulations", AC6, 201).get("simulationId").asLong();
		JsonNode file = read("/api/simulations/" + id + "/export");
		Set<String> keys = new TreeSet<>();
		file.fieldNames().forEachRemaining(keys::add);
		assertEquals(new TreeSet<>(Set.of("simulationName", "simulationSpeed", "allMachines", "machineKeys", "errorChancePercent",
				"nonRecoverableErrorChancePercent", "maxRetriesPerPackage", "errorRecoveryTimeSec", "redPackagesCount",
				"bluePackagesCount", "packageOrder", "randomSeed", "verboseLog")), keys);
		long seed = read("/api/simulations/" + id).get("simConfig").get("randomSeed").asLong();
		assertNotEquals(0, seed);
		JsonNode expected = M.readTree("{\"simulationName\":\"AC-6\",\"simulationSpeed\":10,\"allMachines\":false,"
				+ "\"machineKeys\":\"sortingLine,highBay\",\"errorChancePercent\":0,\"nonRecoverableErrorChancePercent\":0,"
				+ "\"maxRetriesPerPackage\":2,\"errorRecoveryTimeSec\":10,\"redPackagesCount\":2,\"bluePackagesCount\":3,"
				+ "\"packageOrder\":\"COLOR_SORTED\",\"randomSeed\":" + seed + ",\"verboseLog\":false}");
		assertEquals(M.writeValueAsString(expected), M.writeValueAsString(file));
	}

	@Test
	void importingAnExportRepeatsTheRun() throws Exception {
		long id = send("/api/simulations", AC6, 201).get("simulationId").asLong();
		String file = mvc.perform(get("/api/simulations/" + id + "/export")).andReturn().getResponse()
				.getContentAsString(StandardCharsets.UTF_8);
		assertTrue(file.contains("\n"), "pretty-printed");
		long copy = importOk(file);
		assertNotEquals(id, copy);
		JsonNode first = awaitEnd(id);
		JsonNode second = awaitEnd(copy);
		assertEquals("FINISHED", second.get("state").asText());
		assertEquals(List.of("sortingLine 5 21000 40", "highBay 5 59600 80"), results(second));
		assertEquals(results(first), results(second));
		assertEquals(first.get("simConfig").get("randomSeed"), second.get("simConfig").get("randomSeed"));
	}

	@Test
	void fileNameIsTheRunNameWithoutForbiddenCharactersAndUnknownRunsAre404() throws Exception {
		long id = importOk("{\"simulationName\":\"a/b: \\\"c\\\"\",\"simulationSpeed\":10000,\"allMachines\":true}");
		String header = mvc.perform(get("/api/simulations/" + id + "/export")).andReturn().getResponse()
				.getHeader("Content-Disposition");
		ContentDisposition disposition = ContentDisposition.parse(header);
		assertEquals("attachment", disposition.getType());
		assertEquals("a_b_ _c_.json", disposition.getFilename());
		assertEquals("x_y_.json", RunConfigFile.fileName("x\ny\t"));
		assertEquals("_______.json", RunConfigFile.fileName("\\*?<>|:"));
		mvc.perform(get("/api/simulations/999999/export")).andExpect(status().isNotFound());
	}

	@Test
	void missingKeysTakeTheImportDefaults() throws Exception {
		long id = importOk("{\"simulationName\":\"Min\",\"simulationSpeed\":5,\"allMachines\":true}");
		JsonNode file = read("/api/simulations/" + id + "/export");
		assertEquals(2, file.get("maxRetriesPerPackage").asInt());
		assertEquals(1, file.get("redPackagesCount").asInt());
		assertEquals(1, file.get("bluePackagesCount").asInt());
		assertEquals("COLOR_SORTED", file.get("packageOrder").asText());
		assertEquals(0, file.get("errorChancePercent").asInt());
		assertEquals(0, file.get("nonRecoverableErrorChancePercent").asInt());
		assertEquals(0, file.get("errorRecoveryTimeSec").asInt());
		assertEquals("", file.get("machineKeys").asText());
		assertFalse(file.get("verboseLog").asBoolean());
		assertTrue(file.get("randomSeed").asLong() > 0);
		// allMachines defaults to false
		long partial = importOk("{\"simulationName\":\"P\",\"simulationSpeed\":5,\"machineKeys\":\"highBay\"}");
		assertFalse(read("/api/simulations/" + partial).get("fullSimulation").asBoolean());
	}

	@Test
	void anySpeedUnknownKeysUmlautsAndAByteOrderMarkAreAccepted() throws Exception {
		long id = importOk("\uFEFF{\"simulationName\":\"Prüfung Ö\",\"simulationSpeed\":3,\"allMachines\":true,\"extra\":[1]}");
		JsonNode run = read("/api/simulations/" + id);
		assertEquals("Prüfung Ö", run.get("name").asText());
		assertEquals(3, run.get("simConfig").get("speedModifier").asInt());
		mvc.perform(post("/api/simulations/" + id + "/stop")).andExpect(status().isOk());
		// the browser may send the file as plain text without a charset
		MvcResult r = mvc.perform(post("/api/simulations/import").contentType("text/plain")
				.content("{\"simulationName\":\"Ä\",\"simulationSpeed\":10000,\"allMachines\":true}".getBytes(StandardCharsets.UTF_8)))
				.andExpect(status().isCreated()).andReturn();
		assertEquals("Ä", M.readTree(r.getResponse().getContentAsByteArray()).get("name").asText());
	}

	@Test
	void unusableFilesAreRejectedAndStartNothing() throws Exception {
		String ok = "\"simulationName\":\"x\",\"simulationSpeed\":5,\"allMachines\":true";
		String[][] cases = {
				{ "", "JSON" }, { "hello", "JSON" }, { "{" + ok, "JSON" }, { "{" + ok + "} x", "JSON" }, { "{" + ok + "}{}", "JSON" },
				{ "[1]", "object" }, { "5", "object" }, { "null", "object" },
				{ "{\"simulationSpeed\":5,\"allMachines\":true}", "simulationName" },
				{ "{\"simulationName\":\"\",\"simulationSpeed\":5,\"allMachines\":true}", "simulationName" },
				{ "{\"simulationName\":\"x\",\"allMachines\":true}", "simulationSpeed" },
				{ "{\"simulationName\":\"x\",\"simulationSpeed\":0,\"allMachines\":true}", "simulationSpeed" },
				{ "{\"simulationName\":\"x\",\"simulationSpeed\":5}", "machine" },
				{ "{\"simulationName\":\"x\",\"simulationSpeed\":5,\"machineKeys\":\"oven\"}", "oven" },
				{ "{\"simulationName\":\"x\",\"simulationSpeed\":5,\"machineKeys\":\"highBay,highBay\"}", "highBay" },
				{ "{" + ok + ",\"redPackagesCount\":0,\"bluePackagesCount\":0}", "workpiece" },
				{ "{" + ok + ",\"errorChancePercent\":101}", "errorChancePercent" },
				{ "{" + ok + ",\"nonRecoverableErrorChancePercent\":-1}", "nonRecoverableErrorChancePercent" },
				{ "{" + ok + ",\"maxRetriesPerPackage\":1.5}", "maxRetriesPerPackage" },
				{ "{" + ok + ",\"errorRecoveryTimeSec\":\"1\"}", "errorRecoveryTimeSec" },
				{ "{" + ok + ",\"redPackagesCount\":null}", "redPackagesCount" },
				{ "{" + ok + ",\"randomSeed\":2147483648}", "randomSeed" },
				{ "{" + ok + ",\"packageOrder\":\"BLUE\"}", "packageOrder" },
				{ "{" + ok + ",\"verboseLog\":1}", "verboseLog" },
		};
		int before = read("/api/simulations").size();
		for (String[] c : cases) {
			String message = send("/api/simulations/import", c[0], 400).get("message").asText();
			assertTrue(message.contains(c[1]), c[0] + " -> " + message);
		}
		assertEquals(before, read("/api/simulations").size());
	}
}
