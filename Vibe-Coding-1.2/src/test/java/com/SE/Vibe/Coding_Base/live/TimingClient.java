package com.SE.Vibe.Coding_Base.live;

import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.net.URI;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketHttpHeaders;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.client.standard.StandardWebSocketClient;
import org.springframework.web.socket.handler.TextWebSocketHandler;

/** A real WebSocket client that notes when it learns of each numbered change. */
final class TimingClient extends TextWebSocketHandler implements AutoCloseable {

	private static final ObjectMapper JSON = new ObjectMapper();

	private final CountDownLatch firstData = new CountDownLatch(1);
	// Guarded by this.
	private final int[] seen = new int[NumberedLoad.Counter.values().length];
	private final long[][] receivedAt;
	private WebSocketSession session;

	private TimingClient(int lastNumber) {
		receivedAt = new long[NumberedLoad.Counter.values().length][lastNumber + 1];
	}

	/** Connects and waits for the first twins, which every client is sent on connect. */
	static TimingClient connect(int port, NumberedLoad load) throws Exception {
		TimingClient client = new TimingClient(load.lastNumber());
		client.session = new StandardWebSocketClient()
				.doHandshake(client, new WebSocketHttpHeaders(), URI.create("ws://localhost:" + port + "/ws"))
				.get(10, TimeUnit.SECONDS);
		assertTrue(client.firstData.await(10, TimeUnit.SECONDS), "no data on connect");
		return client;
	}

	@Override
	protected void handleTextMessage(WebSocketSession from, TextMessage message) throws IOException {
		long now = System.nanoTime();
		JsonNode document = JSON.readTree(message.getPayload());
		if (!"liveTwins".equals(document.get("type").asText())) {
			return;
		}
		synchronized (this) {
			for (JsonNode twin : document.get("data")) {
				for (NumberedLoad.Counter counter : NumberedLoad.Counter.values()) {
					if (counter.machine.equals(twin.get("machineName").asText())) {
						int number = twin.get("attributes").get(counter.attribute).asInt();
						// This value settles its own change and every earlier one it replaced.
						while (seen[counter.ordinal()] < number) {
							receivedAt[counter.ordinal()][++seen[counter.ordinal()]] = now;
						}
					}
				}
			}
			notifyAll();
		}
		firstData.countDown();
	}

	/** Waits until the client has the last number of every counter, or the time is up. */
	synchronized boolean awaitLatestValues(int lastNumber, Duration limit) throws InterruptedException {
		long deadline = System.nanoTime() + limit.toNanos();
		while (java.util.Arrays.stream(seen).anyMatch(number -> number < lastNumber)) {
			long left = deadline - System.nanoTime();
			if (left <= 0) {
				return false;
			}
			TimeUnit.NANOSECONDS.timedWait(this, left);
		}
		return true;
	}

	/**
	 * The delays in nanoseconds of the changes that arrived in this stretch of time. A change this client
	 * never learnt of counts as endlessly late.
	 */
	synchronized List<Long> delays(NumberedLoad load, long arrivedFrom, long arrivedTo) {
		List<Long> delays = new ArrayList<>();
		for (NumberedLoad.Counter counter : NumberedLoad.Counter.values()) {
			for (int number = 1; number <= load.lastNumber(); number++) {
				long arrived = load.arrival(counter, number);
				if (arrived - arrivedFrom >= 0 && arrivedTo - arrived >= 0) {
					long received = receivedAt[counter.ordinal()][number];
					delays.add(received == 0 ? Long.MAX_VALUE : received - arrived);
				}
			}
		}
		return delays;
	}

	/** One line of figures for the test output. */
	static String summary(List<Long> delays) {
		List<Long> sorted = delays.stream().sorted().toList();
		return String.format(Locale.ROOT, "%d changes, %.2f %% within 1 s, median %.0f ms, 95th percentile %.0f ms,"
				+ " maximum %.0f ms", sorted.size(), 100 * NumberedLoad.shareWithinASecond(sorted),
				sorted.get(sorted.size() / 2) / 1e6, sorted.get((int) Math.ceil(0.95 * sorted.size()) - 1) / 1e6,
				sorted.get(sorted.size() - 1) / 1e6);
	}

	@Override
	public void close() throws IOException {
		session.close();
	}
}
