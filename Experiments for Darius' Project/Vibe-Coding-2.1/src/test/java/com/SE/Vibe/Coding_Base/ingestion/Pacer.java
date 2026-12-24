package com.SE.Vibe.Coding_Base.ingestion;

import java.util.function.LongConsumer;
import java.util.function.LongSupplier;

/**
 * Holds a sender back so that no more than a limit of messages leave in any second: a message waits until the
 * one sent {@code limit} messages before it is a second old.
 */
final class Pacer {

	private static final long SECOND_NANOS = 1_000_000_000L;

	private final long[] sentAt;
	private final LongSupplier clock;
	private final LongConsumer sleeper;
	private long sent;

	Pacer(int perSecond) {
		this(perSecond, System::nanoTime, nanos -> {
			try {
				Thread.sleep(nanos / 1_000_000, (int) (nanos % 1_000_000));
			} catch (InterruptedException interrupted) {
				Thread.currentThread().interrupt();
			}
		});
	}

	Pacer(int perSecond, LongSupplier clock, LongConsumer sleeper) {
		this.sentAt = new long[perSecond];
		this.clock = clock;
		this.sleeper = sleeper;
	}

	/** Waits if need be, then notes that a message is sent now. */
	void beforeSending() {
		int slot = (int) (sent % sentAt.length);
		if (sent >= sentAt.length) {
			long wait = sentAt[slot] + SECOND_NANOS - clock.getAsLong();
			if (wait > 0) {
				sleeper.accept(wait);
			}
		}
		sentAt[slot] = clock.getAsLong();
		sent++;
	}
}
