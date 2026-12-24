package com.SE.Vibe.Coding_Base.push;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketHttpHeaders;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/** A real WebSocket client against the running backend. Uses its own database: it changes the machines. */
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT,
		properties = "spring.datasource.url=jdbc:h2:mem:push;DB_CLOSE_DELAY=-1")
class LivePushTests {

	private static final String ISLAND = "PLC/Island 1/";

	@LocalServerPort
	private int port;

	@Autowired
	private MessageProcessor processor;

	@Autowired
	private ObjectMapper mapper;

	private final BlockingQueue<String> received = new LinkedBlockingQueue<>();
	private WebSocketSession session;

	@BeforeEach
	void connect() throws Exception {
		session = open(new WebSocketHttpHeaders());
		// The server registers the session shortly after the client sees the handshake.
		Thread.sleep(300);
		received.clear();
	}

	@AfterEach
	void close() throws Exception {
		session.close();
	}

	private WebSocketSession open(WebSocketHttpHeaders headers) throws Exception {
		return new StandardWebSocketClient().doHandshake(new TextWebSocketHandler() {

			@Override
			protected void handleTextMessage(WebSocketSession ignored, TextMessage message) {
				received.add(message.getPayload());
			}
		}, headers, URI.create("ws://localhost:" + port + "/ws")).get(5, TimeUnit.SECONDS);
	}

	private void send(String machine, String signal, String value) {
		processor.handle(ISLAND + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8));
	}

	private JsonNode next(long millis) throws Exception {
		String message = received.poll(millis, TimeUnit.MILLISECONDS);
		return message == null ? null : mapper.readTree(message);
	}

	@Test
	void pushesAStateChangeWithinASecond() throws Exception {
		send("HighBay/HighBay01", "isExecuting", "true");

		JsonNode message = next(1_000);

		assertNotNull(message);
		assertEquals("machine", message.get("type").asText());
		assertEquals("HighBay01", message.at("/data/machineId").asText());
		assertEquals("RUNNING", message.at("/data/state").asText());
		assertTrue(message.at("/data/actUp").isBoolean(), "the data has the fields of GET /api/machines");
		send("HighBay/HighBay01", "isExecuting", "false");
	}

	@Test
	void losesNoStateOfQuickChanges() throws Exception {
		for (int i = 0; i < 3; i++) {
			send("SortingLine/SortingLine01", "isExecuting", "true");
			send("SortingLine/SortingLine01", "isExecuting", "false");
		}

		List<String> states = new ArrayList<>();
		for (JsonNode message = next(1_000); message != null; message = next(500)) {
			states.add(message.at("/data/state").asText());
		}

		assertEquals(List.of("RUNNING", "STOPPED", "RUNNING", "STOPPED", "RUNNING", "STOPPED"), states);
	}

	@Test
	void collectsOtherChangesAndSendsTheLatestValuesSoon() throws Exception {
		for (int counts = 15; counts <= 1_500; counts += 15) {
			send("VacuumGripper/VacuumGripper01", "vacuumSensVerticalEncoderCounter", Integer.toString(counts));
		}

		List<JsonNode> messages = new ArrayList<>();
		for (JsonNode message = next(1_000); message != null; message = next(500)) {
			messages.add(message);
		}

		assertTrue(!messages.isEmpty() && messages.size() <= 5, () -> messages.size() + " messages for 100 changes");
		assertEquals(100, messages.get(messages.size() - 1).at("/data/height").asInt());
	}

	@Test
	void sendsNothingWhenNothingChanges() throws Exception {
		send("VacuumGripper/VacuumGripper02", "vacuumActValve", "false");

		assertNull(next(600));
	}

	@Test
	void pushesTheStatisticsWhenTheyChange() throws Exception {
		for (int i = 0; i < 100; i++) {
			processor.handle(ISLAND + "ConveyorBelt/ConveyorBelt01/events/emitted/command",
					"{\"value\": \"x\"}".getBytes(StandardCharsets.UTF_8));
		}

		JsonNode message = next(1_000);

		assertNotNull(message);
		assertEquals("stats", message.get("type").asText());
		assertEquals(80.0, message.at("/data/totalCo2Emissions").asDouble());
		assertEquals(-1, message.at("/data/healthScore").asInt());
	}

	@Test
	void refusesPagesOfAnotherOrigin() {
		WebSocketHttpHeaders headers = new WebSocketHttpHeaders();
		headers.setOrigin("http://elsewhere.example");

		assertThrows(ExecutionException.class, () -> open(headers));
	}
}
