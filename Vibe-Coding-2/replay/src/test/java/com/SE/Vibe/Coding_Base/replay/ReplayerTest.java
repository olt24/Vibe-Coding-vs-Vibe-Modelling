package com.SE.Vibe.Coding_Base.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.function.IntToLongFunction;

import org.junit.jupiter.api.Test;

class ReplayerTest {

	private static final long MILLIS = 1_000_000;

	private record Sent(long at, String topic, byte[] payload) {
	}

	/** Time passes only while the replay sleeps or a publication takes long. */
	private static final class SimulatedTime implements Ticker {

		/** An arbitrary start, as System.nanoTime has. */
		private long now = 5_000 * MILLIS;

		@Override
		public long nanoTime() {
			return now;
		}

		@Override
		public void sleepUntil(long deadline) {
			now = Math.max(now, deadline);
		}
	}

	private final SimulatedTime time = new SimulatedTime();
	private final long start = time.now;
	private final List<Sent> sent = new ArrayList<>();

	private Publisher publisher(IntToLongFunction durationOfPublication) {
		return (topic, payload) -> {
			sent.add(new Sent(time.now - start, topic, payload));
			time.now += durationOfPublication.applyAsLong(sent.size() - 1);
		};
	}

	@Test
	void publishesAPassOfM1InFileOrderAtTheRecordedOffsets() throws Exception {
		Recording recording = recordingM1();

		new Replayer(time, publisher(index -> 0)).replay(recording, 1);

		assertEquals(31_911, sent.size());
		for (int i = 0; i < sent.size(); i++) {
			Recording.Message message = recording.messages().get(i);
			assertEquals(message.topic(), sent.get(i).topic(), "message " + i);
			assertSame(message.payload(), sent.get(i).payload(), "message " + i);
			assertEquals(message.offsetNanos(), sent.get(i).at(), "message " + i);
		}
	}

	@Test
	void startsEachFurtherPassTheFirstGapAfterTheLastMessage() throws Exception {
		Recording recording = recordingM1();
		long lastOffset = recording.messages().get(31_910).offsetNanos();
		long period = lastOffset + recording.firstGapNanos();

		new Replayer(time, publisher(index -> 0)).replay(recording, 3);

		assertEquals(3 * 31_911, sent.size());
		assertEquals(lastOffset + 40_951_251, sent.get(31_911).at());
		for (int i = 0; i < 31_911; i += 1_000) {
			assertEquals(period + sent.get(i).at(), sent.get(31_911 + i).at());
			assertEquals(2 * period + sent.get(i).at(), sent.get(2 * 31_911 + i).at());
		}
	}

	@Test
	void makesUpADelayInsteadOfAddingItToLaterMessages() throws Exception {
		Recording recording = recording(0, 10, 20, 30, 40, 50);

		// The second publication takes 25 ms.
		new Replayer(time, publisher(index -> index == 1 ? 25 * MILLIS : 0)).replay(recording, 1);

		assertEquals(List.of(0L, 10L, 35L, 35L, 40L, 50L), sentMillis());
	}

	@Test
	void doesNotDriftWhenEveryPublicationTakesTime() throws Exception {
		Recording recording = recording(0, 10, 20, 30);

		new Replayer(time, publisher(index -> 3 * MILLIS)).replay(recording, 2);

		// The second pass is due from 35 ms: 30 ms of offsets and the first gap of 5 ms.
		assertEquals(List.of(0L, 10L, 20L, 30L, 35L, 45L, 55L, 65L), sentMillis());
	}

	@Test
	void stopsAtTheFirstMessageThatCannotBeDelivered() {
		List<String> topics = new ArrayList<>();
		Publisher failing = (topic, payload) -> {
			if (topics.size() == 2) {
				throw new ReplayException("lost");
			}
			topics.add(topic);
		};

		assertThrows(ReplayException.class,
				() -> new Replayer(time, failing).replay(recording(0, 10, 20, 30), 5));

		assertEquals(List.of("t0", "t1"), topics);
	}

	private List<Long> sentMillis() {
		return sent.stream().map(message -> message.at() / MILLIS).toList();
	}

	/** Messages at the given offsets, with a first gap of 5 ms. */
	private static Recording recording(long... offsetsMillis) {
		List<Recording.Message> messages = new ArrayList<>();
		for (int i = 0; i < offsetsMillis.length; i++) {
			messages.add(new Recording.Message("t" + i, new byte[] { (byte) i }, offsetsMillis[i] * MILLIS));
		}
		return new Recording(messages, 5 * MILLIS);
	}

	private static Recording recordingM1() throws IOException {
		return Recording.read(RecordingTest.M1);
	}
}
