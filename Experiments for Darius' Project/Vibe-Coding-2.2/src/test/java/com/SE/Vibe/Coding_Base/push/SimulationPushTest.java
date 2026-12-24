package com.SE.Vibe.Coding_Base.push;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.SE.Vibe.Coding_Base.simulation.RunRequestParser;
import com.SE.Vibe.Coding_Base.simulation.SimulationService;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.TextWebSocketHandler;

/** The {@code simulation} and {@code simulationLog} messages of the WebSocket (PER-5). */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
		properties = "spring.datasource.url=jdbc:h2:mem:simpushtest;DB_CLOSE_DELAY=-1")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_CLASS)
class SimulationPushTest {

	record Received(long nanos, JsonNode json) {
	}

	static class Client extends TextWebSocketHandler {
		final LinkedBlockingQueue<Received> messages = new LinkedBlockingQueue<>();

		@Override
		public void handleTextMessage(WebSocketSession s, TextMessage message) throws Exception {
			messages.add(new Received(System.nanoTime(), new ObjectMapper().readTree(message.getPayload())));
		}
	}

	@LocalServerPort
	int port;
	@Autowired
	SimulationService service;
	@Autowired
	PushSessions sessions;

	private Client connect() throws Exception {
		Client c = new Client();
		new StandardWebSocketClient().doHandshake(c, "ws://localhost:" + port + "/ws").get(5, TimeUnit.SECONDS);
		long deadline = System.currentTimeMillis() + 3000;
		while (sessions.size() < 1 && System.currentTimeMillis() < deadline) {
			Thread.sleep(5);
		}
		return c;
	}

	private long start(int speed, boolean verbose) throws Exception {
		String json = "{\"simulationName\":\"push\",\"simulationSpeed\":" + speed + ",\"allMachines\":true,"
				+ "\"redPackagesCount\":1,\"bluePackagesCount\":1,\"verboseLog\":" + verbose + "}";
		return service.create(RunRequestParser.parse(new ObjectMapper().readTree(json))).simulationId();
	}

	/** Collects messages until the run's final simulation message arrives (or the time is up). */
	private List<Received> collect(Client c, long id, long timeoutMs) throws Exception {
		List<Received> all = new ArrayList<>();
		long end = System.currentTimeMillis() + timeoutMs;
		while (System.currentTimeMillis() < end) {
			Received r = c.messages.poll(100, TimeUnit.MILLISECONDS);
			if (r == null) {
				continue;
			}
			all.add(r);
			JsonNode j = r.json();
			if (j.get("type").asText().equals("simulation") && j.get("data").get("simulationId").asLong() == id
					&& !j.get("data").get("state").asText().equals("RUNNING")) {
				break;
			}
		}
		return all;
	}

	@Test
	void simulationMessagesAnnounceStartProgressAndEndWithoutLogs() throws Exception {
		Client c = connect();
		long id = start(20, true);
		List<Received> all = collect(c, id, 15_000);
		List<Received> runs = all.stream().filter(r -> r.json().get("type").asText().equals("simulation")).toList();
		assertTrue(runs.size() >= 6, "only " + runs.size() + " simulation messages");
		JsonNode first = runs.get(0).json().get("data");
		assertEquals(id, first.get("simulationId").asLong());
		assertEquals("RUNNING", first.get("state").asText());
		assertEquals(6, first.get("machines").size());
		for (JsonNode m : first.get("machines")) {
			assertTrue(m.get("actionLog").isNull());
		}
		JsonNode last = runs.get(runs.size() - 1).json().get("data");
		assertEquals("FINISHED", last.get("state").asText());
		assertEquals(144, last.get("totalConsumption").asLong());
		// during the run the messages come at about the 250 ms tick
		long maxGapMs = 0;
		for (int i = 1; i < runs.size(); i++) {
			maxGapMs = Math.max(maxGapMs, (runs.get(i).nanos() - runs.get(i - 1).nanos()) / 1_000_000);
		}
		assertTrue(maxGapMs < 600, "gap of " + maxGapMs + " ms between simulation messages");
	}

	@Test
	void logMessagesCarryTheWholeWindowAboutEverySecondAndAtSlotEnd() throws Exception {
		Client c = connect();
		long id = start(5, true); // the sorting line works for about 2 s, so at least one timed window and one at its end
		List<Received> all = collect(c, id, 40_000);
		List<Received> sorting = all.stream().filter(r -> r.json().get("type").asText().equals("simulationLog")
				&& r.json().get("data").get("slotKey").asText().equals("sortingLine")).toList();
		assertTrue(sorting.size() >= 2, "only " + sorting.size() + " sorting line windows");
		for (int i = 1; i < sorting.size(); i++) {
			long gap = (sorting.get(i).nanos() - sorting.get(i - 1).nanos()) / 1_000_000;
			assertTrue(gap <= 1500, "gap of " + gap + " ms between log windows");
		}
		JsonNode lastWindow = sorting.get(sorting.size() - 1).json().get("data");
		assertEquals(id, lastWindow.get("simulationId").asLong());
		JsonNode lines = lastWindow.get("lines");
		assertTrue(lines.get(lines.size() - 1).asText().endsWith(" Slot finished: 2/2 workpieces"));
		// windows grow: an earlier one is a prefix of the final one
		JsonNode firstLines = sorting.get(0).json().get("data").get("lines");
		for (int i = 0; i < firstLines.size() - 1; i++) {
			assertEquals(firstLines.get(i), lines.get(i));
		}
		// every slot got a final window
		long slots = all.stream().filter(r -> r.json().get("type").asText().equals("simulationLog"))
				.map(r -> r.json().get("data").get("slotKey").asText()).distinct().count();
		assertEquals(6, slots);
	}
}
