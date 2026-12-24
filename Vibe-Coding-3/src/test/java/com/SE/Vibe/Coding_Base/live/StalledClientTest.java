package com.SE.Vibe.Coding_Base.live;

import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.Socket;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicLong;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketHttpHeaders;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.AbstractWebSocketHandler;

/**
 * A real connection that stops reading, so that the server's send really blocks in Tomcat once the
 * network buffers are full. Production timing; the test takes as long as filling the buffers does.
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@DirtiesContext
class StalledClientTest {

	private static final String[] CHANGING = {
			"SortingLine01/measurements/internal/isExecuting", "VacuumGripper02/measurements/internal/isExecuting",
			"ConveyorBelt01/measurements/internal/isExecuting", "VacuumGripper01/measurements/internal/isExecuting",
			"MultiProcessing01/measurements/internal/isExecuting", "HighBay01/measurements/internal/isExecuting" };

	@LocalServerPort
	private int port;

	@Autowired
	private MessageProcessor processor;

	@Autowired
	private LiveBroadcaster broadcaster;

	@Test
	void aClientThatStopsReadingIsDisconnectedWithoutDelayingTheOthersOrProcessing() throws Exception {
		AtomicLong lastReceived = new AtomicLong();
		AtomicLong longestGap = new AtomicLong();
		WebSocketSession healthy = new StandardWebSocketClient().doHandshake(new AbstractWebSocketHandler() {

			@Override
			public void afterConnectionEstablished(WebSocketSession session) {
				session.setTextMessageSizeLimit(1 << 20);
			}

			@Override
			protected void handleTextMessage(WebSocketSession session, TextMessage message) {
				if (message.getPayload().startsWith("{\"type\":\"liveTwins\"")) {
					long now = System.nanoTime();
					long previous = lastReceived.getAndSet(now);
					if (previous != 0) {
						longestGap.accumulateAndGet(now - previous, Math::max);
					}
				}
			}
		}, new WebSocketHttpHeaders(), URI.create("ws://localhost:" + port + "/ws")).get(10, TimeUnit.SECONDS);

		try (Socket stalled = StalledSocket.open(port)) {
			await(() -> broadcaster.clientCount() == 2, Duration.ofSeconds(5), "both clients");

			long slowestProcessing = 0;
			long deadline = System.nanoTime() + Duration.ofSeconds(120).toNanos();
			boolean on = false;
			// Every machine changes all the time, so every push carries all six twins.
			while (broadcaster.clientCount() == 2 && System.nanoTime() < deadline) {
				on = !on;
				for (String signal : CHANGING) {
					long before = System.nanoTime();
					processor.process("PLC/Island 1/Station/" + signal,
							("{\"value\": " + on + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
					slowestProcessing = Math.max(slowestProcessing, System.nanoTime() - before);
				}
				Thread.sleep(35);
			}

			assertTrue(broadcaster.clientCount() == 1, "the stalled client is still connected");
			assertTrue(healthy.isOpen(), "the healthy client was disconnected");
			// Updates go out every 200 ms; a delay caused by the stalled client would be seconds long.
			long gapMillis = Duration.ofNanos(longestGap.get()).toMillis();
			assertTrue(gapMillis < 1_000, "the healthy client waited " + gapMillis + " ms");
			long processingMillis = Duration.ofNanos(slowestProcessing).toMillis();
			assertTrue(processingMillis < 500, "processing one message took " + processingMillis + " ms");
			System.out.println("stalled client dropped; longest gap of the healthy client " + gapMillis
					+ " ms, slowest processing " + processingMillis + " ms");

			// And the healthy client goes on receiving afterwards.
			long seen = lastReceived.get();
			processor.process("PLC/Island 1/Station/" + CHANGING[0],
					("{\"value\": " + !on + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
			await(() -> lastReceived.get() != seen, Duration.ofSeconds(2), "a later update");
		}
		finally {
			healthy.close();
		}
	}

	private static void await(java.util.function.BooleanSupplier condition, Duration patience, String what)
			throws InterruptedException {
		long deadline = System.nanoTime() + patience.toNanos();
		while (!condition.getAsBoolean()) {
			assertTrue(System.nanoTime() < deadline, "timed out waiting for " + what);
			Thread.sleep(20);
		}
	}
}
