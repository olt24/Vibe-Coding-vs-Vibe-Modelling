package com.SE.Vibe.Coding_Base.replay;

import static com.SE.Vibe.Coding_Base.ingestion.FakeBroker.await;
import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.time.Duration;
import java.util.List;
import java.util.concurrent.atomic.AtomicReference;
import java.util.stream.IntStream;

import com.SE.Vibe.Coding_Base.ingestion.FakeBroker;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

/** The replayer over a real network connection to the stand-in broker. */
class PahoLinkTest {

	private static final Duration RETRY = Duration.ofMillis(200);

	private final AtomicReference<Throwable> failure = new AtomicReference<>();
	private FakeBroker broker;
	private Thread replay;

	@AfterEach
	void tearDown() throws InterruptedException {
		if (replay != null) {
			replay.interrupt();
			replay.join(5_000);
		}
		if (broker != null) {
			broker.close();
		}
	}

	@Test
	void aFullPassOfM1ArrivesCompleteInOrderWithQos1OnOneConnection() throws Exception {
		Recording m1 = Recording.read(Path.of("material", "simple_process.csv"));
		broker = new FakeBroker();

		start(m1, broker.url(), new WithoutPauses());
		finish();

		List<FakeBroker.Published> published = broker.published();
		assertEquals(31_911, published.size());
		for (int i = 0; i < published.size(); i++) {
			Recording.Message expected = m1.messages().get(i);
			FakeBroker.Published actual = published.get(i);
			assertEquals(expected.topic(), actual.topic(), "topic of message " + i);
			assertArrayEquals(expected.payload(), actual.payload(), "payload of message " + i);
			assertEquals(1, actual.qos());
			assertFalse(actual.retained());
		}
		FakeBroker.Connect connect = broker.awaitConnect();
		assertEquals(4, connect.protocolLevel());
		assertTrue(connect.cleanSession());
		assertFalse(connect.willFlag());
		assertTrue(connect.clientId().startsWith("ftdt-replay-") && connect.clientId().length() <= 23,
				connect.clientId());
		assertTrue(broker.noConnectWithin(Duration.ZERO), "a second connection was used");
	}

	@Test
	void sendsNoMoreThan1000UnacknowledgedAndGoesOnWhenTheBrokerCatchesUp() throws Exception {
		broker = new FakeBroker();
		broker.holdPubacks();

		start(numbered(2_500, 0), broker.url(), Ticker.SYSTEM);
		await("1000 publishes", () -> broker.published().size() >= 1_000);
		Thread.sleep(1_000);
		assertEquals(1_000, broker.published().size());

		broker.releasePubacks();
		finish();

		assertEquals(numbers(2_500), topics());
	}

	@Test
	void waitsForABrokerThatStartsLater() throws Exception {
		int port = FakeBroker.freePort();
		start(numbered(5, 0), "tcp://127.0.0.1:" + port, Ticker.SYSTEM);
		Thread.sleep(RETRY.toMillis() * 5);
		assertTrue(replay.isAlive());

		broker = new FakeBroker(port);
		finish();

		assertEquals(numbers(5), topics());
	}

	@Test
	void afterABrokerRestartNothingIsMissingAndTheOrderHolds() throws Exception {
		broker = new FakeBroker();
		// One message every 2 ms; unacknowledged ones pile up just before the restart.
		start(numbered(1_000, 2), broker.url(), Ticker.SYSTEM);
		await("some messages", () -> broker.published().size() > 200);
		broker.holdPubacks();
		int held = broker.published().size();
		await("unacknowledged messages", () -> broker.published().size() > held + 50);

		broker.stop();
		broker.releasePubacks();
		Thread.sleep(500);
		broker.start();
		finish();

		List<Integer> received = topics().stream().map(Integer::valueOf).toList();
		assertEquals(IntStream.range(0, 1_000).boxed().toList(), received.stream().distinct().toList(),
				"every message, first seen in file order");
		for (int i = 1; i < received.size(); i++) {
			// Only a resend may go back; within a run the numbers go up one by one.
			assertTrue(received.get(i) == received.get(i - 1) + 1 || received.get(i) <= received.get(i - 1),
					"gap after message " + received.get(i - 1));
		}
		assertTrue(received.size() > 1_000, "the unacknowledged messages should have been sent again");
	}

	private void start(Recording recording, String url, Ticker ticker) {
		PahoLink link = new PahoLink(url, RETRY, line -> {
		});
		replay = new Thread(() -> {
			try {
				new Replayer(recording, 1, link, ticker, line -> {
				}).run();
			}
			catch (InterruptedException ex) {
				// The test ends.
			}
			catch (Throwable ex) {
				failure.set(ex);
			}
		}, "replay-under-test");
		replay.start();
	}

	private void finish() throws InterruptedException {
		replay.join(60_000);
		assertFalse(replay.isAlive(), "the replay did not finish");
		assertEquals(null, failure.get());
	}

	private List<String> topics() {
		return broker.published().stream().map(FakeBroker.Published::topic).toList();
	}

	private static Recording numbered(int count, long spacingMillis) {
		return new Recording(IntStream.range(0, count)
				.mapToObj(i -> new Recording.Message(String.valueOf(i),
						String.valueOf(i).getBytes(StandardCharsets.UTF_8), i * spacingMillis * 1_000_000))
				.toList(), 0);
	}

	private static List<String> numbers(int count) {
		return IntStream.range(0, count).mapToObj(String::valueOf).toList();
	}

	/** Skips the recorded pauses but really waits the short moments for acknowledgements. */
	private static final class WithoutPauses implements Ticker {

		private long skipped;

		@Override
		public long nanoTime() {
			return System.nanoTime() + skipped;
		}

		@Override
		public void sleep(long nanos) throws InterruptedException {
			if (nanos > 1_000_000) {
				skipped += nanos;
			}
			else {
				Thread.sleep(1);
			}
		}
	}
}
