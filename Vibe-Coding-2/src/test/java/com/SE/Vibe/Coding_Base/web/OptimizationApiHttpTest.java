package com.SE.Vibe.Coding_Base.web;

import static org.assertj.core.api.Assertions.assertThat;

import java.math.BigDecimal;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.simulation.run.Runs;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.JsonNodeFactory;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;

/** The parameter suggestions over HTTP, on the application as it runs. */
// Every test gets a fresh application with no runs.
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
		properties = "ftdt.test.context=optimization-api")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class OptimizationApiHttpTest {

	/** In process order, in which parameters name the machines. */
	private static final List<String> MACHINES = List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01",
			"VacuumGripper01", "MultiProcessing01", "HighBay01");

	/** 1 day, 2 hours, 3 minutes, speed 7, g 3.5 and a different multiplier for each machine. */
	private static final String PARAMETERS = """
			{"simulationDays":1,"simulationHours":2,"simulationMinutes":3,"speedMultiplier":7,
			 "packageGenerationInterval":3.5,"machinePowerMultipliers":{"SortingLine01":1.1,
			 "ConveyorBelt01":1.3,"VacuumGripper01":1.4,"VacuumGripper02":1.2,"MultiProcessing01":1.5,
			 "HighBay01":1.6}}""";

	@LocalServerPort
	private int port;

	private final HttpClient client = HttpClient.newHttpClient();
	// With decimals as written, so that 2.0 is not taken for 2.
	private final ObjectMapper json = new ObjectMapper()
			.enable(DeserializationFeature.USE_BIG_DECIMAL_FOR_FLOATS)
			.setNodeFactory(JsonNodeFactory.withExactBigDecimals(true));

	private record Answer(int status, JsonNode body, String text) {
	}

	@AfterEach
	void stopAnyRun() throws Exception {
		send("POST", "/api/simulation/stop", null);
	}

	private Answer send(String method, String path, String body) throws Exception {
		return send(method, path, body, "application/json");
	}

	private Answer send(String method, String path, String body, String contentType) throws Exception {
		HttpRequest.Builder request = HttpRequest.newBuilder(URI.create("http://localhost:" + port + path))
				.method(method, body == null ? HttpRequest.BodyPublishers.noBody()
						: HttpRequest.BodyPublishers.ofString(body));
		if (body != null) {
			request.header("Content-Type", contentType);
		}
		HttpResponse<String> response = client.send(request.build(), HttpResponse.BodyHandlers.ofString());
		assertThat(response.headers().firstValue("Content-Type").orElse("")).startsWith("application/json");
		return new Answer(response.statusCode(), json.readTree(response.body()), response.body());
	}

	private JsonNode get(String path) throws Exception {
		Answer answer = send("GET", path, null);
		assertThat(answer.status()).as(path).isEqualTo(200);
		return answer.body();
	}

	/** Starts a run and stops it at once. */
	private long run(String body) throws Exception {
		Answer started = send("POST", "/api/simulation/start", body);
		assertThat(started.status()).as(started.text()).isEqualTo(201);
		assertThat(send("POST", "/api/simulation/stop", null).status()).isEqualTo(200);
		return started.body().get("runId").longValue();
	}

	private Answer optimize(Object id, String body) throws Exception {
		return send("POST", "/api/runs/" + id + "/optimize", body);
	}

	private static String request(boolean fixG, String... fixedMachines) {
		String names = fixedMachines.length == 0 ? "" : "\"" + String.join("\",\"", fixedMachines) + "\"";
		return "{\"fixG\":" + fixG + ",\"fixedMachines\":[" + names + "]}";
	}

	private List<JsonNode> suggestions(long id, String body) throws Exception {
		Answer answer = optimize(id, body);
		assertThat(answer.status()).as(answer.text()).isEqualTo(200);
		assertThat(answer.body().fieldNames()).toIterable().containsExactly("suggestions");
		List<JsonNode> suggestions = new ArrayList<>();
		answer.body().get("suggestions").forEach(suggestions::add);
		assertThat(suggestions).extracting(suggestion -> suggestion.get("goal").textValue())
				.containsExactly("MAX_PACKAGES_PER_HOUR", "MIN_ENERGY_PER_HOUR", "MIN_ENERGY_PER_PACKAGE");
		return suggestions;
	}

	private static void assertValue(JsonNode value, String lowest, String highest) {
		assertThat(value.isNumber()).isTrue();
		assertThat(value.decimalValue()).isBetween(new BigDecimal(lowest), new BigDecimal(highest));
		assertThat(value.decimalValue().scale()).as(value.asText()).isEqualTo(1);
	}

	/** AC-9. */
	@Test
	void suggestsThreeParameterSetsThatKeepTheDurationTheSpeedAndTheFixedInterval() throws Exception {
		long id = run(PARAMETERS);
		run(Runs.body(0, 1, 0, 1, "1.0", "1.0"));

		List<JsonNode> suggestions = suggestions(id, request(true));

		for (JsonNode suggestion : suggestions) {
			assertThat(suggestion.fieldNames()).toIterable().containsExactly("goal", "parameters", "predictions");
			JsonNode parameters = suggestion.get("parameters");
			assertThat(parameters.fieldNames()).toIterable().containsExactly("simulationDays", "simulationHours",
					"simulationMinutes", "speedMultiplier", "packageGenerationInterval", "machinePowerMultipliers");
			assertThat(parameters.get("simulationDays").intValue()).isEqualTo(1);
			assertThat(parameters.get("simulationHours").intValue()).isEqualTo(2);
			assertThat(parameters.get("simulationMinutes").intValue()).isEqualTo(3);
			assertThat(parameters.get("speedMultiplier").intValue()).isEqualTo(7);
			assertThat(parameters.get("packageGenerationInterval").decimalValue()).isEqualByComparingTo("3.5");
			JsonNode multipliers = parameters.get("machinePowerMultipliers");
			assertThat(multipliers.fieldNames()).toIterable().containsExactlyElementsOf(MACHINES);
			multipliers.forEach(multiplier -> assertValue(multiplier, "0.5", "2.0"));
			JsonNode predictions = suggestion.get("predictions");
			assertThat(predictions.fieldNames()).toIterable().containsExactly("packagesPerHour",
					"energyPerHourWh", "energyPerPackageWh");
			predictions.forEach(prediction -> assertThat(prediction.decimalValue()).isNotNegative());
		}
	}

	@Test
	void keepsTheFixedMachinesAndDrawsTheOtherValues() throws Exception {
		long id = run(PARAMETERS);

		List<JsonNode> suggestions = suggestions(id, request(false, "HighBay01", "VacuumGripper02"));

		for (JsonNode suggestion : suggestions) {
			JsonNode parameters = suggestion.get("parameters");
			assertValue(parameters.get("packageGenerationInterval"), "1.0", "5.0");
			JsonNode multipliers = parameters.get("machinePowerMultipliers");
			assertThat(multipliers.get("HighBay01").decimalValue()).isEqualByComparingTo("1.6");
			assertThat(multipliers.get("VacuumGripper02").decimalValue()).isEqualByComparingTo("1.2");
			multipliers.forEach(multiplier -> assertValue(multiplier, "0.5", "2.0"));
		}
		// With everything fixed, only the run's own values are left.
		for (JsonNode suggestion : suggestions(id, request(true, MACHINES.toArray(String[]::new)))) {
			assertThat(suggestion.get("parameters")).isEqualTo(json.readTree(PARAMETERS));
		}
	}

	/** With one stored run, every candidate is predicted as that run did: its results over its T. */
	@Test
	void predictsFromTheStoredResultsAndOffersParametersThatCanBeStarted() throws Exception {
		long id = run(Runs.body(0, 2, 30, 1, "1.0", "1.0"));
		JsonNode results = get("/api/runs/" + id).get("results");
		// Stopped at once: the one package of time 0, over the configured 150 minutes.
		double energyPerHour = results.get("totalEnergyWh").doubleValue() * 60 / 150;

		List<JsonNode> suggestions = suggestions(id, request(false));

		for (JsonNode suggestion : suggestions) {
			JsonNode predictions = suggestion.get("predictions");
			assertThat(predictions.get("packagesPerHour").doubleValue()).isEqualTo(0.4);
			assertThat(predictions.get("energyPerHourWh").doubleValue()).isEqualTo(energyPerHour);
			assertThat(predictions.get("energyPerPackageWh").doubleValue()).isEqualTo(energyPerHour / 0.4);
		}
		run(json.writeValueAsString(suggestions.get(0).get("parameters")));
	}

	@Test
	void givesSuggestionsForARunThatIsStillGoingOnAndPredictsNothingFromIt() throws Exception {
		Answer started = send("POST", "/api/simulation/start", Runs.body(0, 1, 0, 1, "1.0", "1.0"));
		long id = started.body().get("runId").longValue();

		for (JsonNode suggestion : suggestions(id, request(false))) {
			suggestion.get("predictions")
					.forEach(prediction -> assertThat(prediction.decimalValue()).isEqualByComparingTo("0"));
		}
	}

	@Test
	void saysThatAnUnknownRunIsNotFound() throws Exception {
		run(PARAMETERS);

		for (String id : new String[] { "999999", "0", "abc", "-1", "1.5", "99999999999999999999" }) {
			Answer answer = optimize(id, request(false));
			assertThat(answer.status()).as(id).isEqualTo(404);
			assertThat(answer.body()).as(id).isEqualTo(json.readTree("{\"message\":\"Run not found\"}"));
		}
	}

	@Test
	void refusesAnUnknownMachineAndEveryOtherBodyWithAMessage() throws Exception {
		long id = run(PARAMETERS);

		Answer unknown = optimize(id, request(false, "HighBay01", "Robot01"));

		assertThat(unknown.status()).isEqualTo(400);
		assertThat(unknown.body())
				.isEqualTo(json.readTree("{\"message\":\"Unknown machine in fixedMachines: Robot01\"}"));
		for (String body : new String[] { "", "[]", "null", "{", "{\"fixG\":true}", "{\"fixedMachines\":[]}",
				"{\"fixG\":1,\"fixedMachines\":[]}", "{\"fixG\":true,\"fixedMachines\":null}",
				"{\"fixG\":true,\"fixedMachines\":[null]}", "{\"fixG\":true,\"fixedMachines\":[],\"goal\":1}",
				request(true) + request(true) }) {
			Answer answer = optimize(id, body);
			assertThat(answer.status()).as(body).isEqualTo(400);
			assertThat(answer.body().fieldNames()).as(body).toIterable().containsExactly("message");
			assertThat(answer.body().get("message").textValue()).as(body).isNotBlank();
		}

		Answer text = send("POST", "/api/runs/" + id + "/optimize", request(true), "text/plain");
		assertThat(text.status()).isEqualTo(415);
		assertThat(text.body()).isEqualTo(json.readTree("{\"message\":\"Unsupported Media Type\"}"));
	}

	@Test
	void changesNothingStored() throws Exception {
		long id = run(PARAMETERS);
		run(Runs.body(0, 1, 0, 1, "2.0", "0.5"));
		JsonNode list = get("/api/runs");
		List<JsonNode> stored = List.of(get("/api/runs/" + id), get("/api/runs/" + (id + 1)));

		suggestions(id, request(false));
		suggestions(id, request(true, "HighBay01"));

		assertThat(get("/api/runs")).isEqualTo(list);
		assertThat(List.of(get("/api/runs/" + id), get("/api/runs/" + (id + 1)))).isEqualTo(stored);
	}
}
