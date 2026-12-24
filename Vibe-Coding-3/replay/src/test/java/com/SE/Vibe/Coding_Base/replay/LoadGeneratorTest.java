package com.SE.Vibe.Coding_Base.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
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

import org.junit.jupiter.api.Test;

/** Rate, order, flow control and the ways a run fails, with a fake connection and virtual time. */
class LoadGeneratorTest {

	private static final long MILLI = 1_000_000;
	private static final long SECOND = 1_000 * MILLI;
	private static final long START = 5_000 * MILLI;

	/** Three lines; their recorded spacing must play no part. */
	private static final Recording SMALL = new Recording(List.of(message("a", 0), message("b", 10),
			message("c", 3_500)), 7 * MILLI);

	private final FakeTicker ticker = new FakeTicker();
	private final FakeLink link = new FakeLink();
	private final List<String> log = new ArrayList<>();

	@Test
	void publishesAtTheFixedRateGoingRoundTheLines() throws InterruptedException {
		LoadGenerator.Result result = run(SMALL, 100, 1);

		assertNull(result.failure());
		assertEquals(100, result.published());
		assertEquals(100, result.acknowledged());
		for (int i = 0; i < 100; i++) {
			assertEquals(List.of("a", "b", "c").get(i % 3), link.topics.get(i), "message " + i);
			assertEquals(i * 10 * MILLI, link.times.get(i) - START, "time of message " + i);
		}
		assertEquals(990 * MILLI, result.publishingNanos());
		assertEquals(1, link.connections);
		assertTrue(link.closed);
		assertEquals("Published 100 of 100 messages in 1.0 s (100.0 per second); acknowledged 100",
				log.get(log.size() - 1));
	}

	@Test
	void publishesEveryLineOfM1InFileOrderAndStartsAgain() throws IOException, InterruptedException {
		Recording m1 = Recording.read(Path.of("material", "simple_process.csv"));

		LoadGenerator.Result result = run(m1, 500, 70);

		// 35,000 messages: the whole recording and 3,089 lines of it again.
		assertEquals(35_000, result.published());
		for (int i = 0; i < 35_000; i++) {
			assertEquals(m1.messages().get(i % 31_911).topic(), link.topics.get(i), "message " + i);
		}
		assertEquals(69_998 * MILLI, result.publishingNanos());
	}

	@Test
	void dueTimesDoNotDriftOrOverflowInALongRun() {
		LoadGenerator generator = generator(SMALL, 3, 1);

		assertEquals(333_333_333, generator.dueNanos(1));
		// A third is not a whole number of nanoseconds, yet every third message is on the second.
		assertEquals(100 * SECOND, generator.dueNanos(300));
		assertEquals(4_000_000_000L * SECOND, generator.dueNanos(12_000_000_000L));
	}

	@Test
	void reportsItsProgressEveryTenSeconds() throws InterruptedException {
		run(SMALL, 10, 25);

		assertEquals(List.of("10 s: published 101, acknowledged 101", "20 s: published 201, acknowledged 201"),
				log.subList(0, 2));
		assertEquals(3, log.size());
	}

	@Test
	void makesUpAShortPauseAndStillSucceeds() throws InterruptedException {
		link.afterPublish = number -> {
			if (number == 10) {
				ticker.now += 500 * MILLI;
			}
		};

		LoadGenerator.Result result = run(SMALL, 100, 2);

		assertNull(result.failure());
		assertEquals(1_990 * MILLI, result.publishingNanos());
	}

	@Test
	void failsWhenTheRateCannotBeKept() throws InterruptedException {
		// Each message takes 20 ms to hand over, twice what 100 per second allows.
		link.afterPublish = number -> ticker.now += 20 * MILLI;

		LoadGenerator.Result result = run(SMALL, 100, 2);

		assertEquals(200, result.published());
		assertEquals(200, result.acknowledged());
		assertEquals("the rate of 100 messages per second was not kept: the last message went out 2.0 s late",
				result.failure());
		assertTrue(log.get(log.size() - 1).contains("(50.0 per second)"), log.toString());
	}

	@Test
	void aLostConnectionEndsTheRunWithoutSendingAnythingAgain() throws InterruptedException {
		link.acknowledgeImmediately = false;
		link.afterPublish = number -> {
			if (number == 5) {
				link.acknowledge(3);
				link.connected = false;
			}
		};

		LoadGenerator.Result result = run(SMALL, 100, 2);

		assertEquals("the connection was lost; nothing is sent a second time", result.failure());
		assertEquals(5, result.published());
		assertEquals(3, result.acknowledged());
		assertEquals(5, link.topics.size());
		assertEquals(1, link.connections);
	}

	@Test
	void aConnectionLostAfterTheLastMessageFailsToo() throws InterruptedException {
		link.acknowledgeImmediately = false;
		ticker.onSleep = () -> {
			if (link.topics.size() == 3) {
				link.connected = false;
			}
		};

		LoadGenerator.Result result = run(SMALL, 3, 1);

		assertEquals("the connection was lost; nothing is sent a second time", result.failure());
		assertEquals(3, result.published());
	}

	@Test
	void keepsAtMost1000UnacknowledgedAndGivesUpWhenNoneIsAcknowledged() {
		link.acknowledgeImmediately = false;

		LoadGenerator.Result result = assertTimeoutPreemptively(Duration.ofSeconds(20), () -> run(SMALL, 500, 10));

		assertEquals(1_000, result.published());
		assertEquals(0, result.acknowledged());
		assertEquals(1_000, link.mostUnacknowledged);
		assertEquals("no acknowledgement for 30 s while 1000 messages were waiting for one", result.failure());
		// The 1,000 take 2 s; then it waits for the limit.
		assertTrue(ticker.now - START >= 31 * SECOND && ticker.now - START < 33 * SECOND);
	}

	@Test
	void failsWhenTheLastMessagesStayUnacknowledged() {
		link.acknowledgeImmediately = false;

		LoadGenerator.Result result = assertTimeoutPreemptively(Duration.ofSeconds(20), () -> run(SMALL, 100, 1));

		assertEquals(100, result.published());
		assertEquals("not every message was acknowledged within 30 s", result.failure());
	}

	@Test
	void waitsOnForAcknowledgementsThatKeepArrivingSlowly() {
		link.acknowledgeImmediately = false;
		// One every 20 s of virtual time: slow, but never 30 s without one.
		long[] next = { START + 20 * SECOND };
		ticker.onSleep = () -> {
			if (ticker.now >= next[0]) {
				next[0] += 20 * SECOND;
				link.acknowledge(1);
			}
		};

		LoadGenerator.Result result = assertTimeoutPreemptively(Duration.ofSeconds(60), () -> run(SMALL, 5, 1));

		assertNull(result.failure());
		assertEquals(5, result.acknowledged());
	}

	private LoadGenerator generator(Recording recording, int rate, int seconds) {
		return new LoadGenerator(recording, new LoadSettings("tcp://test", rate, seconds, Path.of("unused")),
				link, ticker, log::add);
	}

	private LoadGenerator.Result run(Recording recording, int rate, int seconds) throws InterruptedException {
		return generator(recording, rate, seconds).run();
	}

	private static Recording.Message message(String topic, long millis) {
		return new Recording.Message(topic, topic.getBytes(StandardCharsets.UTF_8), millis * MILLI);
	}

	private static final class FakeTicker implements Ticker {

		long now = START;
		Runnable onSleep = () -> { };

		@Override
		public long nanoTime() {
			return now;
		}

		@Override
		public void sleep(long nanos) {
			now += nanos;
			onSleep.run();
		}
	}

	private final class FakeLink implements Link {

		final List<String> topics = new ArrayList<>();
		final List<Long> times = new ArrayList<>();
		final Deque<Runnable> pending = new ArrayDeque<>();
		boolean acknowledgeImmediately = true;
		boolean connected;
		boolean closed;
		int connections;
		int mostUnacknowledged;
		/** Runs after the n-th publish, counting from 1. */
		IntConsumer afterPublish = number -> { };

		@Override
		public void connect() {
			connections++;
			connected = true;
		}

		@Override
		public boolean isConnected() {
			return connected;
		}

		@Override
		public void publish(String topic, byte[] payload, Runnable acknowledged) {
			assertTrue(connected, "published without a connection");
			topics.add(topic);
			times.add(ticker.now);
			if (acknowledgeImmediately) {
				acknowledged.run();
			}
			else {
				pending.add(acknowledged);
				mostUnacknowledged = Math.max(mostUnacknowledged, pending.size());
			}
			afterPublish.accept(topics.size());
		}

		void acknowledge(int count) {
			IntStream.range(0, Math.min(count, pending.size())).forEach(i -> pending.remove().run());
		}

		@Override
		public void close() {
			connected = false;
			closed = true;
		}
	}
}
