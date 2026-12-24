package com.SE.Vibe.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.Test;

class ReplayerTests {

	private static final long SECOND = 1_000_000_000L;

	private final FakeClock clock = new FakeClock();
	private final FakeBroker broker = new FakeBroker(clock);

	/** Messages a, b and c at 0 s, 2 s and 5 s; 4 s between passes. */
	private final Recording recording = new Recording(List.of(message("a", 0), message("b", 2), message("c", 5)),
			4 * SECOND);

	private static RecordedMessage message(String topic, long seconds) {
		return new RecordedMessage(topic, "p", 0, false, seconds * SECOND);
	}

	private long run(int passes) throws InterruptedException {
		return new Replayer(recording, broker, clock).run(passes);
	}

	@Test
	void publishesOnePassInOrderWithItsSpacing() throws InterruptedException {
		assertEquals(3, run(1));

		assertEquals(List.of("a@0", "b@2", "c@5"), broker.published);
		assertEquals(false, broker.connected);
	}

	@Test
	void waitsTheRecordedGapBetweenPasses() throws InterruptedException {
		assertEquals(6, run(2));

		assertEquals(List.of("a@0", "b@2", "c@5", "a@9", "b@11", "c@14"), broker.published);
	}

	@Test
	void doesNotAccumulateDelays() throws InterruptedException {
		broker.publishDurationSeconds = 1;

		run(1);

		// Each publication takes a second; the later messages are still due at 2 s and 5 s.
		assertEquals(List.of("a@0", "b@2", "c@5"), broker.published);
	}

	@Test
	void retriesEverySecondBeforeTheFirstPass() throws InterruptedException {
		broker.refusedConnects = 3;

		run(1);

		assertEquals(List.of("a@3", "b@5", "c@8"), broker.published);
	}

	@Test
	void continuesAfterALostConnectionWithTheUnpublishedMessage() throws InterruptedException {
		broker.failPublicationNumber = 2;
		broker.refusedConnectsAfterFailure = 10;

		assertEquals(3, run(1));

		// b fails at 2 s, the broker answers again at 13 s and the 3 s between b and c are kept.
		assertEquals(List.of("a@0", "b@13", "c@16"), broker.published);
	}

	@Test
	void repeatsEndlesslyWithoutAPassLimit() {
		broker.interruptAfter = 10;

		assertThrows(InterruptedException.class, () -> run(0));

		assertEquals(10, broker.published.size());
	}

	private static final class FakeClock implements Clock {

		long now;
		boolean interrupted;

		@Override
		public long nanoTime() {
			return now;
		}

		@Override
		public void sleepUntil(long deadlineNanos) throws InterruptedException {
			if (interrupted) {
				throw new InterruptedException();
			}
			now = Math.max(now, deadlineNanos);
		}
	}

	private static final class FakeBroker implements Broker {

		private final FakeClock clock;
		final List<String> published = new ArrayList<>();
		boolean connected;
		int refusedConnects;
		int refusedConnectsAfterFailure;
		int failPublicationNumber;
		int publishDurationSeconds;
		int interruptAfter;
		private int publications;

		FakeBroker(FakeClock clock) {
			this.clock = clock;
		}

		@Override
		public void connect() throws BrokerException {
			if (refusedConnects > 0) {
				refusedConnects--;
				throw new BrokerException("refused", null);
			}
			connected = true;
		}

		@Override
		public void publish(RecordedMessage message) throws BrokerException {
			if (++publications == failPublicationNumber) {
				connected = false;
				refusedConnects = refusedConnectsAfterFailure;
				throw new BrokerException("lost", null);
			}
			published.add(message.topic() + "@" + clock.now / SECOND);
			clock.now += publishDurationSeconds * SECOND;
			clock.interrupted = published.size() == interruptAfter;
		}

		@Override
		public void disconnect() {
			connected = false;
		}
	}
}
