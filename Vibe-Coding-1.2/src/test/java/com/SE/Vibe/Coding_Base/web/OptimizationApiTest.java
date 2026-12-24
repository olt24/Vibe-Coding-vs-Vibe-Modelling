package com.SE.Vibe.Coding_Base.web;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.math.BigDecimal;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.analysis.SyntheticRuns;
import com.SE.Vibe.Coding_Base.simulation.run.RunRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.test.annotation.DirtiesContext;

/** The request for suggestions, on the running application. */
@Timeout(120)
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = "ftdt.test.context=optimization-api")
class OptimizationApiTest {

	private static final String FIX_G = "{\"fixG\":true,\"fixedMachines\":[]}";

	@LocalServerPort
	private int port;

	@Autowired
	private TestRestTemplate http;

	@Autowired
	private RunRepository store;

	private final ObjectMapper json = new ObjectMapper();

	private ResponseEntity<String> post(String path, String body, MediaType type) {
		HttpHeaders headers = new HttpHeaders();
		if (type != null) {
			headers.setContentType(type);
		}
		return http.postForEntity(path, new HttpEntity<>(body.getBytes(java.nio.charset.StandardCharsets.UTF_8),
				headers), String.class);
	}

	private ResponseEntity<String> optimize(Object id, String body) {
		return post("/api/runs/" + id + "/optimize", body, MediaType.APPLICATION_JSON);
	}

	private long storedRun(String g, String... multipliers) throws Exception {
		return SyntheticRuns.ended(store, SyntheticRuns.parameters(60, g, multipliers), 1_000, 100, 90, 36, 500);
	}

	private JsonNode ok(ResponseEntity<String> answer) throws Exception {
		assertEquals(HttpStatus.OK, answer.getStatusCode(), answer.getBody());
		return json.readTree(answer.getBody());
	}

	private int storedRuns() throws Exception {
		return json.readTree(http.getForObject("/api/runs", String.class)).get("total").asInt();
	}

	@Test
	void givesThreeSuggestionsThatKeepDurationSpeedAndTheFixedG() throws Exception {
		// AC-9. The run's g is one that a draw would hardly give a thousand times.
		long id = storedRun("4.7", "HighBay01", "0.5");

		ResponseEntity<String> answer = optimize(id, FIX_G);
		JsonNode result = ok(answer);

		assertEquals(id, result.get("runId").asLong());
		List<String> goals = new ArrayList<>();
		result.get("suggestions").fieldNames().forEachRemaining(goals::add);
		assertEquals(List.of("MAX_PACKAGES_PER_HOUR", "MIN_ENERGY_PER_HOUR", "MIN_ENERGY_PER_PACKAGE"), goals);
		for (String goal : goals) {
			JsonNode suggestion = result.get("suggestions").get(goal);
			List<String> fields = new ArrayList<>();
			suggestion.fieldNames().forEachRemaining(fields::add);
			assertEquals(List.of("parameters", "predictedPackagesPerHour", "predictedEnergyPerHour",
					"predictedEnergyPerPackage"), fields);
			JsonNode parameters = suggestion.get("parameters");
			assertEquals(0, parameters.get("simulationDays").asInt());
			assertEquals(2, parameters.get("simulationHours").asInt());
			assertEquals(30, parameters.get("simulationMinutes").asInt());
			assertEquals(60, parameters.get("speedMultiplier").asInt());
			assertEquals(new BigDecimal("4.7"), parameters.get("packageGenerationInterval").decimalValue());
			assertEquals(6, parameters.get("machinePowerMultipliers").size());
			parameters.get("machinePowerMultipliers").forEach(m -> assertTrue(
					m.asDouble() >= 0.5 && m.asDouble() <= 2.0, m.toString()));
			// The one stored run is every candidate's neighbour: 90 packages and 500 Wh in 2.5 h.
			assertEquals(36, suggestion.get("predictedPackagesPerHour").asDouble());
			assertEquals(200, suggestion.get("predictedEnergyPerHour").asDouble());
			assertEquals(200.0 / 36, suggestion.get("predictedEnergyPerPackage").asDouble());
		}
		// With one decimal, as written: reading JSON drops what it likes.
		Matcher numbers = Pattern.compile("\"(?:packageGenerationInterval|[A-Za-z]+0[12])\":([0-9.]+)")
				.matcher(answer.getBody());
		int found = 0;
		while (numbers.find()) {
			assertTrue(numbers.group(1).matches("[0-9]\\.[0-9]"), numbers.group());
			found++;
		}
		assertEquals(21, found);
	}

	@Test
	void theParametersOfASuggestionStartARun() throws Exception {
		JsonNode suggestions = ok(optimize(storedRun("1.5"), "{\"fixG\":false,\"fixedMachines\":[]}"));

		ResponseEntity<String> started = post("/api/simulation/start",
				suggestions.get("suggestions").get("MAX_PACKAGES_PER_HOUR").get("parameters").toString(),
				MediaType.APPLICATION_JSON);

		assertEquals(HttpStatus.CREATED, started.getStatusCode(), started.getBody());
		// The run that is now going on can be the basis too.
		long active = json.readTree(started.getBody()).get("runId").asLong();
		ok(optimize(active, FIX_G));
		post("/api/simulation/stop", "", null);
	}

	@Test
	void keepsTheNamedMachinesAndMayNameOneTwice() throws Exception {
		long id = storedRun("1.5", "HighBay01", "0.5", "SortingLine01", "1.9");

		JsonNode result = ok(optimize(id,
				"{\"fixedMachines\":[\"HighBay01\",\"SortingLine01\",\"HighBay01\"],\"fixG\":false}"));

		result.get("suggestions").forEach(suggestion -> {
			JsonNode multipliers = suggestion.get("parameters").get("machinePowerMultipliers");
			assertEquals(0.5, multipliers.get("HighBay01").asDouble());
			assertEquals(1.9, multipliers.get("SortingLine01").asDouble());
		});
	}

	@Test
	void storesNothing() throws Exception {
		long id = storedRun("1.5");
		String before = http.getForObject("/api/runs/" + id, String.class);

		ok(optimize(id, FIX_G));

		assertEquals(1, storedRuns());
		assertEquals(before, http.getForObject("/api/runs/" + id, String.class));
	}

	@Test
	void drawsAnewForEveryRequest() throws Exception {
		long id = storedRun("1.5");

		assertNotEquals(ok(optimize(id, FIX_G)), ok(optimize(id, FIX_G)));
	}

	@ParameterizedTest
	@ValueSource(strings = { "999999", "abc", "0", "-1", "1.5", "99999999999999999999" })
	void answers404ForARunThatDoesNotExist(String id) throws Exception {
		storedRun("1.5");

		ResponseEntity<String> answer = optimize(id, FIX_G);

		assertEquals(HttpStatus.NOT_FOUND, answer.getStatusCode(), answer.getBody());
		assertEquals(json.readTree("{\"message\":\"Run not found\"}"), json.readTree(answer.getBody()));
	}

	@ParameterizedTest
	@ValueSource(strings = {
			"{\"fixG\":true,\"fixedMachines\":[\"Oven01\"]}",
			"{\"fixG\":true,\"fixedMachines\":[\"highbay01\"]}",
			"{\"fixG\":true,\"fixedMachines\":[1]}",
			"{\"fixG\":true,\"fixedMachines\":[null]}",
			"{\"fixG\":true,\"fixedMachines\":\"HighBay01\"}",
			"{\"fixG\":true,\"fixedMachines\":null}",
			"{\"fixG\":\"true\",\"fixedMachines\":[]}",
			"{\"fixG\":1,\"fixedMachines\":[]}",
			"{\"fixG\":null,\"fixedMachines\":[]}",
			"{\"fixG\":true}",
			"{\"fixedMachines\":[]}",
			"{\"fixG\":true,\"fixedMachines\":[],\"speed\":2}",
			"{\"fixG\":true,\"other\":[]}",
			"{\"fixG\":true,\"fixG\":false,\"fixedMachines\":[]}",
			"{\"fixG\":true,\"fixedMachines\":[]} {}",
			"[]", "true", "", "{", "not json"
	})
	void answers400WithAMessageForAnyOtherBody(String body) throws Exception {
		long id = storedRun("1.5");

		ResponseEntity<String> answer = optimize(id, body);

		assertEquals(HttpStatus.BAD_REQUEST, answer.getStatusCode(), answer.getBody());
		assertFalse(json.readTree(answer.getBody()).get("message").asText().isBlank());
	}

	@Test
	void aMessageDoesNotRepeatWhatWasSent() throws Exception {
		long id = storedRun("1.5");

		String answer = optimize(id, "{\"fixG\":true,\"fixedMachines\":[\"<script>\"]}").getBody();

		assertFalse(answer.contains("script"), answer);
		assertTrue(answer.contains("HighBay01"), answer);
	}

	@Test
	void refusesADeeplyNestedBodyLikeAnyOtherWrongOne() throws Exception {
		long id = storedRun("1.5");
		for (String body : List.of("[".repeat(10_000), "{\"a\":".repeat(1_900),
				"{\"fixG\":true,\"fixedMachines\":" + "[".repeat(4_900) + "]".repeat(4_900) + "}")) {
			ResponseEntity<String> answer = optimize(id, body);

			assertEquals(HttpStatus.BAD_REQUEST, answer.getStatusCode(), answer.getBody());
		}
	}

	@Test
	void refusesABodyThatIsTooLong() throws Exception {
		long id = storedRun("1.5");

		ResponseEntity<String> answer = optimize(id, FIX_G + " ".repeat(100_000));

		assertEquals(HttpStatus.BAD_REQUEST, answer.getStatusCode(), answer.getBody());
	}

	@Test
	void answers415ForABodyThatIsNotSentAsJson() throws Exception {
		long id = storedRun("1.5");

		for (MediaType type : new MediaType[] { MediaType.TEXT_PLAIN, MediaType.APPLICATION_FORM_URLENCODED, null }) {
			ResponseEntity<String> answer = post("/api/runs/" + id + "/optimize", FIX_G, type);

			assertEquals(HttpStatus.UNSUPPORTED_MEDIA_TYPE, answer.getStatusCode(), String.valueOf(type));
			assertFalse(json.readTree(answer.getBody()).get("message").asText().isBlank());
		}
	}

	/** With Java's own client: the one behind Spring's test client silently leaves out an Origin header. */
	@Test
	void refusesARequestOfAPageOfAnotherOriginAndAllowsFtdtsOwn() throws Exception {
		long id = storedRun("1.5");
		String own = "http://localhost:" + port;
		HttpClient client = HttpClient.newHttpClient();
		for (String origin : List.of("http://elsewhere.example", "http://localhost:" + (port + 1), "null", own)) {
			HttpRequest request = HttpRequest.newBuilder(URI.create(own + "/api/runs/" + id + "/optimize"))
					.header("Content-Type", "application/json")
					.header("Origin", origin)
					.POST(HttpRequest.BodyPublishers.ofString(FIX_G))
					.build();

			HttpResponse<String> answer = client.send(request, HttpResponse.BodyHandlers.ofString());

			assertEquals(origin.equals(own) ? 200 : 403, answer.statusCode(), origin + ": " + answer.body());
		}
	}
}
