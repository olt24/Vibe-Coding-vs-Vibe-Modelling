package com.SE.Vibe.Coding_Base.web;

import static org.assertj.core.api.Assertions.assertThat;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CompletableFuture;
import java.util.stream.StreamSupport;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.simulation.run.Runs;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;

/** The simulation API over HTTP, on the application as it runs. */
// Every test gets a fresh application: runs, twins and counts change.
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = "ftdt.test.context=simulation-api")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class SimulationApiHttpTest {

	/** An hour at s = 1, which stays active for as long as any test needs. */
	private static final String LONG_RUN = Runs.body(0, 1, 0, 1, "1.0", "1.0");

	@LocalServerPort
	private int port;

	@Autowired
	private MessageProcessor processor;

	private final HttpClient client = HttpClient.newHttpClient();
	private final ObjectMapper json = new ObjectMapper();

	private record Answer(int status, JsonNode body) {
		String message() {
			return body.get("message").textValue();
		}
	}

	@AfterEach
	void stopAnyRun() throws Exception {
		send("POST", "/api/simulation/stop", null, null);
	}

	private HttpRequest request(String method, String path, String contentType, String body) {
		HttpRequest.Builder request = HttpRequest.newBuilder(URI.create("http://localhost:" + port + path))
				.method(method, body == null ? HttpRequest.BodyPublishers.noBody()
						: HttpRequest.BodyPublishers.ofString(body));
		if (contentType != null) {
			request.header("Content-Type", contentType);
		}
		return request.build();
	}

	private Answer send(String method, String path, String contentType, String body) throws Exception {
		HttpResponse<String> response = client.send(request(method, path, contentType, body),
				HttpResponse.BodyHandlers.ofString());
		assertThat(response.headers().firstValue("Content-Type").orElse("")).startsWith("application/json");
		return new Answer(response.statusCode(), json.readTree(response.body()));
	}

	private Answer start(String body) throws Exception {
		return send("POST", "/api/simulation/start", "application/json", body);
	}

	private Answer status() throws Exception {
		return send("GET", "/api/simulation", null, null);
	}

	@Test
	void givesOnlyThatNothingRunsBeforeTheFirstRun() throws Exception {
		Answer answer = status();

		assertThat(answer.status()).isEqualTo(200);
		assertThat(answer.body()).isEqualTo(json.readTree("""
				{"running":false,"runId":null,"parameters":null,"elapsedSimulatedSeconds":null,
				 "totalSimulatedSeconds":null,"percentDone":null,"expectedPackages":null,"generatedPackages":null,
				 "completedPackages":null,"overheatingEvents":null,"machines":null}"""));
	}

	@Test
	void startsARunShowsItsProgressAndStopsIt() throws Exception {
		Answer started = start(Runs.body(0, 0, 10, 20, "3", "1.0"));

		assertThat(started.status()).isEqualTo(201);
		long runId = started.body().get("runId").asLong();
		assertThat(runId).isPositive();
		assertThat(started.body()).hasSize(1);

		Thread.sleep(1_000);
		JsonNode during = status().body();
		assertThat(during.get("running").booleanValue()).isTrue();
		assertThat(during.get("runId").asLong()).isEqualTo(runId);
		assertThat(during.get("parameters")).isEqualTo(json.readTree(Runs.body(0, 0, 10, 20, "3.0", "1.0")));
		double elapsed = during.get("elapsedSimulatedSeconds").asDouble();
		// About 20 times the real time since the start.
		assertThat(elapsed).isBetween(15.0, 60.0);
		assertThat(during.get("totalSimulatedSeconds").asDouble()).isEqualTo(600);
		assertThat(during.get("percentDone").asDouble()).isEqualTo(100 * elapsed / 600);
		assertThat(during.get("expectedPackages").asInt()).isEqualTo(4);
		assertThat(during.get("generatedPackages").asInt()).isEqualTo(1);
		assertThat(during.get("completedPackages").asInt()).isZero();
		assertThat(during.get("overheatingEvents").asInt()).isZero();
		assertThat(during.get("machines")).hasSize(6);
		JsonNode sortingLine = during.get("machines").get(0);
		assertThat(sortingLine.fieldNames()).toIterable().containsExactly("machineName", "state", "stateName",
				"heldPackage", "heatLevel", "overloadPercent", "overheatingCounter");
		assertThat(sortingLine.get("machineName").textValue()).isEqualTo("SortingLine01");
		// The one package of this run so far, wherever it has got to.
		JsonNode holder = StreamSupport.stream(during.get("machines").spliterator(), false)
				.filter(machine -> !machine.get("heldPackage").isNull())
				.findFirst()
				.orElseThrow();
		assertThat(holder.get("heldPackage").fieldNames()).toIterable().containsExactly("id", "colour");
		assertThat(holder.get("heldPackage").get("colour").textValue()).isIn("RED", "BLUE", "WHITE");
		assertThat(during.get("machines").get(2).get("state").textValue()).isIn("IDLE", "RUNNING");

		Answer stopped = send("POST", "/api/simulation/stop", null, null);

		assertThat(stopped.status()).isEqualTo(200);
		assertThat(stopped.body().get("runId").asLong()).isEqualTo(runId);
		JsonNode after = status().body();
		assertThat(after.get("running").booleanValue()).isFalse();
		assertThat(after.get("runId").asLong()).isEqualTo(runId);
		double last = after.get("elapsedSimulatedSeconds").asDouble();
		assertThat(last).isGreaterThanOrEqualTo(elapsed);
		Thread.sleep(300);
		assertThat(status().body()).as("nothing moves after the end").isEqualTo(after);
	}

	@Test
	void refusesInvalidParametersWithAMessageAndStartsNothing() throws Exception {
		String[][] cases = {
				{ Runs.body(0, 0, 0, 1, "1.0", "1.0"), "The duration must be from 1 minute to 365 days" },
				{ Runs.body(366, 0, 0, 1, "1.0", "1.0"), "The duration must be from 1 minute to 365 days" },
				{ Runs.body(0, 1, 0, 501, "1.0", "1.0"), "speedMultiplier must be a whole number from 1 to 500" },
				{ Runs.body(0, 1, 0, 1, "5.5", "1.0"),
						"packageGenerationInterval must be from 1.0 to 5.0 with at most one decimal" },
				{ Runs.body(0, 1, 0, 1, "1.0", "1.05"),
						"machinePowerMultipliers.SortingLine01 must be from 0.5 to 2.0 with at most one decimal" },
				{ "{\"speedMultiplier\": 2}", "simulationDays is missing" },
				{ "[1, 2]", "The body must be one JSON object with the run parameters" },
				{ "{broken", "The body must be one JSON object with the run parameters" },
				{ null, "The body must be one JSON object with the run parameters" },
		};
		for (String[] invalid : cases) {
			Answer answer = start(invalid[0]);

			assertThat(answer.status()).as(invalid[0]).isEqualTo(400);
			assertThat(answer.body()).as(invalid[0]).hasSize(1);
			assertThat(answer.message()).isEqualTo(invalid[1]);
		}
		assertThat(status().body().get("runId").isNull()).isTrue();
	}

	@Test
	void refusesParametersThatAreNotSentAsJson() throws Exception {
		for (String contentType : new String[] { "text/plain", "application/x-www-form-urlencoded", null }) {
			Answer answer = send("POST", "/api/simulation/start", contentType, LONG_RUN);

			assertThat(answer.status()).as(contentType).isEqualTo(415);
			assertThat(answer.message()).isEqualTo("Unsupported Media Type");
		}
		assertThat(status().body().get("running").booleanValue()).isFalse();
	}

	@Test
	void refusesASecondStartAndAStopWithoutARun() throws Exception {
		Answer nothingToStop = send("POST", "/api/simulation/stop", null, null);
		assertThat(nothingToStop.status()).isEqualTo(409);
		assertThat(nothingToStop.message()).isEqualTo("No run is active");

		assertThat(start(LONG_RUN).status()).isEqualTo(201);
		Answer second = start(LONG_RUN);

		assertThat(second.status()).isEqualTo(409);
		assertThat(second.message()).isEqualTo("A run is already active");
		assertThat(status().body().get("runId").asLong()).isEqualTo(1);
	}

	@Test
	void startsOnlyOneOfManyStartsAtOnce() throws Exception {
		List<CompletableFuture<HttpResponse<String>>> starts = new ArrayList<>();
		for (int i = 0; i < 12; i++) {
			starts.add(HttpClient.newHttpClient().sendAsync(
					request("POST", "/api/simulation/start", "application/json", LONG_RUN),
					HttpResponse.BodyHandlers.ofString()));
		}

		List<Integer> statuses = starts.stream().map(start -> start.join().statusCode()).toList();

		assertThat(statuses).filteredOn(code -> code == 201).hasSize(1);
		assertThat(statuses).filteredOn(code -> code == 409).hasSize(11);
	}

	@Test
	void offersNoWayToDeleteARun() throws Exception {
		start(LONG_RUN);
		send("POST", "/api/simulation/stop", null, null);
		JsonNode before = status().body();

		// Paths that exist take no DELETE; the stored runs can only be read.
		for (String path : new String[] { "/api/simulation", "/api/simulation/start", "/api/simulation/stop",
				"/api/runs", "/api/runs/1" }) {
			assertThat(send("DELETE", path, null, null).status()).as(path).isEqualTo(405);
		}
		assertThat(send("DELETE", "/api/simulation/1", null, null).status()).isEqualTo(404);
		assertThat(status().body()).isEqualTo(before);
	}

	/** ING-9: messages keep changing the live twins during a run, and the run changes nothing of them. */
	@Test
	void leavesTheLiveTwinsToTheMessages() throws Exception {
		message("ConveyorBelt01", "conveyorActForward", "true");
		JsonNode before = send("GET", "/api/twins", null, null).body();

		// A whole run of 10 simulated minutes at s = 500, a little over a second.
		assertThat(start(Runs.body(0, 0, 10, 500, "1.0", "1.0")).status()).isEqualTo(201);
		awaitEnd();

		assertThat(status().body().get("completedPackages").asInt()).isPositive();
		assertThat(send("GET", "/api/twins", null, null).body())
				.as("a run changed nothing of the live twins").isEqualTo(before);

		start(LONG_RUN);
		long applied = processor.counts().applied();
		message("ConveyorBelt01", "isExecuting", "true");
		message("HighBay01", "highbaySensHorizontalEncoderCounter", "321");

		assertThat(processor.counts().applied()).as("messages are applied during a run").isEqualTo(applied + 2);
		JsonNode during = send("GET", "/api/twins", null, null).body();
		assertThat(during.get(2).get("state").textValue()).isEqualTo("RUNNING");
		assertThat(during.get(5).get("attributes").get("horizontal").asLong()).isEqualTo(321);
		assertThat(status().body().get("running").booleanValue()).isTrue();
	}

	private void awaitEnd() throws Exception {
		Instant deadline = Instant.now().plusSeconds(15);
		while (status().body().get("running").booleanValue()) {
			assertThat(Instant.now()).as("timed out").isBefore(deadline);
			Thread.sleep(50);
		}
	}

	private void message(String machine, String signal, String value) {
		processor.process("PLC/Island 1/Type/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}
}
