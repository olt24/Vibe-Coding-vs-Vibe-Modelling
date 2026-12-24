package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.TimeUnit;
import java.util.function.BooleanSupplier;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.TextWebSocketHandler;

/** AC-15: applying a schedule sets the machine's dates and the health score, and open views are told. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = "spring.datasource.url=jdbc:h2:mem:transfer")
class MaintenanceAcceptanceTest {

	private static final ObjectMapper M = new ObjectMapper();

	@Autowired
	TestRestTemplate rest;
	@Autowired
	MessageProcessor processor;
	@LocalServerPort
	int port;

	private static HttpEntity<String> json(String body) {
		HttpHeaders headers = new HttpHeaders();
		headers.setContentType(MediaType.APPLICATION_JSON);
		return new HttpEntity<>(body, headers);
	}

	private JsonNode get(String url) throws Exception {
		return M.readTree(rest.getForObject(url, String.class));
	}

	private JsonNode belt() throws Exception {
		for (JsonNode m : get("/api/machines")) {
			if (m.get("machineId").asText().equals("ConveyorBelt01")) {
				return m;
			}
		}
		throw new AssertionError("no belt");
	}

	private static void await(BooleanSupplier condition, Object context) throws InterruptedException {
		long end = System.nanoTime() + 3_000_000_000L;
		while (!condition.getAsBoolean() && System.nanoTime() < end) {
			Thread.sleep(20);
		}
		assertTrue(condition.getAsBoolean(), context.toString());
	}

	@Test
	void applyingTheScheduleUpdatesMachineScoreAndViews() throws Exception {
		List<JsonNode> pushed = new CopyOnWriteArrayList<>();
		WebSocketSession session = new StandardWebSocketClient().doHandshake(new TextWebSocketHandler() {
			@Override
			protected void handleTextMessage(WebSocketSession s, TextMessage message) throws Exception {
				pushed.add(M.readTree(message.getPayload()));
			}
		}, "ws://localhost:" + port + "/ws").get(5, TimeUnit.SECONDS);
		try {
			Thread.sleep(200); // the server has registered the client
			LocalDate today = LocalDate.now();
			LocalDate start = today.minusDays(10);
			long id = M.readTree(rest.postForObject("/api/schedules", json("{\"description\":\"AC-15\",\"machine\":\"conveyorBelt\","
					+ "\"startDate\":\"" + start + "\",\"duration\":30,\"durationUnit\":\"minutes\",\"repeatEvery\":30,"
					+ "\"repeatUnit\":\"days\"}"), String.class)).get("scheduleId").asLong();
			assertEquals("Never", belt().get("lastMaintenance").asText(), "creation applies nothing");
			assertEquals(-1, get("/api/stats").get("healthScore").asInt());

			String edit = "{\"description\":\"AC-15\",\"machine\":\"conveyorBelt\",\"startTime\":\"" + start + "T00:00\","
					+ "\"duration\":30,\"durationUnit\":\"minutes\",\"repeatEvery\":30,\"repeatUnit\":\"days\",\"applyToMonitoring\":true}";
			rest.put("/api/schedules/" + id, json(edit));

			assertEquals(start.toString(), belt().get("lastMaintenance").asText());
			assertEquals(today.plusDays(20).toString(), belt().get("maintenanceDue").asText());
			assertEquals(67, get("/api/stats").get("healthScore").asInt());
			await(() -> pushed.stream().anyMatch(p -> p.get("type").asText().equals("machine")
					&& p.get("data").get("lastMaintenance").asText().equals(start.toString())), pushed);
			await(() -> pushed.stream().anyMatch(p -> p.get("type").asText().equals("stats")
					&& p.get("data").get("healthScore").asInt() == 67), pushed);

			processor.process("PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting",
					"not json".getBytes(StandardCharsets.UTF_8));
			assertEquals(25, get("/api/stats").get("healthScore").asInt());
			assertEquals(start.toString(), belt().get("lastMaintenance").asText(), "a message keeps the dates");

			// deleting does not clear what was transferred
			rest.delete("/api/schedules/" + id);
			assertEquals(start.toString(), belt().get("lastMaintenance").asText());
		} finally {
			session.close();
		}
	}
}
