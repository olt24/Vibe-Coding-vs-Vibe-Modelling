package com.SE.Vibe.Coding_Base.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.function.IntFunction;

import org.junit.jupiter.api.Test;

/** The timetable, on a clock that jumps instead of waiting. */
class ReplayerTest {

	private static final long MS = 1_000_000;
	private static final long START = 5_000 * MS;

	/** Three messages at 0, 10 and 100 ms; 7 ms before a repetition, so a pass period of 107 ms. */
	private static final Recording SHORT = new Recording(
			List.of(message("a", 0), message("b", 10 * MS), message("c", 100 * MS)), 7 * MS);

	private final FakeClock clock = new FakeClock();
	private final List<String> sent = new ArrayList<>();

	@Test
	void publishesInFileOrderAtTheRecordedOffsetsOverEveryPass() throws Exception {
		new Replayer(SHORT, sink(index -> Send.INSTANT), clock).run(3);

		assertEquals(List.of("a@0", "b@10", "c@100", "a@107", "b@117", "c@207", "a@214", "b@224", "c@314",
				"delivered"), sent);
	}

	@Test
	void aDelayDoesNotPushLaterMessagesBack() throws Exception {
		// The first send takes 40 ms without any lost connection.
		new Replayer(SHORT, sink(index -> index == 0 ? new Send(40 * MS, 0) : Send.INSTANT), clock).run(2);

		// b is overdue and goes out at once; c and the second pass are on the original timetable again.
		assertEquals(List.of("a@0", "b@40", "c@100", "a@107", "b@117", "c@207", "delivered"), sent);
	}

	@Test
	void manySmallDelaysDoNotAccumulate() throws Exception {
		new Replayer(SHORT, sink(index -> new Send(3 * MS, 0)), clock).run(100);

		assertEquals("c@" + (99 * 107 + 100), sent.get(sent.size() - 2));
	}

	@Test
	void anOutageShiftsTheTimetableInsteadOfCausingABurst() throws Exception {
		// Sending the first b takes ten seconds because the connection has to be restored.
		new Replayer(SHORT, sink(index -> index == 1 ? new Send(10_000 * MS, 10_000 * MS) : Send.INSTANT), clock)
				.run(2);

		// b leaves when the connection is back; c still follows it by the recorded 90 ms.
		assertEquals(List.of("a@0", "b@10010", "c@10100", "a@10107", "b@10117", "c@10207", "delivered"), sent);
	}

	@Test
	void keepsTheRecordedOrderAndOffsetsOfAllOfM1() throws Exception {
		Recording m1 = Recording.read(Path.of(System.getProperty("ftdt.recording")));
		List<String> topics = new ArrayList<>();
		List<byte[]> payloads = new ArrayList<>();
		List<Long> times = new ArrayList<>();
		MessageSink recorder = new MessageSink() {

			@Override
			public long send(String topic, byte[] payload) {
				topics.add(topic);
				payloads.add(payload);
				times.add(clock.now - START);
				return 0;
			}

			@Override
			public void awaitDelivery() {
			}
		};

		new Replayer(m1, recorder, clock).run(2);

		int size = m1.messages().size();
		assertEquals(2 * size, topics.size());
		for (int i = 0; i < 2 * size; i++) {
			Recording.Message expected = m1.messages().get(i % size);
			assertEquals(expected.topic(), topics.get(i));
			assertEquals(expected.payload(), payloads.get(i));
			assertEquals((i / size) * m1.passPeriodNanos() + expected.offsetNanos(), times.get(i));
		}
	}

	/** How long one send takes, and how much of that it reports as lost to the connection. */
	private record Send(long duration, long reportedOutage) {
		static final Send INSTANT = new Send(0, 0);
	}

	/** Records each message with the time, in milliseconds since the start, at which its send finished waiting. */
	private MessageSink sink(IntFunction<Send> behaviour) {
		return new MessageSink() {

			private int index;

			@Override
			public long send(String topic, byte[] payload) {
				Send send = behaviour.apply(index);
				long calledAt = clock.now - START;
				// A message held up by an outage leaves when the call ends; otherwise note the call time.
				long leftAt = send.reportedOutage() > 0 ? calledAt + send.duration() : calledAt;
				sent.add(topic + "@" + leftAt / MS);
				index++;
				clock.now += send.duration();
				return send.reportedOutage();
			}

			@Override
			public void awaitDelivery() {
				sent.add("delivered");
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
