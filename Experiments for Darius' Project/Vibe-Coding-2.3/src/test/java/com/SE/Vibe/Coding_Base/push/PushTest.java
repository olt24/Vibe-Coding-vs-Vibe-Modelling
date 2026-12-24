package com.SE.Vibe.Coding_Base.push;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.monitoring.GlobalStats;
import com.SE.Vibe.Coding_Base.monitoring.StatsService;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.TextWebSocketHandler;

/** PER-2: changes reach a WebSocket client within 1 s; other changes within 250 ms plus margin. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT,
		properties = "spring.datasource.url=jdbc:h2:mem:push-ws")
class PushTest {

	static final String BASE = "PLC/Island 1/";
	static final String HIGH_BAY = BASE + "HighBay/HighBay01/measurements/internal/isExecuting";
	static final String VALVE = BASE + "VacuumGripper/VacuumGripper01/measurements/input/vacuumActValve";
	static final String ROT = BASE + "VacuumGripper/VacuumGripper02/measurements/input/vacuumSensRotEncoderCounter";
	static final String BELT_CMD = BASE + "ConveyorBelt/ConveyorBelt01/measurements/internal/command";

	private record Received(long nanos, JsonNode json) {
	}

	/** A connected test client collecting messages with their arrival time. */
	private static final class Client extends TextWebSocketHandler implements AutoCloseable {
		final LinkedBlockingQueue<Received> messages = new LinkedBlockingQueue<>();
		WebSocketSession session;
		private final ObjectMapper mapper = new ObjectMapper();

		@Override
		protected void handleTextMessage(WebSocketSession s, TextMessage m) throws Exception {
			messages.add(new Received(System.nanoTime(), mapper.readTree(m.getPayload())));
		}

		Received next(long timeoutMs) throws InterruptedException {
			return messages.poll(timeoutMs, TimeUnit.MILLISECONDS);
		}

		@Override
		public void close() throws Exception {
			if (session != null && session.isOpen()) {
				session.close();
			}
		}
	}

	@LocalServerPort
	int port;
	@Autowired
	MessageProcessor processor;
	@Autowired
	StatsService stats;
	@Autowired
	PushHandler pushHandler;

	List<Client> clients = new ArrayList<>();

	@BeforeEach
	void letEarlierFlushesFinish() throws Exception {
		Thread.sleep(400);
	}

	@AfterEach
	void closeClients() throws Exception {
		for (Client c : clients) {
			c.close();
		}
	}

	private Client connect() throws Exception {
		Client c = new Client();
		c.session = new StandardWebSocketClient().doHandshake(c, "ws://localhost:" + port + "/ws").get(5, TimeUnit.SECONDS);
		clients.add(c);
		return c;
	}

	/** Puts the machine into the opposite state first, so the measured message really is a change. */
	private void prime(String topic, String payload) throws Exception {
		send(topic, payload);
		Thread.sleep(400);
	}

	private void send(String topic, String payload) {
		processor.process(topic, payload.getBytes(StandardCharsets.UTF_8));
	}

	@Test
	void stateChangeReachesTheClientWithin1Second() throws Exception {
		prime(HIGH_BAY, "{\"value\": false}");
		Client c = connect();
		long t0 = System.nanoTime();
		send(HIGH_BAY, "{\"value\": true}");
		Received r = c.next(1000);
		assertNotNull(r, "no message within 1 s");
		assertTrue((r.nanos() - t0) / 1e6 < 1000);
		assertEquals("machine", r.json().get("type").asText());
		assertEquals("HighBay01", r.json().get("data").get("machineId").asText());
		assertEquals("RUNNING", r.json().get("data").get("state").asText());
		assertTrue(r.json().get("data").has("temperature"));
		assertTrue(r.json().get("data").has("actUp"));
	}

	@Test
	void stateChangeIsSentAtOnceNotAfterTheCoalescingDelay() throws Exception {
		prime(HIGH_BAY, "{\"value\": true}");
		Client c = connect();
		long t0 = System.nanoTime();
		send(HIGH_BAY, "{\"value\": false}");
		Received r = c.next(1000);
		assertNotNull(r);
		assertTrue((r.nanos() - t0) / 1e6 < 200, "state change took " + (r.nanos() - t0) / 1e6 + " ms");
	}

	@Test
	void attributeChangeArrivesWithin250MsPlusMargin() throws Exception {
		prime(VALVE, "{\"value\": false}");
		Client c = connect();
		long t0 = System.nanoTime();
		send(VALVE, "{\"value\": true}");
		Received r = c.next(1000);
		assertNotNull(r);
		double ms = (r.nanos() - t0) / 1e6;
		assertTrue(ms < 500, "attribute change took " + ms + " ms");
		assertEquals("VacuumGripper01", r.json().get("data").get("machineId").asText());
		assertTrue(r.json().get("data").get("valve").asBoolean());
	}

	@Test
	void burstIsCoalescedAndTheLastMessageCarriesTheLatestValue() throws Exception {
		Client c = connect();
		for (int i = 1; i <= 300; i++) {
			send(ROT, "{\"value\": " + i + "}");
		}
		Thread.sleep(700);
		List<Received> all = new ArrayList<>();
		c.messages.drainTo(all);
		assertFalse(all.isEmpty());
		assertTrue(all.size() <= 5, "300 changes gave " + all.size() + " messages");
		JsonNode last = all.get(all.size() - 1).json().get("data");
		assertEquals("VacuumGripper02", last.get("machineId").asText());
		assertEquals(300 / 61.2 * 360 % 360, last.get("rotation").asDouble(), 1e-6);
	}

	@Test
	void unchangedMessageSendsNothing() throws Exception {
		prime(VALVE, "{\"value\": true}");
		Client c = connect();
		send(VALVE, "{\"value\": true}");
		assertNull(c.next(600), "an unchanged value must not be pushed");
		send(BELT_CMD, "{\"value\": \"x\"}"); // accepted, changes no attribute
		assertNull(c.next(600));
	}

	@Test
	void statsAreSentWhenTheirValuesChange() throws Exception {
		Client c = connect();
		for (int i = 0; i < 100; i++) {
			send(BELT_CMD, "{\"value\": \"x\"}");
		}
		Received r = null;
		Received statsMessage = null;
		while ((r = c.next(800)) != null) {
			if (r.json().get("type").asText().equals("stats")) {
				statsMessage = r;
			}
		}
		assertNotNull(statsMessage, "no stats message after the 100th message");
		GlobalStats now = stats.snapshot();
		JsonNode d = statsMessage.json().get("data");
		assertEquals(now.getTotalCo2Emissions(), d.get("totalCo2Emissions").asDouble(), 1e-6);
		assertEquals(now.getTotalEnergyConsumption(), d.get("totalEnergyConsumption").asDouble(), 1e-6);
		assertTrue(d.has("healthScore"));
	}

	@Test
	void everyConnectedClientReceivesTheMessage() throws Exception {
		prime(HIGH_BAY, "{\"value\": false}");
		Client a = connect();
		Client b = connect();
		assertEquals(2, pushHandler.clientCount());
		send(HIGH_BAY, "{\"value\": true}");
		assertNotNull(a.next(1000));
		assertNotNull(b.next(1000));
	}

	@Test
	void aClientThatLeavesIsForgotten() throws Exception {
		Client a = connect();
		int with = pushHandler.clientCount();
		a.close();
		for (int i = 0; i < 50 && pushHandler.clientCount() >= with; i++) {
			Thread.sleep(20);
		}
		assertTrue(pushHandler.clientCount() < with);
		send(HIGH_BAY, "{\"value\": false}"); // must not fail without clients
	}
}
