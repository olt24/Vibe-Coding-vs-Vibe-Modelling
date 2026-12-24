package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.URI;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;

import javax.websocket.ContainerProvider;
import javax.websocket.WebSocketContainer;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.test.web.client.TestRestTemplate;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketHttpHeaders;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/** What a WebSocket client sees of a run. */
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT,
		properties = "spring.datasource.url=jdbc:h2:mem:runpush;DB_CLOSE_DELAY=-1")
class SimulationPushTests {

	@LocalServerPort
	private int port;

	@Autowired
	private SimulationService service;

	@Autowired
	private SimulationRequestReader reader;

	@Autowired
	private ObjectMapper mapper;

	@Autowired
	private TestRestTemplate rest;

	private final BlockingQueue<String> received = new LinkedBlockingQueue<>();

	private WebSocketSession connect() throws Exception {
		WebSocketContainer container = ContainerProvider.getWebSocketContainer();
		// Log windows are larger than the default buffer of this client; browsers have no such limit.
		container.setDefaultMaxTextMessageBufferSize(1 << 20);
		WebSocketSession session = new StandardWebSocketClient(container).doHandshake(new TextWebSocketHandler() {

			@Override
			protected void handleTextMessage(WebSocketSession ignored, TextMessage message) {
				received.add(message.getPayload());
			}
		}, new WebSocketHttpHeaders(), URI.create("ws://localhost:" + port + "/ws")).get(5, TimeUnit.SECONDS);
		// The server registers the session shortly after the client sees the handshake.
		Thread.sleep(300);
		return session;
	}

	@Test
	void pushesProgressAndLogWindows() throws Exception {
		WebSocketSession session = connect();
		Simulation run = service.start(reader.read("{\"simulationName\": \"push\", \"machineKeys\": "
				+ "\"sortingLine,highBay\", \"simulationSpeed\": 20, \"redPackagesCount\": 2, "
				+ "\"bluePackagesCount\": 3, \"verboseLog\": true}"));

		List<JsonNode> messages = new ArrayList<>();
		JsonNode message;
		do {
			String text = received.poll(5, TimeUnit.SECONDS);
			assertNotNull(text, "the run should keep sending until it has ended");
			message = mapper.readTree(text);
			messages.add(message);
		} while (!(message.get("type").asText().equals("simulation")
				&& !message.at("/data/state").asText().equals("RUNNING")));
		assertNull(received.poll(600, TimeUnit.MILLISECONDS), "nothing follows the end");
		session.close();

		assertEquals("simulation", messages.get(0).get("type").asText());
		assertEquals("RUNNING", messages.get(0).at("/data/state").asText());
		assertEquals("FINISHED", message.at("/data/state").asText());
		List<JsonNode> progress = new ArrayList<>();
		Map<String, List<JsonNode>> windows = new LinkedHashMap<>();
		for (JsonNode each : messages) {
			if (each.get("type").asText().equals("simulation")) {
				progress.add(each.get("data"));
			} else {
				assertEquals("simulationLog", each.get("type").asText());
				assertEquals(run.simulationId(), each.at("/data/simulationId").asLong());
				windows.computeIfAbsent(each.at("/data/slotKey").asText(), key -> new ArrayList<>())
						.add(each.at("/data/actionLog"));
			}
		}
		// About 3 s of real time at four messages a second.
		assertTrue(progress.size() >= 8, () -> progress.size() + " progress messages");
		assertTrue(progress.stream().allMatch(data -> data.at("/machines/0/actionLog").isMissingNode()));
		assertEquals(40, progress.get(progress.size() - 1).at("/machines/0/result/consumption").asInt());

		JsonNode stored = rest.getForObject("/api/simulations/" + run.simulationId(), JsonNode.class);
		for (int slot = 0; slot < 2; slot++) {
			List<JsonNode> sent = windows.get(stored.at("/machines/" + slot + "/slotKey").asText());
			assertTrue(sent.size() >= 2, "windows while the slot runs and at its end");
			assertEquals(stored.at("/machines/" + slot + "/actionLog"), sent.get(sent.size() - 1));
		}
		assertTrue(windows.get("sortingLine").size() <= 3, "about one window a second");
	}
}
