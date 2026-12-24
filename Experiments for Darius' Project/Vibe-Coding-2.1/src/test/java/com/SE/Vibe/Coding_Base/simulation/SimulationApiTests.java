package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;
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

@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT,
		properties = "spring.datasource.url=jdbc:h2:mem:runapi;DB_CLOSE_DELAY=-1")
class SimulationApiTests {

	@Autowired
	private TestRestTemplate rest;

	private ResponseEntity<JsonNode> post(String body) {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		return rest.postForEntity("/api/simulations", new HttpEntity<>(body, headers), JsonNode.class);
	}

	@Test
	void createsListsAndReadsARun() throws InterruptedException {
		ResponseEntity<JsonNode> created = post("""
				{"simulationName": "AC-5", "allMachines": true, "simulationSpeed": 10000}""");

		assertEquals(HttpStatus.CREATED, created.getStatusCode());
		JsonNode run = created.getBody();
		assertEquals("RUNNING", run.get("state").asText());
		assertTrue(run.at("/machines/0/actionLog").isMissingNode(), "a new run is answered without logs");
		assertEquals(6, run.get("machines").size());
		long id = run.get("simulationId").asLong();

		JsonNode read = rest.getForObject("/api/simulations/" + id, JsonNode.class);
		for (int i = 0; i < 100 && read.get("state").asText().equals("RUNNING"); i++) {
			Thread.sleep(20);
			read = rest.getForObject("/api/simulations/" + id, JsonNode.class);
		}

		assertEquals("FINISHED", read.get("state").asText());
		assertEquals(144, read.get("totalConsumption").asInt());
		assertTrue(read.get("failureReason").isNull());
		assertEquals(10_000, read.at("/config/speedModifier").asInt());
		assertEquals("sortingLine", read.at("/machines/0/name").asText());
		assertEquals("sortingLine", read.at("/machines/0/slotKey").asText());
		assertEquals("sortItem", read.at("/machines/0/config/processName").asText());
		assertEquals(2, read.at("/machines/5/storedItems").asInt(), "internal attributes are served flat");
		assertTrue(read.at("/machines/5/attributes").isMissingNode());
		assertTrue(read.at("/machines/1/itemGrabbed").isBoolean());
		assertEquals(9_000, read.at("/machines/0/result/simulatedDurationMs").asInt());
		assertTrue(read.at("/machines/0/result/realDurationMs").isNumber());
		assertTrue(read.at("/machines/0/actionLog/0").asText().contains("Tool swap to red"));
		JsonNode listed = rest.getForObject("/api/simulations", JsonNode.class);
		assertTrue(listed.at("/0/machines/0/actionLog").isMissingNode(), "the list has no logs");
	}

	@Test
	void refusesABadRequestWithAMessageAndCreatesNothing() {
		int before = rest.getForObject("/api/simulations", JsonNode.class).size();

		ResponseEntity<JsonNode> refused = post("""
				{"simulationName": "x", "allMachines": true, "redPackagesCount": "2"}""");

		assertEquals(HttpStatus.BAD_REQUEST, refused.getStatusCode());
		assertTrue(refused.getBody().get("message").asText().contains("redPackagesCount"));
		assertEquals(HttpStatus.BAD_REQUEST, post("not json").getStatusCode());
		assertEquals(before, rest.getForObject("/api/simulations", JsonNode.class).size());
	}

	private ResponseEntity<JsonNode> act(long id, String action) {
		return rest.postForEntity("/api/simulations/" + id + "/" + action, null, JsonNode.class);
	}

	@Test
	void stopsAndRestartsARun() {
		long id = post("""
				{"simulationName": "long", "allMachines": true}""").getBody().get("simulationId").asLong();

		assertEquals(HttpStatus.CONFLICT, act(id, "restart").getStatusCode());
		ResponseEntity<JsonNode> stopped = act(id, "stop");
		assertEquals(HttpStatus.OK, stopped.getStatusCode());
		assertEquals("Stopped by user", stopped.getBody().get("failureReason").asText());
		assertTrue(stopped.getBody().at("/machines/0/actionLog").isArray());

		ResponseEntity<JsonNode> again = act(id, "stop");
		assertEquals(HttpStatus.CONFLICT, again.getStatusCode());
		assertTrue(again.getBody().get("message").asText().contains("not running"));

		ResponseEntity<JsonNode> restarted = act(id, "restart");
		assertEquals(HttpStatus.CREATED, restarted.getStatusCode());
		assertEquals("long", restarted.getBody().get("name").asText());
		assertEquals(HttpStatus.OK, act(restarted.getBody().get("simulationId").asLong(), "stop").getStatusCode());

		assertEquals(HttpStatus.NOT_FOUND, act(424_242, "stop").getStatusCode());
		assertEquals(HttpStatus.NOT_FOUND, act(424_242, "restart").getStatusCode());
	}

	@Test
	void answers404ForAnUnknownRun() {
		ResponseEntity<JsonNode> response = rest.getForEntity("/api/simulations/424242", JsonNode.class);

		assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
		assertTrue(response.getBody().get("message").asText().contains("424242"));
	}
}
