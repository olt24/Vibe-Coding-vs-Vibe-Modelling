package com.SE.Vibe.Coding_Base.optimization;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.math.BigDecimal;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.sql.SQLException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.atomic.AtomicInteger;

import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunParametersParser;
import com.SE.Vibe.Coding_Base.simulation.run.RunStore;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.context.annotation.Primary;
import org.springframework.test.annotation.DirtiesContext;

/** The optimization request on a real port, over runs written by the store that writes them. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@Import(OptimizationApiTest.CountingGenerator.class)
// Every test starts with an empty database.
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class OptimizationApiTest {

	/** Keeps each decimal as it was sent: the usual reading would turn 2.0 into 2. */
	private static final ObjectMapper JSON = new ObjectMapper()
			.enable(DeserializationFeature.USE_BIG_DECIMAL_FOR_FLOATS)
			.setNodeFactory(JsonNodeFactory.withExactBigDecimals(true));

	private static final String NOTHING_FIXED = "{\"fixG\":false,\"fixedMachines\":[]}";
	private static final String G_FIXED = "{\"fixG\":true,\"fixedMachines\":[]}";

	private static final List<String> GOALS = List.of("MAX_PACKAGES_PER_HOUR", "MIN_ENERGY_PER_HOUR",
			"MIN_ENERGY_PER_PACKAGE");

	/** The application's one generator, replaced by one that counts what is drawn from it. */
	static class Counting extends Random {

		private static final long serialVersionUID = 1;

		private final AtomicInteger doubles = new AtomicInteger();

		Counting() {
			super(7);
		}

		@Override
		public double nextDouble() {
			doubles.incrementAndGet();
			return super.nextDouble();
		}

		int drawn() {
			return doubles.get();
		}
	}

	/**
	 * Only for this test, which imports it. It has no annotation of a configuration on purpose: a test that
	 * starts the application itself scans the test classes too, and would get this generator for its own.
	 */
	static class CountingGenerator {

		@Bean
		@Primary
		Counting countingRandom() {
			return new Counting();
		}
	}

	private final HttpClient http = HttpClient.newHttpClient();

	@LocalServerPort
	private int port;

	@Autowired
	private RunStore store;

	@Autowired
	private Counting random;

	// ---- Helpers ----

	/** T in minutes, s and g, with the multipliers in process order. */
	private static String parameters(int minutes, int speed, String interval, String... multipliers) {
		StringBuilder byName = new StringBuilder();
		for (Machine machine : Machine.values()) {
			byName.append(byName.length() == 0 ? "" : ",").append('"').append(machine.machineName()).append("\":")
					.append(multipliers.length == 0 ? "1.0" : multipliers[machine.ordinal()]);
		}
		return "{\"simulationDays\":0,\"simulationHours\":0,\"simulationMinutes\":" + minutes
				+ ",\"speedMultiplier\":" + speed + ",\"packageGenerationInterval\":" + interval
				+ ",\"machinePowerMultipliers\":{" + byName + "}}";
	}

	/** Stores a whole run, simulated at once, and returns its ID and results. */
	private Map.Entry<Long, RunResults> ended(String body) throws SQLException {
		RunParameters parameters = RunParametersParser.parse(body);
		long id = store.insertStarted(parameters, Instant.now());
		Map<Machine, Double> multipliers = new EnumMap<>(Machine.class);
		parameters.multiplierTenths().forEach((machine, tenths) -> multipliers.put(machine, tenths / 10.0));
		SimulationEngine engine = new SimulationEngine(new SimulationParameters(parameters.durationMinutes(),
				parameters.packageIntervalTenths(), multipliers), new Random(1));
		engine.advanceTo(engine.durationMicros());
		store.complete(id, Instant.now(), 1_000, engine.results(), engine.packages());
		return Map.entry(id, engine.results());
	}

	private HttpResponse<String> send(String method, String path, String contentType, String body)
			throws IOException, InterruptedException {
		HttpRequest.Builder request = HttpRequest.newBuilder(URI.create("http://localhost:" + port + path))
				.method(method, body == null ? HttpRequest.BodyPublishers.noBody()
						: HttpRequest.BodyPublishers.ofString(body));
		if (contentType != null) {
			request.header("Content-Type", contentType);
		}
		return http.send(request.build(), HttpResponse.BodyHandlers.ofString());
	}

	private HttpResponse<String> optimize(Object id, String body) throws IOException, InterruptedException {
		return send("POST", "/api/runs/" + id + "/optimize", "application/json", body);
	}

	/** The three suggestions of a request that must succeed. */
	private List<JsonNode> suggestions(long id, String body) throws IOException, InterruptedException {
		HttpResponse<String> response = optimize(id, body);
		assertEquals(200, response.statusCode(), response.body());
		List<JsonNode> suggestions = new ArrayList<>();
		JSON.readTree(response.body()).get("suggestions").forEach(suggestions::add);
		assertEquals(GOALS, suggestions.stream().map(suggestion -> suggestion.get("goal").asText()).toList());
		return suggestions;
	}

	private static List<String> fields(JsonNode node) {
		List<String> names = new ArrayList<>();
		node.fieldNames().forEachRemaining(names::add);
		return names;
	}

	private String read(String path) throws IOException, InterruptedException {
		HttpResponse<String> response = send("GET", path, null, null);
		assertEquals(200, response.statusCode(), response.body());
		return response.body();
	}

	// ---- Suggestions ----

	/** SRS AC-9: each suggestion keeps T, s and the fixed g, with every multiplier in range. */
	@Test
	void ac9() throws Exception {
		long id = ended(parameters(60, 60, "1.5")).getKey();

		for (JsonNode suggestion : suggestions(id, G_FIXED)) {
			JsonNode parameters = suggestion.get("parameters");
			assertEquals(0, parameters.get("simulationDays").asInt());
			assertEquals(0, parameters.get("simulationHours").asInt());
			assertEquals(60, parameters.get("simulationMinutes").asInt());
			assertEquals(60, parameters.get("speedMultiplier").asInt());
			assertEquals("1.5", parameters.get("packageGenerationInterval").decimalValue().toPlainString());
			JsonNode multipliers = parameters.get("machinePowerMultipliers");
			assertEquals(List.of(Machine.values()).stream()
					.map(Machine::machineName).toList(), fields(multipliers));
			for (JsonNode multiplier : multipliers) {
				BigDecimal value = multiplier.decimalValue();
				assertEquals(1, value.scale(), value.toString());
				assertTrue(value.compareTo(new BigDecimal("0.5")) >= 0 && value.compareTo(new BigDecimal("2.0")) <= 0,
						value.toString());
			}
		}
	}

	@Test
	void everySuggestionCanBeStartedAndHasThreePredictions() throws Exception {
		long id = ended(parameters(60, 60, "1.5")).getKey();

		for (JsonNode suggestion : suggestions(id, NOTHING_FIXED)) {
			assertEquals(List.of("goal", "parameters", "predictions"), fields(suggestion));
			// The parser of a start accepts it as it is.
			RunParametersParser.parse(suggestion.get("parameters").toString());
			assertEquals(List.of("packagesPerHour", "energyPerHourWh", "energyPerPackageWh"),
					fields(suggestion.get("predictions")));
		}
	}

	/** With one run stored, every candidate is predicted to do what that run did. */
	@Test
	void withOneStoredRunThePredictionsAreItsOwn() throws Exception {
		Map.Entry<Long, RunResults> run = ended(parameters(120, 60, "2.0"));
		RunResults results = run.getValue();

		for (JsonNode suggestion : suggestions(run.getKey(), NOTHING_FIXED)) {
			JsonNode predictions = suggestion.get("predictions");
			assertEquals(results.generatedPackages() / 2.0, predictions.get("packagesPerHour").asDouble(), 1e-9);
			assertEquals(results.totalEnergyWh() / 2, predictions.get("energyPerHourWh").asDouble(), 1e-9);
			assertEquals(results.totalEnergyWh() / results.generatedPackages(),
					predictions.get("energyPerPackageWh").asDouble(), 1e-9);
		}
	}

	@Test
	void fixedValuesAreTheRunsInEverySuggestion() throws Exception {
		long id = ended(parameters(60, 60, "3.1", "0.6", "0.7", "0.8", "0.9", "1.9", "2.0")).getKey();
		// Others, so that the suggestions have something to choose between.
		for (int i = 0; i < 8; i++) {
			ended(parameters(60, 60, "1." + i, "1." + i, "1.0", "0.5", "2.0", "1.3", "0." + (5 + i % 5)));
		}

		for (JsonNode suggestion : suggestions(id,
				"{\"fixG\":false,\"fixedMachines\":[\"HighBay01\",\"VacuumGripper02\",\"HighBay01\"]}")) {
			JsonNode multipliers = suggestion.get("parameters").get("machinePowerMultipliers");
			assertEquals("2.0", multipliers.get("HighBay01").asText());
			assertEquals("0.7", multipliers.get("VacuumGripper02").asText());
		}
		for (JsonNode suggestion : suggestions(id, "{\"fixG\":true,\"fixedMachines\":[\"SortingLine01\","
				+ "\"VacuumGripper02\",\"ConveyorBelt01\",\"VacuumGripper01\",\"MultiProcessing01\",\"HighBay01\"]}")) {
			assertEquals(JSON.readTree(read("/api/runs/" + id)).get("parameters"), suggestion.get("parameters"));
		}
	}

	/** An interrupted run has parameters to start from; with no other run, everything is predicted as 0. */
	@Test
	void aRunWithoutResultsCanBeAskedAbout() throws Exception {
		long id = store.insertStarted(RunParametersParser.parse(parameters(60, 60, "1.5")), Instant.now());

		for (JsonNode suggestion : suggestions(id, NOTHING_FIXED)) {
			for (JsonNode prediction : suggestion.get("predictions")) {
				assertEquals(0.0, prediction.asDouble());
			}
		}
	}

	@Test
	void aRequestChangesNoStoredData() throws Exception {
		long id = ended(parameters(60, 60, "1.5")).getKey();
		String listed = read("/api/runs");
		String run = read("/api/runs/" + id);

		suggestions(id, NOTHING_FIXED);

		assertEquals(listed, read("/api/runs"));
		assertEquals(run, read("/api/runs/" + id));
	}

	/** SIM-11: one value is drawn from the application's generator for each free value of each candidate. */
	@Test
	void theCandidatesComeFromTheApplicationsGenerator() throws Exception {
		long id = ended(parameters(60, 60, "1.5")).getKey();
		int before = random.drawn();

		suggestions(id, NOTHING_FIXED);
		assertEquals(before + 7_000, random.drawn());

		suggestions(id, "{\"fixG\":true,\"fixedMachines\":[\"HighBay01\",\"SortingLine01\"]}");
		assertEquals(before + 7_000 + 4_000, random.drawn());
	}

	// ---- Refusals ----

	@ParameterizedTest
	@ValueSource(strings = { "999999", "0", "-1", "abc", "1.5", "1e3", "9999999999999999999" })
	void anUnknownRunIsNotFound(String id) throws Exception {
		ended(parameters(60, 60, "1.5"));
		int before = random.drawn();

		HttpResponse<String> response = optimize(id, NOTHING_FIXED);

		assertEquals(404, response.statusCode(), response.body());
		assertEquals(JSON.readTree("{\"message\":\"Run not found\"}"), JSON.readTree(response.body()));
		assertEquals(before, random.drawn());
	}

	@ParameterizedTest
	@ValueSource(strings = { "", "null", "[]", "true", "{}", "{\"fixG\":true}", "{\"fixedMachines\":[]}",
			"{\"fixG\":\"true\",\"fixedMachines\":[]}", "{\"fixG\":null,\"fixedMachines\":[]}",
			"{\"fixG\":1,\"fixedMachines\":[]}", "{\"fixG\":true,\"fixedMachines\":null}",
			"{\"fixG\":true,\"fixedMachines\":\"HighBay01\"}", "{\"fixG\":true,\"fixedMachines\":[1]}",
			"{\"fixG\":true,\"fixedMachines\":[null]}", "{\"fixG\":true,\"fixedMachines\":[],\"fixT\":true}",
			"{\"fixG\":true,\"fixG\":false,\"fixedMachines\":[]}", "{\"fixG\":true,\"fixedMachines\":[]} {}",
			"{\"fixG\":true,\"fixedMachines\":[]" })
	void anUnusableBodyIsRefused(String body) throws Exception {
		long id = ended(parameters(60, 60, "1.5")).getKey();

		HttpResponse<String> response = optimize(id, body);

		assertEquals(400, response.statusCode(), body + " answered " + response.body());
		assertTrue(!JSON.readTree(response.body()).get("message").asText().isBlank());
	}

	@ParameterizedTest
	@ValueSource(strings = { "HighBay02", "highbay01", "g", "" })
	void anUnknownMachineIsRefused(String name) throws Exception {
		long id = ended(parameters(60, 60, "1.5")).getKey();

		HttpResponse<String> response = optimize(id,
				"{\"fixG\":false,\"fixedMachines\":[\"SortingLine01\",\"" + name + "\"]}");

		assertEquals(400, response.statusCode(), response.body());
		assertEquals("Unknown machine '" + name + "'", JSON.readTree(response.body()).get("message").asText());
	}

	/** Neither a long name nor a very long body is repeated or read through. */
	@Test
	void longInputIsCutOrRefused() throws Exception {
		long id = ended(parameters(60, 60, "1.5")).getKey();

		HttpResponse<String> name = optimize(id,
				"{\"fixG\":false,\"fixedMachines\":[\"" + "x".repeat(500) + "\"]}");
		HttpResponse<String> deep = optimize(id, "[".repeat(100_000));

		assertEquals("Unknown machine '" + "x".repeat(40) + "...'",
				JSON.readTree(name.body()).get("message").asText());
		assertEquals(400, deep.statusCode());
	}

	@Test
	void aRequestWithoutBodyIsRefused() throws Exception {
		long id = ended(parameters(60, 60, "1.5")).getKey();

		assertEquals(400, send("POST", "/api/runs/" + id + "/optimize", "application/json", null).statusCode());
	}

	/** A page of another site could send this without the browser asking first. */
	@Test
	void onlyJsonIsTaken() throws Exception {
		long id = ended(parameters(60, 60, "1.5")).getKey();
		int before = random.drawn();

		HttpResponse<String> response = send("POST", "/api/runs/" + id + "/optimize", "text/plain", NOTHING_FIXED);

		assertEquals(415, response.statusCode(), response.body());
		assertTrue(JSON.readTree(response.body()).has("message"), response.body());
		assertEquals(before, random.drawn());
	}

	@Test
	void theRequestIsAPost() throws Exception {
		long id = ended(parameters(60, 60, "1.5")).getKey();

		assertEquals(405, send("GET", "/api/runs/" + id + "/optimize", null, null).statusCode());
	}
}
