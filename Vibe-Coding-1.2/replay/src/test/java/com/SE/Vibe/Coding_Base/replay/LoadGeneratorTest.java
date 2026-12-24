package com.SE.Vibe.Coding_Base.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.function.LongFunction;

import org.junit.jupiter.api.Test;

/** The load's timetable, on a clock that jumps instead of waiting. */
class LoadGeneratorTest {

	private static final long MS = 1_000_000;
	private static final long SECOND = 1_000 * MS;
	private static final long START = 5_000 * MS;

	/** The recorded offsets are deliberately uneven: the load must not follow them. */
	private static final Recording THREE_LINES = new Recording(
			List.of(message("a", 0), message("b", 7_000 * MS), message("c", 9_000 * MS)), 7 * MS);

	private final FakeClock clock = new FakeClock();
	private final List<String> sent = new ArrayList<>();
	private boolean delivered;

	@Test
	void publishesRateTimesSecondsLinesCyclicallyAtTheFixedRate() throws Exception {
		LoadGenerator.Result result = load(index -> Send.INSTANT).run(4, 2);

		assertEquals(List.of("a@0", "b@250", "c@500", "a@750", "b@1000", "c@1250", "a@1500", "b@1750"), sent);
		assertEquals(8, result.published());
		assertTrue(delivered, "waits for the acknowledgements");
	}

	@Test
	void aSlowSendDoesNotPushLaterMessagesBack() throws Exception {
		load(index -> index == 1 ? new Send(600 * MS, 0) : Send.INSTANT).run(4, 2);

		// c and a are overdue and go out at once; from b at 1000 ms on the timetable is the original one.
		assertEquals(List.of("a@0", "b@250", "c@850", "a@850", "b@1000", "c@1250", "a@1500", "b@1750"), sent);
	}

	@Test
	void aRestoredConnectionShiftsTheTimetableInsteadOfCausingABurst() throws Exception {
		load(index -> index == 1 ? new Send(10 * SECOND, 10 * SECOND) : Send.INSTANT).run(4, 1);

		assertEquals(List.of("a@0", "b@10250", "c@10500", "a@10750"), sent);
	}

	@Test
	void dueTimesDoNotDriftWhenTheIntervalIsNotAWholeNumberOfNanoseconds() throws Exception {
		List<Long> times = new ArrayList<>();
		MessageSink timer = sink(index -> Send.INSTANT, () -> times.add(clock.now - START));

		new LoadGenerator(THREE_LINES, timer, clock).run(3, 10_000);

		// Adding a rounded interval each time would be 10 microseconds off by the last message.
		assertEquals(10_000 * SECOND - 333_333_334, times.get(times.size() - 1));
		assertEquals(SECOND, times.get(3));
	}

	@Test
	void defaultLoadIsThreeHundredThousandLinesOfM1InFileOrder() throws Exception {
		Recording m1 = Recording.read(Path.of(System.getProperty("ftdt.recording")));
		List<byte[]> payloads = new ArrayList<>();
		MessageSink collector = new MessageSink() {

			@Override
			public long send(String topic, byte[] payload) {
				payloads.add(payload);
				return 0;
			}

			@Override
			public void awaitDelivery() {
			}
		};

		LoadGenerator.Result result = new LoadGenerator(m1, collector, clock).run(500, 600);

		assertEquals(300_000, payloads.size());
		assertEquals(300_000, result.published());
		assertEquals(600 * SECOND - 2 * MS, result.elapsedNanos());
		for (int i = 0; i < payloads.size(); i++) {
			assertSame(m1.messages().get(i % 31_911).payload(), payloads.get(i), "message " + i);
		}
	}

	@Test
	void theRateIsKeptUpToOnePercentOrOneSecondOfDelay() {
		assertTrue(result(600, 606 * SECOND).keptRate());
		assertFalse(result(600, 606 * SECOND + 1).keptRate());
		assertTrue(result(10, 11 * SECOND).keptRate(), "a short run has a second");
		assertFalse(result(10, 11 * SECOND + 1).keptRate());
	}

	@Test
	void describesWhatWasPublishedAcknowledgedAndAchieved() {
		assertEquals("Published 300000 messages, acknowledged 299999, in 600.0 s (500.0 messages/s)",
				new LoadGenerator.Result(300_000, 600 * SECOND, 600).describe(299_999));
	}

	private static LoadGenerator.Result result(long seconds, long elapsed) {
		return new LoadGenerator.Result(500 * seconds, elapsed, seconds);
	}

	private LoadGenerator load(LongFunction<Send> behaviour) {
		return new LoadGenerator(THREE_LINES, sink(behaviour, () -> {
		}), clock);
	}

	private record Send(long duration, long reportedOutage) {
		static final Send INSTANT = new Send(0, 0);
	}

	/** Records each message with the time in milliseconds at which it left. */
	private MessageSink sink(LongFunction<Send> behaviour, Runnable onSend) {
		return new MessageSink() {

			private long index;

			@Override
			public long send(String topic, byte[] payload) {
				Send send = behaviour.apply(index++);
				long calledAt = clock.now - START;
				// A message held up by an outage leaves when the call ends.
				long leftAt = send.reportedOutage() > 0 ? calledAt + send.duration() : calledAt;
				if (sent.size() < 100) {
					sent.add(topic + "@" + leftAt / MS);
				}
				onSend.run();
				clock.now += send.duration();
				return send.reportedOutage();
			}

			@Override
			public void awaitDelivery() {
				delivered = true;
			}
		};
	}

	private static Recording.Message message(String topic, long offsetNanos) {
		return new Recording.Message(topic, topic.getBytes(StandardCharsets.UTF_8), offsetNanos);
	}

	private static final class FakeClock implements ReplayClock {

		long now = START;

		@Override
		public long nanoTime() {
			return now;
		}

		@Override
		public void sleepUntil(long time) {
			now = Math.max(now, time);
		}
	}
}
