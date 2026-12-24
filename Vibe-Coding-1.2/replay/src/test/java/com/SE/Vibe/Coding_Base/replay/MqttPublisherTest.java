package com.SE.Vibe.Coding_Base.replay;

import static com.SE.Vibe.Coding_Base.replay.RecordingBroker.await;
import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.time.Duration;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicLong;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;

/** The real Paho client against the recording broker. */
@Timeout(90)
class MqttPublisherTest {

	private static final Duration SOON = Duration.ofSeconds(30);
	private static Recording m1;

	private final ExecutorService executor = Executors.newSingleThreadExecutor();
	private RecordingBroker broker;

	@BeforeAll
	static void readM1() throws IOException {
		m1 = Recording.read(Path.of(System.getProperty("ftdt.recording")));
	}

	@AfterEach
	void cleanUp() {
		executor.shutdownNow();
		if (broker != null) {
			broker.close();
		}
	}

	@Test
	void publishesOnePassOfM1AsRecordedWithQos1AndWithoutRetain() throws Exception {
		broker = new RecordingBroker();

		replayAtFullSpeed(m1, 1).get(60, TimeUnit.SECONDS);

		List<RecordingBroker.Publication> publications = broker.publications();
		assertEquals(31_911, publications.size());
		for (int i = 0; i < publications.size(); i++) {
			RecordingBroker.Publication publication = publications.get(i);
			Recording.Message recorded = m1.messages().get(i);
			assertEquals(recorded.topic(), publication.topic());
			assertArrayEquals(recorded.payload(), publication.payload());
			assertEquals(1, publication.qos());
			assertFalse(publication.retain());
			assertFalse(publication.duplicate());
		}
		assertEquals(1, broker.connects(), "all through one connection");
		await("disconnected", SOON, () -> broker.disconnects() == 1);
		assertFalse(broker.cleanSessionRequested());
	}

	@Test
	void waitsAtOneThousandUnacknowledgedMessagesAndDropsNone() throws Exception {
		broker = new RecordingBroker();
		broker.holdAcknowledgements();
		Recording numbered = numbered(2_500);

		CompletableFuture<Void> replay = replayAtFullSpeed(numbered, 1);
		await("the limit is reached", SOON, () -> broker.unacknowledgedCount() >= 1000);
		Thread.sleep(500);
		assertEquals(1000, broker.publicationCount(), "nothing beyond the limit is sent");

		broker.acknowledge(10);
		await("ten more arrive", SOON, () -> broker.publicationCount() >= 1010);
		Thread.sleep(300);
		assertEquals(1010, broker.publicationCount());
		assertFalse(replay.isDone());

		broker.acknowledgeEverythingFromNowOn();
		replay.get(60, TimeUnit.SECONDS);
		assertEquals(payloads(numbered), receivedPayloads());
	}

	@Test
	void doesNotFinishUntilEveryMessageIsAcknowledged() throws Exception {
		broker = new RecordingBroker();
		broker.holdAcknowledgements();

		CompletableFuture<Void> replay = replayAtFullSpeed(numbered(5), 1);
		await("all five arrived", SOON, () -> broker.publicationCount() == 5);
		broker.acknowledge(4);
		Thread.sleep(500);
		assertFalse(replay.isDone());

		broker.acknowledge(1);
		replay.get(10, TimeUnit.SECONDS);
	}

	@Test
	void waitsForABrokerThatAppearsLater() throws Exception {
		broker = new RecordingBroker(RecordingBroker.freePort());

		CompletableFuture<Void> replay = replayAtFullSpeed(numbered(100), 1);
		Thread.sleep(2_500);
		assertFalse(replay.isDone());
		broker.start();

		replay.get(30, TimeUnit.SECONDS);
		assertEquals(payloads(numbered(100)), receivedPayloads());
	}

	@Test
	void aConnectionCutDuringPublishingLosesNothing() throws Exception {
		broker = new RecordingBroker();
		broker.cutAfter(700);
		Recording numbered = numbered(3_000);
		AtomicLong reportedOutage = new AtomicLong();

		replayAtFullSpeed(numbered, 1, reportedOutage).get(60, TimeUnit.SECONDS);

		assertEquals(2, broker.connects());
		// At least once, and the first arrivals are still in recorded order.
		assertEquals(payloads(numbered), new ArrayList<>(new LinkedHashSet<>(receivedPayloads())));
	}

	@Test
	void aBrokerOutageWithTheLimitReachedKeepsEveryMessageAndTheOrder() throws Exception {
		broker = new RecordingBroker();
		broker.holdAcknowledgements();
		Recording numbered = numbered(2_500);
		CompletableFuture<Void> replay = replayAtFullSpeed(numbered, 1);
		await("the limit is reached", SOON, () -> broker.unacknowledgedCount() >= 1000);

		broker.close();
		Thread.sleep(2_000);
		broker.acknowledgeEverythingFromNowOn();
		broker.start();
		replay.get(60, TimeUnit.SECONDS);

		List<String> received = receivedPayloads();
		assertEquals(payloads(numbered), new ArrayList<>(new LinkedHashSet<>(received)));
		// The first thousand were never acknowledged, so exactly those are sent a second time.
		assertEquals(3_500, received.size());
		// Every second copy carries the MQTT duplicate flag. The flag on its own proves nothing: Paho 1.2.5
		// also sets it on some of the first messages it sends for the first time after reconnecting.
		Set<String> seen = new HashSet<>();
		List<RecordingBroker.Publication> publications = broker.publications();
		for (int i = 0; i < publications.size(); i++) {
			if (!seen.add(received.get(i))) {
				assertTrue(publications.get(i).duplicate(), "a resent message carries the duplicate flag");
			}
		}
	}

	@Test
	void reportsTheTimeLostToAnOutage() throws Exception {
		broker = new RecordingBroker();
		try (MqttPublisher publisher = new MqttPublisher(broker.url())) {
			publisher.connect();
			assertEquals(0, publisher.send("t", new byte[] { 1 }));
			publisher.awaitDelivery();

			broker.close();
			Thread.sleep(500);
			CompletableFuture<Long> send = CompletableFuture.supplyAsync(() -> {
				try {
					return publisher.send("t", new byte[] { 2 });
				}
				catch (Exception e) {
					throw new IllegalStateException(e);
				}
			}, executor);
			Thread.sleep(2_000);
			assertFalse(send.isDone(), "send waits while the broker is away");
			broker.start();

			long outage = send.get(30, TimeUnit.SECONDS);
			assertTrue(outage >= Duration.ofSeconds(2).toNanos(), "reported " + outage / 1_000_000 + " ms");
			publisher.awaitDelivery();
			assertEquals(0, publisher.send("t", new byte[] { 3 }), "back to normal");
			publisher.awaitDelivery();
		}
	}

	private CompletableFuture<Void> replayAtFullSpeed(Recording recording, long repetitions) {
		return replayAtFullSpeed(recording, repetitions, new AtomicLong());
	}

	/** Runs a replay whose clock never waits, so only the broker limits its speed. */
	private CompletableFuture<Void> replayAtFullSpeed(Recording recording, long repetitions, AtomicLong outage) {
		ReplayClock noWaiting = new ReplayClock() {

			@Override
			public long nanoTime() {
				return 0;
			}

			@Override
			public void sleepUntil(long time) {
			}
		};
		return CompletableFuture.runAsync(() -> {
			try (MqttPublisher publisher = new MqttPublisher(broker.url())) {
				publisher.connect();
				new Replayer(recording, publisher, noWaiting).run(repetitions);
			}
			catch (Exception e) {
				throw new IllegalStateException(e);
			}
		}, executor);
	}

	private static Recording numbered(int count) {
		List<Recording.Message> messages = new ArrayList<>();
		for (int i = 0; i < count; i++) {
			messages.add(new Recording.Message("PLC/test", Integer.toString(i).getBytes(StandardCharsets.UTF_8), i));
		}
		return new Recording(messages, 1);
	}

	private static List<String> payloads(Recording recording) {
		return recording.messages().stream().map(m -> new String(m.payload(), StandardCharsets.UTF_8)).toList();
	}

	private List<String> receivedPayloads() {
		return broker.publications().stream().map(p -> new String(p.payload(), StandardCharsets.UTF_8)).toList();
	}
}
