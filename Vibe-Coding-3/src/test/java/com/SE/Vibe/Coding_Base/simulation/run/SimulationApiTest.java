package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.Runs.count;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.stream.StreamSupport;
import java.util.Arrays;
import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;

/** The API of the simulation on a real port, with the real clock. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
// Every test starts with no run and an empty database.
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class SimulationApiTest {

	private static final ObjectMapper JSON = new ObjectMapper();

	private final HttpClient http = HttpClient.newHttpClient();

	@LocalServerPort
	private int port;

	@Autowired
	private Database database;

	@Autowired
	private RunService runs;

	@AfterEach
	void stopWhatStillRuns() {
		if (runs.status().running()) {
			runs.stopRun();
		}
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

	private HttpResponse<String> start(String body) throws IOException, InterruptedException {
		return send("POST", "/api/simulation/start", "application/json", body);
	}

	private HttpResponse<String> stop() throws IOException, InterruptedException {
		return send("POST", "/api/simulation/stop", null, null);
	}

	private JsonNode status() throws IOException, InterruptedException {
		HttpResponse<String> response = send("GET", "/api/simulation", null, null);
		assertEquals(200, response.statusCode());
		return JSON.readTree(response.body());
	}

	private static JsonNode json(HttpResponse<String> response) throws IOException {
		assertTrue(response.headers().firstValue("Content-Type").orElse("").startsWith("application/json"),
				response.headers().toString());
		return JSON.readTree(response.body());
	}

	/** An error is a JSON object with just a message. */
	private static String message(HttpResponse<String> response, int status) throws IOException {
		assertEquals(status, response.statusCode(), response.body());
		JsonNode body = json(response);
		assertEquals(1, body.size(), body.toString());
		return body.get("message").asText();
	}

	@Test
	void startAnswers201WithTheRunIdAndStopAnswers200() throws Exception {
		HttpResponse<String> started = start(Runs.body(10, 20, "3.0"));

		assertEquals(201, started.statusCode(), started.body());
		long id = json(started).get("runId").asLong();
		assertTrue(id > 0);
		assertEquals(1, json(started).size());

		HttpResponse<String> stopped = stop();

		assertEquals(200, stopped.statusCode(), stopped.body());
		assertEquals(id, json(stopped).get("runId").asLong());
		assertEquals(6, count(database, "machine_result"), "stored when the answer arrives");
	}

	@Test
	void theStatusHasItsElevenFieldsBeforeDuringAndAfterARun() throws Exception {
		List<String> names = List.of("running", "runId", "parameters", "elapsedSimulatedSeconds",
				"totalSimulatedSeconds", "percentageDone", "expectedPackages", "generatedPackages",
				"completedPackages", "overheatingEvents", "machines");
		JsonNode never = status();
		assertEquals(names, fieldNames(never));
		assertFalse(never.get("running").asBoolean());
		names.stream().skip(1).forEach(name -> assertTrue(never.get(name).isNull(), name));

		long id = json(start(Runs.body(10, 500, "3.0"))).get("runId").asLong();
		Thread.sleep(400);
		JsonNode during = status();

		assertEquals(names, fieldNames(during));
		assertTrue(during.get("running").asBoolean());
		assertEquals(id, during.get("runId").asLong());
		assertEquals(500, during.get("parameters").get("speedMultiplier").asInt());
		assertEquals(10, during.get("parameters").get("simulationMinutes").asInt());
		assertEquals("3.0", during.get("parameters").get("packageGenerationInterval").asText());
		assertEquals(6, during.get("parameters").get("machinePowerMultipliers").size());
		assertEquals(600, during.get("totalSimulatedSeconds").asLong());
		// 400 ms at speed 500 are 200 s; the status may be a step old, and the host may be slow.
		double elapsed = during.get("elapsedSimulatedSeconds").asDouble();
		assertTrue(elapsed >= 100 && elapsed <= 600, "elapsed " + elapsed);
		assertEquals(elapsed / 6, during.get("percentageDone").asDouble(), 1e-6);
		assertEquals(4, during.get("expectedPackages").asLong());
		JsonNode machines = during.get("machines");
		assertEquals(Arrays.stream(Machine.values()).map(Machine::machineName).toList(),
				StreamSupport.stream(machines.spliterator(), false).map(one -> one.get("machineName").asText())
						.toList());
		for (JsonNode one : machines) {
			assertEquals(List.of("machineName", "state", "stateName", "heldPackage", "heatLevel",
					"overloadPercentage", "overheatingCounter"), fieldNames(one));
			if (!one.get("heldPackage").isNull()) {
				assertEquals(List.of("id", "colour"), fieldNames(one.get("heldPackage")));
				assertTrue(List.of("RED", "BLUE", "WHITE").contains(one.get("heldPackage").get("colour").asText()));
			}
		}

		stop();
		JsonNode after = status();
		assertFalse(after.get("running").asBoolean());
		assertEquals(id, after.get("runId").asLong());
	}

	@Test
	void theStatusOfARunThatEndedByItselfShowsItsEnd() throws Exception {
		// Ten simulated minutes at speed 500 take 1.2 s.
		start(Runs.body(10, 500, "3.0"));
		long deadline = System.nanoTime() + 20_000_000_000L;
		while (status().get("running").asBoolean()) {
			assertTrue(System.nanoTime() < deadline, "the run did not end");
			Thread.sleep(100);
		}

		JsonNode ended = status();

		assertEquals(600.0, ended.get("elapsedSimulatedSeconds").asDouble());
		assertEquals(100.0, ended.get("percentageDone").asDouble());
		assertEquals(4, ended.get("generatedPackages").asInt());
		assertEquals(3, ended.get("completedPackages").asInt());
		assertEquals(409, stop().statusCode());
	}

	@Test
	void runsWithTheValuesAtTheLimitsOfTable32Start() throws Exception {
		for (String body : new String[] {
				// The shortest and slowest, then the longest and fastest.
				Runs.body("0", "0", "1", "1", "1.0", "0.5"), Runs.body("365", "0", "0", "500", "5.0", "2.0"),
				Runs.body("0", "0", "525600", "500", "1.0", "2.0") }) {
			HttpResponse<String> started = start(body);

			assertEquals(201, started.statusCode(), started.body());
			assertTrue(status().get("running").asBoolean());
			assertEquals(200, stop().statusCode());
		}
		assertEquals(3, count(database, "simulation_run"));
	}

	@Test
	void aSecondStartAndAStopWithoutARunAnswer409WithAMessage() throws Exception {
		assertEquals("No run is active", message(stop(), 409));

		long id = json(start(Runs.body(10, 1, "3.0"))).get("runId").asLong();

		assertTrue(message(start(Runs.body(10, 1, "3.0")), 409).contains("Run " + id + " is active"));
		assertEquals(1, count(database, "simulation_run"));
	}

	@Test
	void unusableParametersAnswer400WithAMessageAndStoreNothing() throws Exception {
		assertEquals("speedMultiplier must be from 1 to 500",
				message(start(Runs.body(10, 501, "3.0")), 400));
		assertEquals("packageGenerationInterval must be from 1.0 to 5.0",
				message(start(Runs.body(10, 20, "0.9")), 400));
		assertEquals("packageGenerationInterval must have at most one decimal",
				message(start(Runs.body(10, 20, "1.25")), 400));
		assertTrue(message(start("{}"), 400).contains("must also have"));
		assertTrue(message(start("nonsense"), 400).contains("not valid JSON"));
		assertTrue(message(start(null), 400).contains("must be a JSON object"));
		assertTrue(message(start(Runs.body("1e999999999", "0", "0", "1", "1.0", "1.0")), 400)
				.startsWith("simulationDays must be from"));

		assertEquals(0, count(database, "simulation_run"));
		assertFalse(status().get("running").asBoolean());
	}

	/** A form on another site can send these without the browser asking this server first. */
	@Test
	void startingNeedsAJsonContentType() throws Exception {
		for (String type : new String[] { "text/plain", "application/x-www-form-urlencoded",
				"multipart/form-data; boundary=x", null }) {
			HttpResponse<String> response = send("POST", "/api/simulation/start", type, Runs.body(10, 20, "3.0"));

			assertEquals("Unsupported Media Type", message(response, 415), String.valueOf(type));
		}
		assertEquals(0, count(database, "simulation_run"));
		assertEquals(201, send("POST", "/api/simulation/start", "application/json; charset=UTF-8",
				Runs.body(10, 20, "3.0")).statusCode());
	}

	@Test
	void aStorageFailureAnswers500WithAMessageThatShowsNothingOfTheDatabase() throws Exception {
		Runs.change(database, "ALTER TABLE simulation_parameters ADD CONSTRAINT refused CHECK (1 = 0) NOCHECK");

		String message = message(start(Runs.body(10, 20, "3.0")), 500);

		assertEquals("The run could not be stored, so it was not started", message);
	}

	@Test
	void nothingCanBeDeleted() throws Exception {
		start(Runs.body(10, 20, "3.0"));
		stop();
		String stored = Runs.everything(database);

		for (String path : new String[] { "/api/simulation", "/api/simulation/1", "/api/simulation/runs",
				"/api/simulation/runs/1", "/api/runs/1", "/api/simulation/start", "/api/simulation/stop" }) {
			int answer = send("DELETE", path, null, null).statusCode();

			assertTrue(answer == 404 || answer == 405, path + " answered " + answer);
		}
		assertEquals(stored, Runs.everything(database));
	}

	@Test
	void theOtherMethodsAreRefused() throws Exception {
		assertEquals(405, send("GET", "/api/simulation/start", null, null).statusCode());
		assertEquals(405, send("GET", "/api/simulation/stop", null, null).statusCode());
		assertEquals(405, send("POST", "/api/simulation", "application/json", "{}").statusCode());
	}

	private static List<String> fieldNames(JsonNode node) {
		List<String> names = new ArrayList<>();
		node.fieldNames().forEachRemaining(names::add);
		return names;
	}
}
