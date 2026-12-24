package com.SE.Vibe.Coding_Base.live;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.net.Socket;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.EnumMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.locks.LockSupport;
import java.util.function.BooleanSupplier;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineType;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.AfterEach;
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
 * SRS PER-2 as far as the backend goes: at 500 messages a second, how long a twin change takes from the
 * message's arrival to its receipt by each of 5 WebSocket clients. Production timing, real
 * connections, snapshot storage running.
 *
 * <p>Clients get the latest values, so a change that is replaced before the next push is never sent
 * (PLAN.md I-6). A change has therefore reached a client with the first update that holds its machine's
 * twin from that message or a later one. The twin's timestamp is the message's arrival time, which
 * the test makes unique, so it says which message an update is from.
 */
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
class PushLatencyTest {

	private static final int CLIENTS = 5;
	private static final int RATE = 500;
	private static final Duration LOAD = Duration.ofSeconds(20);
	private static final long LIMIT_NANOS = Duration.ofSeconds(1).toNanos();
	private static final double REQUIRED_SHARE = 0.95;
	/** The share of the rate that must have been reached for the run to count. */
	private static final double REQUIRED_RATE = 0.98;

	private static final ObjectMapper JSON = new ObjectMapper();

	@LocalServerPort
	private int port;

	@Autowired
	private MessageProcessor processor;

	@Autowired
	private LiveBroadcaster broadcaster;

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
	void everyOfFiveClientsGetsAtLeast95PercentOfTheChangesWithinASecond() throws Exception {
		connectClients();

		Feed feed = new Feed();
		feed.run(() -> feed.elapsed().compareTo(LOAD) >= 0);

		feed.assertRateAndCounts();
		assertEveryClientInTime(feed, "5 clients");
	}

	/** One further client stops reading: the others and the processing must not notice. */
	@Test
	void aStalledSixthClientDelaysNeitherTheFiveOthersNorProcessing() throws Exception {
		connectClients();
		try (Socket stalled = StalledSocket.open(port)) {
			await(() -> broadcaster.clientCount() == CLIENTS + 1, "the stalled client");

			Feed feed = new Feed();
			// Until the server has given up on the stalled client, and at least as long as the other run.
			feed.run(() -> feed.elapsed().compareTo(LOAD) >= 0 && broadcaster.clientCount() == CLIENTS
					|| feed.elapsed().compareTo(Duration.ofSeconds(120)) >= 0);

			assertEquals(CLIENTS, broadcaster.clientCount(), "the stalled client was not disconnected");
			feed.assertRateAndCounts();
			assertTrue(feed.slowestMillis() < 500, "processing one message took " + feed.slowestMillis() + " ms");
			assertEveryClientInTime(feed, "5 clients and a stalled one");
		}
	}

	private void connectClients() throws Exception {
		for (int i = 0; i < CLIENTS; i++) {
			clients.add(new Client());
		}
		await(() -> broadcaster.clientCount() == CLIENTS, "the clients");
	}

	private void assertEveryClientInTime(Feed feed, String run) throws Exception {
		// Whatever has not arrived by now is late anyway.
		Thread.sleep(2_000);
		System.out.println(String.format(Locale.ROOT, "%s: %d changing messages in %.1f s (%.1f per second), "
				+ "slowest processing %d ms", run, feed.count(), feed.seconds(), feed.rate(), feed.slowestMillis()));
		List<String> failures = new ArrayList<>();
		for (int number = 0; number < clients.size(); number++) {
			Client client = clients.get(number);
			assertTrue(client.session.isOpen(), "client " + (number + 1) + " was disconnected");
			long[] latencies = client.latencies(feed);
			long inTime = Arrays.stream(latencies).filter(nanos -> nanos <= LIMIT_NANOS).count();
			double share = inTime / (double) latencies.length;
			Arrays.sort(latencies);
			String result = String.format(Locale.ROOT,
					"client %d: median %s, 95th percentile %s, maximum %s, within 1 s %.2f %%", number + 1,
					millis(latencies[latencies.length / 2]), millis(latencies[(int) (latencies.length * 0.95)]),
					millis(latencies[latencies.length - 1]), share * 100);
			System.out.println(run + ": " + result);
			if (share < REQUIRED_SHARE) {
				failures.add(result);
			}
		}
		assertEquals(List.of(), failures);
	}

	private static String millis(long nanos) {
		return nanos == Long.MAX_VALUE ? "never" : Duration.ofNanos(nanos).toMillis() + " ms";
	}

	private static void await(BooleanSupplier condition, String what) throws InterruptedException {
		long deadline = System.nanoTime() + Duration.ofSeconds(10).toNanos();
		while (!condition.getAsBoolean()) {
			assertTrue(System.nanoTime() < deadline, "timed out waiting for " + what);
			Thread.sleep(20);
		}
	}

	/**
	 * One message that changed a twin.
	 *
	 * @param value what the twin holds afterwards: a number, or whether the machine is running
	 */
	private record Change(Instant arrivalTime, long sentNanos, Object value) {
	}

	/**
	 * Feeds the processor at the rate, one machine after the other. Every message changes its machine:
	 * the grippers' height and the high bay's position count up, the others start and stop in turn.
	 */
	private final class Feed {

		private final Map<Machine, List<Change>> changes = new EnumMap<>(Machine.class);
		/** Every machine's changes by the arrival time of their message. */
		private final Map<Machine, Map<Instant, Change>> byTime = new EnumMap<>(Machine.class);
		private final MessageCountsBefore before = new MessageCountsBefore(processor.counts().received(),
				processor.counts().applied());
		private long start;
		private long end;
		private long slowestNanos;
		private int sent;

		void run(BooleanSupplier done) {
			for (Machine machine : Machine.values()) {
				changes.put(machine, new ArrayList<>());
				byTime.put(machine, new java.util.HashMap<>());
			}
			start = System.nanoTime();
			while (!done.getAsBoolean()) {
				long due = start + sent * (Duration.ofSeconds(1).toNanos() / RATE);
				long wait;
				while ((wait = due - System.nanoTime()) > 0) {
					LockSupport.parkNanos(wait);
				}
				send(Machine.values()[sent % Machine.values().length]);
				sent++;
			}
			end = System.nanoTime();
		}

		private void send(Machine machine) {
			List<Change> history = changes.get(machine);
			int number = history.size() + 1;
			String signal;
			String payload;
			Object value;
			if (machine.type() == MachineType.VACUUM_GRIPPER) {
				signal = "vacuumSensVerticalEncoderCounter";
				// The height is the count times 5 / 75, so this makes it the number itself.
				payload = "{\"value\": " + 15 * number + "}";
				value = (long) number;
			}
			else if (machine.type() == MachineType.HIGH_BAY) {
				signal = "highbaySensHorizontalEncoderCounter";
				payload = "{\"value\": " + number + "}";
				value = (long) number;
			}
			else {
				signal = "isExecuting";
				value = number % 2 == 1;
				payload = "{\"value\": " + value + "}";
			}
			Instant arrival = Instant.now();
			if (!history.isEmpty() && !arrival.isAfter(history.get(history.size() - 1).arrivalTime())) {
				arrival = history.get(history.size() - 1).arrivalTime().plusNanos(1_000);
			}
			String topic = "PLC/Island 1/Station/" + machine.machineName() + "/measurements/internal/" + signal;
			byte[] bytes = payload.getBytes(StandardCharsets.UTF_8);
			long sentNanos = System.nanoTime();
			processor.process(topic, bytes, arrival);
			slowestNanos = Math.max(slowestNanos, System.nanoTime() - sentNanos);
			Change change = new Change(arrival, sentNanos, value);
			history.add(change);
			byTime.get(machine).put(arrival, change);
		}

		Duration elapsed() {
			return Duration.ofNanos(System.nanoTime() - start);
		}

		int count() {
			return sent;
		}

		double seconds() {
			return (end - start) / 1e9;
		}

		double rate() {
			return sent / seconds();
		}

		long slowestMillis() {
			return Duration.ofNanos(slowestNanos).toMillis();
		}

		/** The test only means something if the load was really produced and applied. */
		void assertRateAndCounts() {
			assertTrue(rate() >= RATE * REQUIRED_RATE, "only " + rate() + " messages per second were fed");
			assertEquals(sent, processor.counts().received() - before.received());
			assertEquals(sent, processor.counts().applied() - before.applied());
		}
	}

	private record MessageCountsBefore(long received, long applied) {
	}

	private record Received(long nanos, String payload) {
	}

	/** A real client. It only notes what arrives and when; reading it comes after the load. */
	private final class Client extends AbstractWebSocketHandler {

		private final List<Received> received = new CopyOnWriteArrayList<>();
		private final WebSocketSession session;

		Client() throws Exception {
			session = new StandardWebSocketClient()
					.doHandshake(this, new WebSocketHttpHeaders(), URI.create("ws://localhost:" + port + "/ws"))
					.get(10, TimeUnit.SECONDS);
		}

		@Override
		public void afterConnectionEstablished(WebSocketSession connected) {
			connected.setTextMessageSizeLimit(1 << 20);
		}

		@Override
		protected void handleTextMessage(WebSocketSession from, TextMessage message) {
			received.add(new Received(System.nanoTime(), message.getPayload()));
		}

		/**
		 * For every change of the feed, the time until it reached this client; {@code Long.MAX_VALUE} if
		 * it never did. Also checks that every twin received holds the values of its timestamp.
		 */
		long[] latencies(Feed feed) {
			long[] latencies = new long[feed.count()];
			Arrays.fill(latencies, Long.MAX_VALUE);
			Map<Machine, Integer> next = new EnumMap<>(Machine.class);
			// Where each machine's latencies begin in the array.
			Map<Machine, Integer> offset = new EnumMap<>(Machine.class);
			int total = 0;
			for (Machine machine : Machine.values()) {
				offset.put(machine, total);
				total += feed.changes.get(machine).size();
				next.put(machine, 0);
			}
			for (Received message : received) {
				JsonNode root = parse(message.payload());
				if (!root.get("type").asText().equals("liveTwins")) {
					continue;
				}
				for (JsonNode twin : root.get("data")) {
					if (twin.get("timestamp").isNull()) {
						continue;
					}
					Machine machine = Machine.byName(twin.get("machineName").asText()).orElseThrow();
					Instant timestamp = Instant.parse(twin.get("timestamp").asText());
					assertValues(machine, twin, feed.byTime.get(machine).get(timestamp));
					List<Change> history = feed.changes.get(machine);
					int index = next.get(machine);
					while (index < history.size() && !history.get(index).arrivalTime().isAfter(timestamp)) {
						latencies[offset.get(machine) + index] = message.nanos() - history.get(index).sentNanos();
						index++;
					}
					next.put(machine, index);
				}
			}
			return latencies;
		}

		private void assertValues(Machine machine, JsonNode twin, Change change) {
			assertTrue(change != null, "a twin with a timestamp of no message: " + twin);
			if (change.value() instanceof Boolean running) {
				assertEquals(running ? "RUNNING" : "IDLE", twin.get("state").asText(), twin.toString());
			}
			else {
				String attribute = machine.type() == MachineType.HIGH_BAY ? "horizontal" : "height";
				assertEquals((long) (Long) change.value(), twin.get("attributes").get(attribute).asLong(),
						twin.toString());
			}
		}

		private JsonNode parse(String payload) {
			try {
				return JSON.readTree(payload);
			}
			catch (IOException ex) {
				throw new UncheckedIOException(ex);
			}
		}
	}
}
