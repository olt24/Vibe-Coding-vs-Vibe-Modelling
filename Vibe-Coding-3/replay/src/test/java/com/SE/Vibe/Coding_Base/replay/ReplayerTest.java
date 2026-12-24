package com.SE.Vibe.Coding_Base.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.time.Duration;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
import java.util.function.IntConsumer;
import java.util.stream.IntStream;
import java.util.stream.LongStream;

import org.junit.jupiter.api.Test;

/** Order, timing, flow control and recovery, with a fake connection and virtual time. */
class ReplayerTest {

	private static final long MILLI = 1_000_000;
	private static final long START = 5_000 * MILLI;

	/** Three messages at 0, 10 and 35 ms; 7 ms before a repetition. */
	private static final Recording SMALL = new Recording(List.of(message("a", 0), message("b", 10),
			message("c", 35)), 7 * MILLI);

	private final FakeTicker ticker = new FakeTicker();
	private final FakeLink link = new FakeLink();

	@Test
	void publishesEveryPassInFileOrderAtItsDueTime() throws InterruptedException {
		run(SMALL, 3);

		assertEquals(List.of("a", "b", "c", "a", "b", "c", "a", "b", "c"), link.topics());
		// A pass lasts 35 ms and 7 ms pass before the next one.
		assertEquals(List.of(0L, 10L, 35L, 42L, 52L, 77L, 84L, 94L, 119L), link.timesInMillis());
		assertEquals(1, link.connections);
		assertTrue(link.closed);
	}

	@Test
	void dueTimesOfM1AreTheRecordedOffsetsFromOneStart() throws IOException, InterruptedException {
		Recording m1 = Recording.read(Path.of("material", "simple_process.csv"));

		run(m1, 2);

		assertEquals(2 * 31_911, link.sent.size());
		long passLength = m1.durationNanos() + m1.passGapNanos();
		for (int i = 0; i < link.sent.size(); i++) {
			int line = i % 31_911;
			assertEquals(m1.messages().get(line).topic(), link.sent.get(i).topic, "message " + i);
			assertEquals(i / 31_911 * passLength + m1.messages().get(line).offsetNanos(),
					link.sent.get(i).time - START, "time of message " + i);
		}
	}

	@Test
	void aLateMessageDoesNotShiftTheOnesAfterIt() throws InterruptedException {
		// Sending "a" takes 20 ms, so "b" is 10 ms late; "c" is still due at 35 ms.
		link.afterPublish = number -> {
			if (number == 1) {
				ticker.now += 20 * MILLI;
			}
		};

		run(SMALL, 2);

		assertEquals(List.of(0L, 20L, 35L, 42L, 52L, 77L), link.timesInMillis());
	}

	@Test
	void keepsAtMost1000MessagesUnacknowledgedAndSkipsNone() throws InterruptedException {
		Recording burst = numbered(3_000);
		link.acknowledgeImmediately = false;
		List<Integer> sentWhenAcknowledging = new ArrayList<>();
		// Nothing is acknowledged until the replayer has waited a while; then 100 at a time.
		ticker.onSleep = () -> {
			if (ticker.sleeps % 50 == 0) {
				sentWhenAcknowledging.add(link.sent.size());
				link.acknowledge(100);
			}
		};

		assertTimeoutPreemptively(Duration.ofSeconds(20), () -> run(burst, 1));

		assertEquals(1_000, link.mostUnacknowledged);
		assertEquals(1_000, sentWhenAcknowledging.get(0));
		assertEquals(1_100, sentWhenAcknowledging.get(1));
		assertEquals(numbers(0, 3_000), link.topics());
		assertTrue(link.pending.isEmpty(), "returned before the last acknowledgement");
	}

	@Test
	void endsOnlyAfterTheLastAcknowledgement() throws InterruptedException {
		link.acknowledgeImmediately = false;
		ticker.onSleep = () -> {
			if (link.sent.size() == 3 && ticker.sleeps > 500) {
				link.acknowledge(3);
			}
		};

		run(SMALL, 1);

		assertTrue(ticker.sleeps > 500);
		assertTrue(link.pending.isEmpty());
	}

	@Test
	void afterALostConnectionResendsFromTheOldestUnacknowledgedWithoutABurst() throws InterruptedException {
		Recording tenPerSecond = new Recording(IntStream.range(0, 10)
				.mapToObj(i -> message(String.valueOf(i), i * 100L)).toList(), 100 * MILLI);
		link.acknowledgeImmediately = false;
		link.afterPublish = number -> {
			if (number == 6) {
				// 0 to 2 are confirmed, 4 too, but 3 and 5 are not: the connection drops.
				link.acknowledge(3);
				// Now 3, 4 and 5 are pending; this confirms 4.
				link.acknowledgeNewestButOne();
				link.connected = false;
				link.outageNanos = 5_000 * MILLI;
				link.acknowledgeImmediately = true;
			}
		};

		run(tenPerSecond, 1);

		assertEquals(2, link.connections);
		assertEquals(List.of("0", "1", "2", "3", "4", "5", "3", "4", "5", "6", "7", "8", "9"), link.topics());
		List<Long> times = link.timesInMillis();
		long resumed = times.get(6);
		assertEquals(500 + 5_000, resumed, "the oldest unacknowledged message goes out on reconnect");
		for (int i = 7; i < times.size(); i++) {
			assertEquals(times.get(i - 1) + 100, times.get(i), "the recorded spacing continues");
		}
	}

	@Test
	void aLossAfterEverythingWasAcknowledgedRepeatsNothing() throws InterruptedException {
		link.afterPublish = number -> {
			if (number == 2) {
				link.connected = false;
			}
		};

		run(SMALL, 1);

		assertEquals(List.of("a", "b", "c"), link.topics());
		assertEquals(2, link.connections);
	}

	private void run(Recording recording, int repetitions) throws InterruptedException {
		new Replayer(recording, repetitions, link, ticker, line -> {
		}).run();
	}

	private static Recording numbered(int count) {
		return new Recording(LongStream.range(0, count).mapToObj(i -> message(String.valueOf(i), 0)).toList(), 0);
	}

	private static List<String> numbers(int from, int to) {
		return IntStream.range(from, to).mapToObj(String::valueOf).toList();
	}

	private static Recording.Message message(String topic, long offsetMillis) {
		return new Recording.Message(topic, topic.getBytes(StandardCharsets.UTF_8), offsetMillis * MILLI);
	}

	private static final class FakeTicker implements Ticker {

		private long now = START;
		private int sleeps;
		private Runnable onSleep = () -> {
		};

		@Override
		public long nanoTime() {
			return now;
		}

		@Override
		public void sleep(long nanos) {
			now += nanos;
			sleeps++;
			onSleep.run();
		}
	}

	private record Sent(String topic, long time) {
	}

	private final class FakeLink implements Link {

		private final List<Sent> sent = new ArrayList<>();
		private final Deque<Runnable> pending = new ArrayDeque<>();
		private IntConsumer afterPublish = number -> {
		};
		private boolean acknowledgeImmediately = true;
		private boolean connected;
		private boolean closed;
		private long outageNanos;
		private int connections;
		private int mostUnacknowledged;

		@Override
		public void connect() {
			connections++;
			if (connections > 1) {
				ticker.now += outageNanos;
				pending.clear();
			}
			connected = true;
			closed = false;
		}

		@Override
		public boolean isConnected() {
			return connected;
		}

		@Override
		public void publish(String topic, byte[] payload, Runnable acknowledged) {
			sent.add(new Sent(topic, ticker.now));
			if (acknowledgeImmediately) {
				acknowledged.run();
			}
			else {
				pending.add(acknowledged);
				mostUnacknowledged = Math.max(mostUnacknowledged, pending.size());
			}
			afterPublish.accept(sent.size());
		}

		@Override
		public void close() {
			connected = false;
			closed = true;
		}

		void acknowledge(int count) {
			for (int i = 0; i < count && !pending.isEmpty(); i++) {
				pending.pollFirst().run();
			}
		}

		/** Acknowledges the last but one pending message. */
		void acknowledgeNewestButOne() {
			Runnable newest = pending.pollLast();
			pending.pollLast().run();
			pending.add(newest);
		}

		List<String> topics() {
			return sent.stream().map(Sent::topic).toList();
		}

		List<Long> timesInMillis() {
			return sent.stream().map(s -> (s.time - START) / MILLI).toList();
		}
	}
}
