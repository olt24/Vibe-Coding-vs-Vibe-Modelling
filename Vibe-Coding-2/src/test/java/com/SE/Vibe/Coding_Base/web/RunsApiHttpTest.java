package com.SE.Vibe.Coding_Base.web;

import static org.assertj.core.api.Assertions.assertThat;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.simulation.run.Runs;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;

/** The stored runs over HTTP, on the application as it runs. */
// Every test gets a fresh application with no runs.
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = "ftdt.test.context=runs-api")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class RunsApiHttpTest {

	@LocalServerPort
	private int port;

	private final HttpClient client = HttpClient.newHttpClient();
	private final ObjectMapper json = new ObjectMapper();

	private record Answer(int status, JsonNode body) {
	}

	@AfterEach
	void stopAnyRun() throws Exception {
		send("POST", "/api/simulation/stop", null);
	}

	private Answer send(String method, String path, String body) throws Exception {
		HttpRequest.Builder request = HttpRequest.newBuilder(URI.create("http://localhost:" + port + path))
				.method(method, body == null ? HttpRequest.BodyPublishers.noBody()
						: HttpRequest.BodyPublishers.ofString(body));
		if (body != null) {
			request.header("Content-Type", "application/json");
		}
		HttpResponse<String> response = client.send(request.build(), HttpResponse.BodyHandlers.ofString());
		assertThat(response.headers().firstValue("Content-Type").orElse("")).startsWith("application/json");
		return new Answer(response.statusCode(), json.readTree(response.body()));
	}

	private JsonNode get(String path) throws Exception {
		Answer answer = send("GET", path, null);
		assertThat(answer.status()).as(path).isEqualTo(200);
		return answer.body();
	}

	private long start(String body) throws Exception {
		Answer started = send("POST", "/api/simulation/start", body);
		assertThat(started.status()).isEqualTo(201);
		return started.body().get("runId").longValue();
	}

	/** Starts a run and stops it at once. */
	private long run(String body) throws Exception {
		long id = start(body);
		assertThat(send("POST", "/api/simulation/stop", null).status()).isEqualTo(200);
		return id;
	}

	private static List<Long> ids(JsonNode runs) {
		List<Long> ids = new ArrayList<>();
		runs.forEach(run -> ids.add(run.get("id").longValue()));
		return ids;
	}

	@Test
	void givesNoRunsAtFirst() throws Exception {
		assertThat(get("/api/runs")).isEqualTo(json.readTree("{\"total\":0,\"page\":0,\"size\":50,\"runs\":[]}"));
		assertThat(get("/api/runs/recent")).isEqualTo(json.readTree("[]"));
	}

	@Test
	void listsTheRunsNewestFirstInPagesAndRefusesOtherPageValues() throws Exception {
		for (int i = 0; i < 5; i++) {
			run(Runs.body(0, 1, 0, i + 1, "1.0", "1.0"));
		}

		assertThat(ids(get("/api/runs").get("runs"))).containsExactly(5L, 4L, 3L, 2L, 1L);
		for (int page = 0; page < 4; page++) {
			JsonNode answer = get("/api/runs?page=" + page + "&size=2");
			assertThat(answer.get("total").longValue()).isEqualTo(5);
			assertThat(answer.get("page").intValue()).isEqualTo(page);
			assertThat(answer.get("size").intValue()).isEqualTo(2);
			assertThat(ids(answer.get("runs"))).containsExactlyElementsOf(
					List.of(List.of(5L, 4L), List.of(3L, 2L), List.of(1L), List.<Long>of()).get(page));
		}
		assertThat(get("/api/runs?size=100&page=999999999").get("runs")).isEmpty();

		for (String query : new String[] { "page=-1", "page=x", "page=1.5", "page=", "page=1000000000000" }) {
			Answer answer = send("GET", "/api/runs?" + query, null);
			assertThat(answer.status()).as(query).isEqualTo(400);
			assertThat(answer.body()).as(query)
					.isEqualTo(json.readTree("{\"message\":\"page must be a whole number of 0 or more\"}"));
		}
		for (String query : new String[] { "size=0", "size=101", "size=-5", "size=all" }) {
			Answer answer = send("GET", "/api/runs?" + query, null);
			assertThat(answer.status()).as(query).isEqualTo(400);
			assertThat(answer.body().get("message").textValue()).isEqualTo("size must be a whole number from 1 to 100");
		}
	}

	@Test
	void summarisesEachRunWithTheNumberOfMultipliersThatAreNotOne() throws Exception {
		Instant before = Instant.now();
		run("""
				{"simulationDays":0,"simulationHours":1,"simulationMinutes":0,"speedMultiplier":20,
				 "packageGenerationInterval":2.5,"machinePowerMultipliers":{"SortingLine01":1.0,
				 "VacuumGripper02":0.9,"ConveyorBelt01":1,"VacuumGripper01":2.0,"MultiProcessing01":1.00,
				 "HighBay01":1.0}}""");
		run(Runs.body(0, 1, 0, 3, "1.0", "0.5"));

		JsonNode runs = get("/api/runs").get("runs");

		assertThat(runs.get(0).get("changedMultipliers").intValue()).isEqualTo(6);
		JsonNode summary = runs.get(1);
		assertThat(summary.fieldNames()).toIterable().containsExactly("id", "name", "state", "timeStarted",
				"durationMillis", "speedMultiplier", "packageGenerationInterval", "changedMultipliers");
		assertThat(summary.get("name").textValue()).isEqualTo("Run 1");
		assertThat(summary.get("state").textValue()).isEqualTo("ENDED");
		assertThat(Instant.parse(summary.get("timeStarted").textValue())).isBetween(before, Instant.now());
		assertThat(summary.get("durationMillis").longValue()).isNotNegative();
		assertThat(summary.get("speedMultiplier").intValue()).isEqualTo(20);
		assertThat(summary.get("packageGenerationInterval").doubleValue()).isEqualTo(2.5);
		assertThat(summary.get("changedMultipliers").intValue()).isEqualTo(2);
	}

	@Test
	void comparesTheThreeNewestRunsWithTheDifferenceOfGeneratedAndExpectedPackages() throws Exception {
		for (int i = 0; i < 4; i++) {
			run(Runs.body(0, 2, 30, 1, "1.0", "1.0"));
		}

		JsonNode recent = get("/api/runs/recent");

		assertThat(ids(recent)).containsExactly(4L, 3L, 2L);
		JsonNode newest = recent.get(0);
		assertThat(newest.fieldNames()).toIterable().containsExactly("id", "name", "state", "timeStarted",
				"durationMillis", "packagesPerHour", "totalEnergyWh", "expectedPackages", "generatedPackages",
				"differencePercent");
		// Stopped at once: the one package of time 0, of 150 expected.
		assertThat(newest.get("expectedPackages").longValue()).isEqualTo(150);
		assertThat(newest.get("generatedPackages").longValue()).isEqualTo(1);
		assertThat(newest.get("differencePercent").doubleValue()).isEqualTo((1 - 150) * 100.0 / 150);
		assertThat(newest.get("packagesPerHour").doubleValue()).isEqualTo(0.4);
		assertThat(newest.get("totalEnergyWh").doubleValue()).isNotNegative();
	}

	@Test
	void showsARunThatIsGoingOnAsActiveWithoutResultsAndAsEndedAfterwards() throws Exception {
		long id = start(Runs.body(0, 1, 0, 1, "1.0", "1.0"));

		JsonNode listed = get("/api/runs").get("runs").get(0);
		assertThat(listed.get("state").textValue()).isEqualTo("ACTIVE");
		assertThat(listed.get("durationMillis").isNull()).isTrue();
		JsonNode compared = get("/api/runs/recent").get(0);
		assertThat(compared.get("state").textValue()).isEqualTo("ACTIVE");
		for (String field : new String[] { "durationMillis", "packagesPerHour", "totalEnergyWh", "expectedPackages",
				"generatedPackages", "differencePercent" }) {
			assertThat(compared.get(field).isNull()).as(field).isTrue();
		}
		assertThat(get("/api/runs/" + id).get("timeEnded").isNull()).isTrue();
		assertThat(get("/api/runs/" + id).get("results").isNull()).isTrue();

		send("POST", "/api/simulation/stop", null);

		assertThat(get("/api/runs").get("runs").get(0).get("state").textValue()).isEqualTo("ENDED");
		assertThat(get("/api/runs/recent").get(0).get("expectedPackages").longValue()).isEqualTo(60);
	}

	/** A run that is just starting or ending must never be taken for an interrupted one. */
	@Test
	void neverCallsARunInterruptedWhileRunsStartAndEnd() throws Exception {
		Thread runs = new Thread(() -> {
			try {
				for (int i = 0; i < 25; i++) {
					run(Runs.body(0, 0, 1, 500, "1.0", "1.0"));
				}
			} catch (Exception failure) {
				throw new AssertionError(failure);
			}
		});
		List<String> states = new ArrayList<>();
		runs.start();
		while (runs.isAlive()) {
			get("/api/runs?size=3").get("runs").forEach(run -> states.add(run.get("state").textValue()));
		}
		runs.join();

		assertThat(states).contains("ENDED").doesNotContain("INTERRUPTED");
		assertThat(get("/api/runs").get("total").longValue()).isEqualTo(25);
	}

	@Test
	void givesOneRunWithItsStoredParameters() throws Exception {
		String parameters = Runs.body(1, 2, 3, 4, "1.5", "0.7");
		long id = run(parameters);

		JsonNode stored = get("/api/runs/" + id);

		assertThat(stored.fieldNames()).toIterable().containsExactly("id", "name", "state", "timeStarted",
				"timeEnded", "durationMillis", "parameters", "results");
		assertThat(stored.get("name").textValue()).isEqualTo("Run " + id);
		assertThat(stored.get("parameters")).isEqualTo(json.readTree(parameters));
		assertThat(Instant.parse(stored.get("timeEnded").textValue()))
				.isAfterOrEqualTo(Instant.parse(stored.get("timeStarted").textValue()));
	}

	@Test
	void givesTheResultsOfAnEndedRun() throws Exception {
		// AC-4's duration and interval, stopped at once: only the first package exists.
		long id = run(Runs.body(0, 1, 0, 1, "1.5", "1.0"));

		JsonNode results = get("/api/runs/" + id).get("results");

		assertThat(results.fieldNames()).toIterable().containsExactly("expectedPackages", "generatedPackages",
				"completedPackages", "packagesPerColour", "estimatedThroughput", "realThroughput",
				"estimatedTimePerPackage", "realTimePerPackage", "packagesPerHour", "averageLeadTimeSeconds",
				"totalEnergyWh", "energyPerPackageWh", "energyPerHourWh", "energyPerMinuteWh", "machines",
				"mostOverheated");
		assertThat(results.get("expectedPackages").intValue()).isEqualTo(40);
		assertThat(results.get("generatedPackages").intValue()).isEqualTo(1);
		assertThat(results.get("completedPackages").intValue()).isZero();
		assertThat(results.get("packagesPerColour").fieldNames()).toIterable()
				.containsExactly("RED", "BLUE", "WHITE");
		assertThat(results.get("packagesPerHour")).isEqualTo(json.readTree("[1]"));
		assertThat(results.get("averageLeadTimeSeconds").isNull()).isTrue();
		assertThat(results.get("energyPerHourWh")).hasSizeLessThanOrEqualTo(1);
		assertThat(results.get("machines")).hasSize(6);
		assertThat(results.get("machines").get(0).fieldNames()).toIterable().containsExactly("machineName",
				"energyWh", "energySharePercent", "energyPerPackageWh", "overheatingCounter", "processedSteps");
		assertThat(results.get("mostOverheated")).isEqualTo(json.readTree("[]"));
	}

	@Test
	void saysThatAnUnknownRunIsNotFound() throws Exception {
		run(Runs.body(0, 1, 0, 1, "1.0", "1.0"));

		for (String id : new String[] { "999999", "0", "abc", "-1", "1.5", "99999999999999999999" }) {
			Answer answer = send("GET", "/api/runs/" + id, null);
			assertThat(answer.status()).as(id).isEqualTo(404);
			assertThat(answer.body()).as(id).isEqualTo(json.readTree("{\"message\":\"Run not found\"}"));
		}
	}

	@Test
	void offersNoWayToChangeARun() throws Exception {
		long id = run(Runs.body(0, 1, 0, 1, "1.0", "1.0"));
		JsonNode before = get("/api/runs/" + id);

		for (String path : new String[] { "/api/runs", "/api/runs/" + id, "/api/runs/recent" }) {
			for (String method : new String[] { "DELETE", "PUT", "POST", "PATCH" }) {
				assertThat(send(method, path, null).status()).as(method + " " + path).isEqualTo(405);
			}
		}
		assertThat(get("/api/runs/" + id)).isEqualTo(before);
	}
}
