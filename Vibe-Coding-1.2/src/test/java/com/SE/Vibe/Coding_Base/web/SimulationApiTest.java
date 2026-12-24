package com.SE.Vibe.Coding_Base.web;

import static com.SE.Vibe.Coding_Base.simulation.run.StoredRuns.json;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.reset;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.sql.SQLException;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.run.FakeRunClock;
import com.SE.Vibe.Coding_Base.simulation.run.RunClock;
import com.SE.Vibe.Coding_Base.simulation.run.RunStore;
import com.SE.Vibe.Coding_Base.simulation.run.StoredRuns;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.mock.mockito.SpyBean;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Import;
import org.springframework.context.annotation.Primary;

/**
 * The simulation API of the running application, with a clock the test moves. The HTTP client is Java's
 * own: the one behind Spring's test client silently leaves out an {@code Origin} header.
 */
@Timeout(60)
@Import(SimulationApiTest.ControlledClock.class)
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = "ftdt.test.context=simulation-api")
class SimulationApiTest {

	private static final String START = "/api/simulation/start";
	private static final String STOP = "/api/simulation/stop";

	/**
	 * Only imported by this test. It deliberately has no Spring annotation: a test that starts the whole
	 * application scans every class on the test path, and would take its clock, which never moves.
	 */
	static class ControlledClock {

		@Bean
		@Primary
		FakeRunClock fakeRunClock() {
			return new FakeRunClock();
		}
	}

	@LocalServerPort
	private int port;

	@Autowired
	private RunClock clock;

	@Autowired
	private Database database;

	@SpyBean
	private RunStore store;

	private final HttpClient http = HttpClient.newHttpClient();
	private final ObjectMapper mapper = new ObjectMapper();

	@AfterEach
	void stopAnyRun() throws Exception {
		reset(store);
		send("POST", STOP, null, null);
	}

	@Test
	void ac7ThroughTheApi() throws Exception {
		assertEquals("{\"running\":false,\"runId\":null,\"parameters\":null,\"elapsedSimulatedSeconds\":null,"
				+ "\"totalSimulatedSeconds\":null,\"percentage\":null,\"expectedPackages\":null,"
				+ "\"generatedPackages\":null,\"completedPackages\":null,\"overheatingEvents\":null}",
				send("GET", "/api/simulation", null, null).body());

		HttpResponse<String> started = start(json(10, 20, "3.0"));
		assertEquals(201, started.statusCode(), started.body());
		long id = body(started).get("runId").asLong();
		assertEquals(Map.of("runId", (int) id), mapper.readValue(started.body(), Map.class));

		fake().advance(Duration.ofSeconds(15));
		JsonNode running = awaitStatus(300.0);
		assertTrue(running.get("running").asBoolean());
		assertEquals(id, running.get("runId").asLong());
		assertEquals(mapper.readTree(json(10, 20, "3.0")), running.get("parameters"));
		assertEquals(600, running.get("totalSimulatedSeconds").asInt());
		assertEquals(50.0, running.get("percentage").asDouble(), 1e-9);
		assertEquals(List.of(4, 2, 1, 0), List.of(running.get("expectedPackages").asInt(),
				running.get("generatedPackages").asInt(), running.get("completedPackages").asInt(),
				running.get("overheatingEvents").asInt()));

		HttpResponse<String> stopped = send("POST", STOP, null, null);

		assertEquals(200, stopped.statusCode(), stopped.body());
		assertEquals(id, body(stopped).get("runId").asLong());
		assertFalse(status().get("running").asBoolean());
		Map<String, Object> run = StoredRuns.select(database, "SELECT * FROM simulation_run WHERE id = ?", id).get(0);
		assertEquals(2, run.get("generated_packages"));
		assertEquals(20.26, (Double) run.get("total_energy"), 0.05 * 20.26);
	}

	@Test
	void aSecondStartGets409WithAMessageAndAStopWithoutARunToo() throws Exception {
		assertMessage(409, "No run is active", send("POST", STOP, null, null));
		assertEquals(201, start(json(10, 1, "3.0")).statusCode());
		long runs = runs();

		assertMessage(409, "already active", start(json(5, 1, "1.0")));

		assertEquals(runs, runs());
		assertTrue(status().get("running").asBoolean());
	}

	@Test
	void ofSimultaneousStartsOneGets201AndTheOthers409() throws Exception {
		long before = runs();
		List<CompletableFuture<HttpResponse<String>>> starts = new ArrayList<>();
		for (int i = 0; i < 6; i++) {
			starts.add(http.sendAsync(request("POST", START, json(10, 1, "3.0"), "application/json").build(),
					HttpResponse.BodyHandlers.ofString()));
		}

		List<Integer> codes = starts.stream().map(answer -> answer.join().statusCode()).sorted().toList();

		assertEquals(List.of(201, 409, 409, 409, 409, 409), codes);
		assertEquals(before + 1, runs());
	}

	@Test
	void invalidParametersGet400NamingThemAndStartNothing() throws Exception {
		long before = runs();

		assertMessage(400, "speedMultiplier", start(json(10, 501, "3.0")));
		assertMessage(400, "packageGenerationInterval", start(json(10, 1, "0.9")));
		assertMessage(400, "speedMultiplier", start(json(10, 1, "3.0").replace("\"speedMultiplier\":1",
				"\"speedMultiplier\":1e999999999")));
		assertMessage(400, "simulated duration", start(json(0, 1, "3.0")));
		assertMessage(400, "JSON object", start("not json"));
		assertMessage(400, "JSON object", start(""));
		assertMessage(400, "longer than", start("{\"a\":\"" + "x".repeat(100_000) + "\"}"));

		assertEquals(before, runs());
		assertFalse(status().get("running").asBoolean());
	}

	@Test
	void aStartThatDoesNotSayItIsJsonGets415() throws Exception {
		for (String type : new String[] { null, "text/plain", "application/x-www-form-urlencoded", "nonsense" }) {
			assertMessage(415, "application/json", send("POST", START, json(10, 1, "3.0"), type));
		}
		assertEquals(201, send("POST", START, json(10, 1, "3.0"), "application/json; charset=utf-8").statusCode());
	}

	@Test
	void whenTheDatabaseDoesNotTakeARunTheAnswerIs500WithAMessage() throws Exception {
		doThrow(new SQLException("no database")).when(store).create(any(), any());
		assertMessage(500, "could not be stored", start(json(10, 1, "3.0")));
		assertFalse(status().get("running").asBoolean());

		reset(store);
		assertEquals(201, start(json(10, 1, "3.0")).statusCode());
		doThrow(new SQLException("no database")).when(store).finish(anyLong(), any(), anyLong(), any(), any());
		HttpResponse<String> stopped = send("POST", STOP, null, null);

		assertMessage(500, "could not be stored", stopped);
		assertFalse(stopped.body().contains("no database"), "internal details stay in the log");
		assertFalse(status().get("running").asBoolean());
	}

	// ---- Other sites ------------------------------------------------------------

	@Test
	void aPageOfAnotherOriginCanNeitherStartNorStopARun() throws Exception {
		long before = runs();
		for (String origin : List.of("http://evil.example", "http://localhost:" + (port + 1),
				"https://localhost:" + port, "null")) {
			HttpResponse<String> refused = http.send(request("POST", START, json(10, 1, "3.0"), "application/json")
					.header("Origin", origin).build(), HttpResponse.BodyHandlers.ofString());
			assertMessage(403, "other sites", refused);
		}
		assertEquals(before, runs());

		assertEquals(201, start(json(10, 1, "3.0")).statusCode());
		for (String path : List.of(STOP, "/api;x=1/simulation/stop", "/api/simulation/./stop")) {
			HttpResponse<String> refused = http.send(request("POST", path, null, null)
					.header("Origin", "http://evil.example").build(), HttpResponse.BodyHandlers.ofString());
			assertEquals(403, refused.statusCode(), path);
		}
		assertTrue(status().get("running").asBoolean(), "still running");
	}

	@Test
	void fttdtsOwnPageAndToolsWithoutAnOriginMayAndReadingIsNotAffected() throws Exception {
		String own = "http://localhost:" + port;
		HttpResponse<String> started = http.send(request("POST", START, json(10, 1, "3.0"), "application/json")
				.header("Origin", own).build(), HttpResponse.BodyHandlers.ofString());
		assertEquals(201, started.statusCode(), started.body());
		HttpResponse<String> read = http.send(request("GET", "/api/simulation", null, null)
				.header("Origin", "http://evil.example").build(), HttpResponse.BodyHandlers.ofString());
		assertEquals(200, read.statusCode(), "the browser itself keeps another site from reading the answer");
		assertFalse(read.headers().firstValue("Access-Control-Allow-Origin").isPresent());

		assertEquals(200, send("POST", STOP, null, null).statusCode(), "no Origin, as from curl");
	}

	@Test
	void thereIsNoWayToDeleteARun() throws Exception {
		for (String path : List.of("/api/simulation", "/api/simulation/1", "/api/runs/1")) {
			assertEquals(404, send("DELETE", path, null, null).statusCode(), path);
		}
	}

	private FakeRunClock fake() {
		return (FakeRunClock) clock;
	}

	private HttpResponse<String> start(String json) throws Exception {
		return send("POST", START, json, "application/json");
	}

	private HttpRequest.Builder request(String method, String path, String body, String contentType) {
		HttpRequest.Builder request = HttpRequest.newBuilder(URI.create("http://localhost:" + port + path))
				.method(method, body == null ? HttpRequest.BodyPublishers.noBody()
						: HttpRequest.BodyPublishers.ofString(body));
		if (contentType != null) {
			request.header("Content-Type", contentType);
		}
		return request;
	}

	private HttpResponse<String> send(String method, String path, String body, String contentType)
			throws IOException, InterruptedException {
		return http.send(request(method, path, body, contentType).build(), HttpResponse.BodyHandlers.ofString());
	}

	private JsonNode body(HttpResponse<String> response) throws IOException {
		return mapper.readTree(response.body());
	}

	private JsonNode status() throws Exception {
		return body(send("GET", "/api/simulation", null, null));
	}

	/** The status once a tick has brought simulated time here. */
	private JsonNode awaitStatus(double elapsed) throws Exception {
		long deadline = System.nanoTime() + Duration.ofSeconds(5).toNanos();
		while (true) {
			JsonNode status = status();
			if (status.path("elapsedSimulatedSeconds").asDouble(-1) == elapsed) {
				return status;
			}
			assertTrue(System.nanoTime() < deadline, "still " + status);
			Thread.sleep(20);
		}
	}

	private long runs() throws SQLException {
		return ((Number) StoredRuns.select(database, "SELECT COUNT(*) AS n FROM simulation_run").get(0).get("n"))
				.longValue();
	}

	private void assertMessage(int status, String expected, HttpResponse<String> response) throws IOException {
		assertEquals(status, response.statusCode(), response.body());
		assertTrue(response.headers().firstValue("Content-Type").orElse("").startsWith("application/json"));
		JsonNode body = body(response);
		assertEquals(1, body.size(), response.body());
		assertTrue(body.get("message").asText().contains(expected), response.body());
	}
}
