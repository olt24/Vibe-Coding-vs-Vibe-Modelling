package com.SE.Vibe.Coding_Base.live;

import static com.SE.Vibe.Coding_Base.ingestion.FakeBroker.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import com.SE.Vibe.Coding_Base.twin.TwinRegistry;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.SerializationFeature;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.socket.CloseStatus;

/** Timing and independence of clients, with fake sessions and shorter intervals than in production. */
class LiveBroadcasterTest {

	private static final ObjectMapper JSON = new ObjectMapper()
			.registerModule(new JavaTimeModule())
			.disable(SerializationFeature.WRITE_DATES_AS_TIMESTAMPS);

	private static final Duration PUSH = Duration.ofMillis(50);
	private static final Duration SAMPLE = Duration.ofMillis(100);
	private static final Duration SEND_LIMIT = Duration.ofMillis(800);

	private final TwinRegistry registry = new TwinRegistry();
	private final MessageProcessor processor = new MessageProcessor(registry);
	private final LiveBroadcaster broadcaster = new LiveBroadcaster(registry, processor, JSON,
			new LiveBroadcaster.Settings(PUSH, SAMPLE, SEND_LIMIT, 1 << 20));
	private final List<FakeClient> clients = new ArrayList<>();

	@AfterEach
	void stop() {
		clients.forEach(FakeClient::resume);
		broadcaster.stop();
	}

	@Test
	void theStandardSettingsAreThoseOfThePlan() {
		assertEquals(Duration.ofMillis(500), LiveBroadcaster.Settings.STANDARD.trackingInterval());
		assertEquals(new LiveBroadcaster.Settings(Duration.ofMillis(200), Duration.ofSeconds(1),
				Duration.ofSeconds(5), 1_048_576), LiveBroadcaster.Settings.STANDARD);
	}

	@Test
	void aNewClientFirstGetsAllSixTwinsAndTheActivity() {
		broadcaster.start();
		FakeClient client = connect();

		await("two messages", () -> client.received.size() >= 2);

		JsonNode twins = message(client, 0);
		assertEquals("liveTwins", twins.get("type").asText());
		assertEquals(List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
				"MultiProcessing01", "HighBay01"), names(twins));
		assertEquals("activity", message(client, 1).get("type").asText());
		assertEquals(names(twins), names(message(client, 1)));
	}

	@Test
	void onlyChangedTwinsAreSentAndNothingWithoutAChange() throws InterruptedException {
		broadcaster.start();
		FakeClient client = connect();
		await("the first messages", () -> client.received.size() >= 2);
		Thread.sleep(300);
		assertEquals(1, twinMessages(client).size(), "no change, so no further twins");

		process("HighBay01", "isExecuting", "true");
		await("the change", () -> twinMessages(client).size() == 2);
		assertEquals(List.of("HighBay01"), names(twinMessages(client).get(1)));
		assertEquals("RUNNING", twinMessages(client).get(1).get("data").get(0).get("state").asText());

		// The same value again changes only the timestamp.
		process("HighBay01", "isExecuting", "true");
		Thread.sleep(300);
		assertEquals(2, twinMessages(client).size());
	}

	@Test
	void activityIsSampledWithoutClientsAndSentToThemEverySampleInterval() throws InterruptedException {
		broadcaster.start();
		process("ConveyorBelt01", "isExecuting", "true");
		Thread.sleep(SAMPLE.toMillis() * 6);

		FakeClient client = connect();
		await("some activity", () -> activityMessages(client).size() >= 3);

		List<JsonNode> activity = activityMessages(client);
		JsonNode first = activity.get(0).get("data").get(2);
		assertEquals("ConveyorBelt01", first.get("machineName").asText());
		assertTrue(first.get("samples").size() >= 5, "samples taken before the client came: " + first);
		assertTrue(first.get("samples").get(first.get("samples").size() - 1).asBoolean());
		JsonNode later = activity.get(2).get("data").get(2).get("samples");
		assertTrue(later.size() > first.get("samples").size(), "the history grows");
	}

	@Test
	void aStalledClientDelaysNeitherTheOthersNorProcessingAndIsDisconnected() {
		broadcaster.start();
		FakeClient stalled = new FakeClient();
		stalled.stall();
		clients.add(stalled);
		// Taken before the send can start: noticing the send comes after its start.
		long stalledSince = System.nanoTime();
		broadcaster.connect(stalled.session);
		await("the stalled send", stalled::isSending);
		FakeClient healthy = connect();
		await("the healthy client's first messages", () -> healthy.received.size() >= 2);

		// While the other client is stuck, every change still reaches the healthy one quickly.
		for (int i = 1; i <= 5; i++) {
			int before = twinMessages(healthy).size();
			long sent = System.nanoTime();
			String value = String.valueOf(i);
			assertTimeoutPreemptively(Duration.ofMillis(200),
					() -> process("HighBay01", "highbaySensHorizontalEncoderCounter", value));
			await("change " + i, () -> twinMessages(healthy).size() > before);
			assertTrue(System.nanoTime() - sent < Duration.ofMillis(500).toNanos(), "change " + i + " was late");
		}

		await("the disconnection", () -> stalled.closed.contains(CloseStatus.SESSION_NOT_RELIABLE));
		assertTrue(System.nanoTime() - stalledSince >= SEND_LIMIT.toNanos(), "disconnected too early");
		assertEquals(1, broadcaster.clientCount());
		assertTrue(healthy.closed.isEmpty());
		assertEquals(1, stalled.concurrentSends.get());
	}

	@Test
	void aClientWithABrokenConnectionIsDropped() {
		broadcaster.start();
		FakeClient broken = new FakeClient();
		broken.breakConnection();

		broadcaster.connect(broken.session);

		await("it is dropped", () -> broadcaster.clientCount() == 0 && !broken.closed.isEmpty());
	}

	@Test
	void aDisconnectedClientGetsNothingMore() throws InterruptedException {
		broadcaster.start();
		FakeClient client = connect();
		await("the first messages", () -> client.received.size() >= 2);

		broadcaster.disconnect(client.session.getId());
		int received = client.received.size();
		process("HighBay01", "isExecuting", "true");
		Thread.sleep(300);

		assertTrue(client.received.size() <= received + 1, "at most one message that was under way");
		assertEquals(0, broadcaster.clientCount());
	}

	@Test
	void stoppingClosesTheClientsAndEndsPromptlyEvenWithAStalledOne() {
		broadcaster.start();
		FakeClient client = connect();
		FakeClient stalled = connect();
		stalled.stall();
		await("both", () -> client.received.size() >= 2 && stalled.isSending());

		assertTimeoutPreemptively(Duration.ofSeconds(5), () -> broadcaster.stop());

		assertTrue(client.closed.contains(CloseStatus.GOING_AWAY));
		assertFalse(broadcaster.isRunning());
		FakeClient late = connect();
		assertEquals(0, broadcaster.clientCount());
		assertEquals(List.of(), late.received);
	}

	private FakeClient connect() {
		FakeClient client = new FakeClient();
		clients.add(client);
		broadcaster.connect(client.session);
		return client;
	}

	private void process(String machine, String signal, String value) {
		processor.process("PLC/Island 1/Station/" + machine + "/measurements/internal/" + signal,
				("{\"value\": " + value + "}").getBytes(StandardCharsets.UTF_8), Instant.now());
	}

	private static JsonNode message(FakeClient client, int index) {
		return parse(client.received.get(index));
	}

	private static List<JsonNode> twinMessages(FakeClient client) {
		return messages(client, "liveTwins");
	}

	private static List<JsonNode> activityMessages(FakeClient client) {
		return messages(client, "activity");
	}

	private static List<JsonNode> messages(FakeClient client, String type) {
		return client.received.stream().map(LiveBroadcasterTest::parse)
				.filter(message -> message.get("type").asText().equals(type)).toList();
	}

	private static List<String> names(JsonNode message) {
		List<String> names = new ArrayList<>();
		message.get("data").forEach(entry -> names.add(entry.get("machineName").asText()));
		return names;
	}

	private static JsonNode parse(String text) {
		try {
			return JSON.readTree(text);
		}
		catch (IOException ex) {
			throw new UncheckedIOException(ex);
		}
	}
}
