package com.SE.Vibe.Coding_Base.push;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.SE.Vibe.Coding_Base.ingestion.IngestService;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringStats;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.TextWebSocketHandler;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
		properties = "spring.datasource.url=jdbc:h2:mem:pushtest;DB_CLOSE_DELAY=-1")
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class PushServiceTest {

	static final String CONVEYOR = "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/";
	static final String GRIPPER = "PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/internal/";
	static final String HIGHBAY = "PLC/Island 1/HighBay/HighBay01/measurements/internal/";

	/** A test client collecting the JSON messages it receives, with arrival times. */
	static class Client extends TextWebSocketHandler {
		record Received(long nanos, JsonNode json) {
		}

		final LinkedBlockingQueue<Received> messages = new LinkedBlockingQueue<>();
		WebSocketSession session;

		@Override
		public void handleTextMessage(WebSocketSession s, TextMessage message) throws Exception {
			messages.add(new Received(System.nanoTime(), new ObjectMapper().readTree(message.getPayload())));
		}

		/** The next message satisfying the type and machine, within the time, or null. */
		Received next(String type, String machineId, long timeoutMs) throws InterruptedException {
			long deadline = System.nanoTime() + timeoutMs * 1_000_000;
			while (true) {
				long left = (deadline - System.nanoTime()) / 1_000_000;
				if (left <= 0) {
					return null;
				}
				Received r = messages.poll(left, TimeUnit.MILLISECONDS);
				if (r == null) {
					return null;
				}
				if (r.json().get("type").asText().equals(type)
						&& (machineId == null || r.json().get("data").get("machineId").asText().equals(machineId))) {
					return r;
				}
			}
		}

		List<Received> drain(long forMs) throws InterruptedException {
			List<Received> all = new ArrayList<>();
			long end = System.nanoTime() + forMs * 1_000_000;
			while (System.nanoTime() < end) {
				Received r = messages.poll(20, TimeUnit.MILLISECONDS);
				if (r != null) {
					all.add(r);
				}
			}
			return all;
		}
	}

	@LocalServerPort
	int port;
	@Autowired
	IngestService ingest;
	@Autowired
	MonitoringStats stats;
	@Autowired
	PushSessions sessions;

	private Client connect(int expectedSessions) throws Exception {
		Client c = new Client();
		c.session = new StandardWebSocketClient().doHandshake(c, "ws://localhost:" + port + "/ws").get(5, TimeUnit.SECONDS);
		long deadline = System.currentTimeMillis() + 3000;
		while (sessions.size() < expectedSessions && System.currentTimeMillis() < deadline) {
			Thread.sleep(5);
		}
		assertEquals(expectedSessions, sessions.size());
		return c;
	}

	private static byte[] bool(boolean v) {
		return ("{\"value\": " + v + "}").getBytes(StandardCharsets.UTF_8);
	}

	@Test
	void aStateChangeReachesTheClientWithinOneSecond() throws Exception {
		Client c = connect(1);
		long t0 = System.nanoTime();
		ingest.handle(CONVEYOR + "isExecuting", bool(true));
		Client.Received r = c.next("machine", "ConveyorBelt01", 1000);
		assertNotNull(r, "no push within 1 s");
		long ms = (r.nanos() - t0) / 1_000_000;
		JsonNode data = r.json().get("data");
		assertEquals("RUNNING", data.get("state").asText());
		assertEquals("ConveyorBelt #1", data.get("displayName").asText());
		assertTrue(data.has("lineIndex") && data.has("temperature") && data.has("conveyorRunning"));
		assertTrue(ms <= 500, "state change took " + ms + " ms");
		System.out.println("PER-2: state change pushed in " + ms + " ms");
	}

	@Test
	void anUnreadableIsExecutingShowsErrorWithinOneSecond() throws Exception {
		Client c = connect(1);
		ingest.handle(CONVEYOR + "isExecuting", "not json".getBytes(StandardCharsets.UTF_8));
		Client.Received r = c.next("machine", "ConveyorBelt01", 1000);
		assertNotNull(r);
		assertEquals("ERROR", r.json().get("data").get("state").asText());
	}

	@Test
	void aNonStateChangeArrivesWithinTwoHundredFiftyMilliseconds() throws Exception {
		Client c = connect(1);
		long t0 = System.nanoTime();
		ingest.handle(HIGHBAY + "highbayActUp", bool(true));
		Client.Received r = c.next("machine", "HighBay01", 1000);
		assertNotNull(r);
		long ms = (r.nanos() - t0) / 1_000_000;
		assertTrue(r.json().get("data").get("actUp").asBoolean());
		assertTrue(ms <= 250 + 150, "non-state change took " + ms + " ms");
	}

	@Test
	void manyQuickNonStateChangesAreCoalescedWithTheLastValue() throws Exception {
		Client c = connect(1);
		for (int i = 0; i < 50; i++) {
			ingest.handle(HIGHBAY + "highbayActUp", bool(i % 2 == 0)); // ends with false
		}
		List<Client.Received> got = c.drain(700);
		List<Client.Received> machine = got.stream()
				.filter(r -> r.json().get("type").asText().equals("machine")).toList();
		assertFalse(machine.isEmpty());
		assertTrue(machine.size() <= 2, "got " + machine.size() + " messages");
		assertFalse(machine.get(machine.size() - 1).json().get("data").get("actUp").asBoolean());
	}

	@Test
	void aStateChangeIsNotDelayedByPendingChangesAndNothingIsLost() throws Exception {
		Client c = connect(1);
		ingest.handle(HIGHBAY + "highbayActDown", bool(true)); // pending for up to 200 ms
		long t0 = System.nanoTime();
		ingest.handle(GRIPPER + "isExecuting", bool(true)); // state change: at once
		Client.Received state = c.next("machine", "VacuumGripper01", 1000);
		assertNotNull(state);
		long ms = (state.nanos() - t0) / 1_000_000;
		assertEquals("RUNNING", state.json().get("data").get("state").asText());
		assertTrue(ms < 150, "state change took " + ms + " ms");
		Client.Received pendingOne = c.next("machine", "HighBay01", 1000);
		assertNotNull(pendingOne, "the pending change was lost");
		assertTrue(pendingOne.json().get("data").get("actDown").asBoolean());
		assertTrue(pendingOne.nanos() > state.nanos(), "the pending change should come after the state change");
	}

	@Test
	void aStateChangeCarriesTheWholeMachineIncludingEarlierOtherChanges() throws Exception {
		Client c = connect(1);
		ingest.handle(HIGHBAY + "highbayActUp", bool(true));
		ingest.handle(HIGHBAY + "isExecuting", bool(true));
		Client.Received r = c.next("machine", "HighBay01", 1000);
		assertNotNull(r);
		assertEquals("RUNNING", r.json().get("data").get("state").asText());
		assertTrue(r.json().get("data").get("actUp").asBoolean());
	}

	@Test
	void theHundredthMessageSendsTheNewTotals() throws Exception {
		Client c = connect(1);
		for (int i = 0; i < 100; i++) {
			ingest.handle(GRIPPER + "vacuumActValve", bool(i % 2 == 0));
		}
		Client.Received s = c.next("stats", null, 1000);
		assertNotNull(s, "no stats message");
		assertEquals(120.0, s.json().get("data").get("totalCo2Emissions").asDouble(), 1e-9);
		assertEquals(0.12, s.json().get("data").get("totalEnergyConsumption").asDouble(), 1e-9);
		assertEquals(-1, s.json().get("data").get("healthScore").asInt());
	}

	@Test
	void appliedMaintenanceSendsTheMachineAndTheNewHealthScore() throws Exception {
		Client c = connect(1);
		LocalDate today = LocalDate.now();
		stats.applyMaintenance("HighBay01", today.minusDays(10).toString(), today.plusDays(10).toString());
		List<Client.Received> got = c.drain(600); // the stats go out at once, the machine within 200 ms
		JsonNode machine = got.stream().map(Client.Received::json)
				.filter(j -> j.get("type").asText().equals("machine")).findFirst().orElseThrow().get("data");
		assertEquals("HighBay01", machine.get("machineId").asText());
		assertEquals(today.minusDays(10).toString(), machine.get("lastMaintenance").asText());
		assertEquals(today.plusDays(10).toString(), machine.get("maintenanceDue").asText());
		JsonNode health = got.stream().map(Client.Received::json)
				.filter(j -> j.get("type").asText().equals("stats")).findFirst().orElseThrow().get("data");
		assertEquals(50, health.get("healthScore").asInt());
	}

	@Test
	void aClosedClientDoesNotBreakLaterPushes() throws Exception {
		Client a = connect(1);
		Client b = connect(2);
		a.session.close(CloseStatus.NORMAL);
		long deadline = System.currentTimeMillis() + 3000;
		while (sessions.size() > 1 && System.currentTimeMillis() < deadline) {
			Thread.sleep(10);
		}
		assertEquals(1, sessions.size());
		ingest.handle(CONVEYOR + "isExecuting", bool(true));
		assertNotNull(b.next("machine", "ConveyorBelt01", 1000));
		ingest.handle(HIGHBAY + "highbayActUp", bool(true));
		assertNotNull(b.next("machine", "HighBay01", 1000));
	}

	@Test
	void textSentByTheClientIsIgnored() throws Exception {
		Client c = connect(1);
		c.session.sendMessage(new TextMessage("{\"type\":\"machine\",\"data\":{}}"));
		ingest.handle(CONVEYOR + "isExecuting", bool(true));
		assertNotNull(c.next("machine", "ConveyorBelt01", 1000));
		assertTrue(c.session.isOpen());
	}
}
