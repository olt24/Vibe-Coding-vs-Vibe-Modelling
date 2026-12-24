package com.SE.Vibe.Coding_Base.live;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;
import java.util.function.Predicate;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.web.socket.BinaryMessage;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketHttpHeaders;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.AbstractWebSocketHandler;

/** The real WebSocket at /ws, with the production timing. */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
// These tests change the twins.
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class LiveWebSocketTest {

	private static final ObjectMapper JSON = new ObjectMapper();

	@LocalServerPort
	private int port;

	@Autowired
	private MessageProcessor processor;

	private final List<Client> clients = new ArrayList<>();

	@AfterEach
	void closeClients() throws IOException {
		for (Client client : clients) {
			if (client.session.isOpen()) {
				client.session.close();
			}
		}
	}

	@Test
	void aClientGetsTheCurrentTwinsAndActivityOnConnect() throws Exception {
		process("HighBay01", "highbaySensHorizontalEncoderCounter", "780");

		Client client = connect();

		JsonNode twins = client.next();
		assertEquals("liveTwins", twins.get("type").asText());
		assertEquals(6, twins.get("data").size());
		JsonNode highBay = twins.get("data").get(5);
		assertEquals("HighBay01", highBay.get("machineName").asText());
		assertEquals(780, highBay.get("attributes").get("horizontal").asInt());
		Instant.parse(highBay.get("timestamp").asText());
		JsonNode activity = client.next();
		assertEquals("activity", activity.get("type").asText());
		assertEquals(6, activity.get("data").size());
		assertTrue(activity.get("data").get(0).get("samples").isArray());
	}

	@Test
	void aProcessedChangeReachesEveryClientWithinASecond() throws Exception {
		List<Client> two = List.of(connect(), connect());
		for (Client client : two) {
			client.next();
			client.next();
		}

		long processedAt = System.nanoTime();
		process("ConveyorBelt01", "isExecuting", "true");

		for (Client client : two) {
			JsonNode update = client.nextMatching(message -> message.get("type").asText().equals("liveTwins"));
			long millis = Duration.ofNanos(System.nanoTime() - processedAt).toMillis();
			assertTrue(millis < 1_000, millis + " ms");
			assertEquals(1, update.get("data").size());
			assertEquals("ConveyorBelt01", update.get("data").get(0).get("machineName").asText());
			assertEquals("RUNNING", update.get("data").get(0).get("state").asText());
		}
	}

	@Test
	void theActivityArrivesAboutEverySecondAndShowsRunning() throws Exception {
		process("ConveyorBelt01", "isExecuting", "true");
		Client client = connect();
		client.next();
		client.next();

		Predicate<JsonNode> isActivity = message -> message.get("type").asText().equals("activity");
		client.nextMatching(isActivity);
		long first = System.nanoTime();
		JsonNode second = client.nextMatching(isActivity);
		long gap = Duration.ofNanos(System.nanoTime() - first).toMillis();

		assertTrue(gap > 700 && gap < 1_500, gap + " ms between two activity messages");
		JsonNode samples = second.get("data").get(2).get("samples");
		assertTrue(samples.get(samples.size() - 1).asBoolean());
	}

	@Test
	void whatAClientSendsHasNoEffect() throws Exception {
		Client client = connect();
		client.next();
		client.next();
		long received = processor.counts().received();

		client.session.sendMessage(new TextMessage("{\"type\":\"liveTwins\",\"data\":[]}"));
		client.session.sendMessage(new BinaryMessage(new byte[] { 1, 2, 3 }));

		process("HighBay01", "isExecuting", "true");
		client.nextMatching(message -> message.get("type").asText().equals("liveTwins"));
		assertTrue(client.session.isOpen());
		assertEquals(received + 1, processor.counts().received());
	}

	@Test
	void aPageFromAnotherOriginMayNotConnect() {
		WebSocketHttpHeaders headers = new WebSocketHttpHeaders();
		headers.setOrigin("http://elsewhere.example");

		ExecutionException refused = assertThrows(ExecutionException.class, () -> new StandardWebSocketClient()
				.doHandshake(new Client(), headers, URI.create("ws://localhost:" + port + "/ws"))
				.get(10, TimeUnit.SECONDS));

		assertTrue(refused.getCause().getMessage().contains("403"), String.valueOf(refused.getCause()));
	}

	private Client connect() throws Exception {
		Client client = new Client();
		client.session = new StandardWebSocketClient()
				.doHandshake(client, new WebSocketHttpHeaders(), URI.create("ws://localhost:" + port + "/ws"))
				.get(10, TimeUnit.SECONDS);
		clients.add(client);
		return client;
	}

	private void process(String machine, String signal, String value) {
		processor.process("PLC/Island 1/Station/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}

	private static final class Client extends AbstractWebSocketHandler {

		private final BlockingQueue<String> messages = new LinkedBlockingQueue<>();
		private WebSocketSession session;

		@Override
		public void afterConnectionEstablished(WebSocketSession established) {
			established.setTextMessageSizeLimit(1 << 20);
		}

		@Override
		protected void handleTextMessage(WebSocketSession source, TextMessage message) {
			messages.add(message.getPayload());
		}

		JsonNode next() {
			try {
				String text = messages.poll(10, TimeUnit.SECONDS);
				assertNotNull(text, "no message arrived");
				return JSON.readTree(text);
			}
			catch (IOException ex) {
				throw new UncheckedIOException(ex);
			}
			catch (InterruptedException ex) {
				throw new AssertionError(ex);
			}
		}

		JsonNode nextMatching(Predicate<JsonNode> wanted) {
			while (true) {
				JsonNode message = next();
				if (wanted.test(message)) {
					return message;
				}
			}
		}
	}
}
