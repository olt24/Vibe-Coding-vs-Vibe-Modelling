package com.SE.Vibe.Coding_Base.simulation.run;

import com.SE.Vibe.Coding_Base.simulation.Pacer;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

/**
 * Paces a slot against absolute deadlines: model time m is due at start + m / speed, so waiting
 * errors never add up. It waits only when at least 1 ms ahead, on the run's stop latch, so that
 * releasing the latch ends the wait at once (the stop of a run, a later change).
 */
public final class RealTimePacer implements Pacer {

	private static final long MIN_WAIT_NANOS = 1_000_000L;

	private final long startNanos;
	private final long speed;
	private final CountDownLatch stopLatch;

	public RealTimePacer(long startNanos, long speed, CountDownLatch stopLatch) {
		if (speed < 1) {
			throw new IllegalArgumentException("speed must be at least 1");
		}
		this.startNanos = startNanos;
		this.speed = speed;
		this.stopLatch = stopLatch;
	}

	@Override
	public boolean awaitModelTime(long modelMillis) {
		if (stopLatch.getCount() == 0) {
			return false;
		}
		long deadline = startNanos + modelMillis * 1_000_000L / speed;
		long ahead = deadline - System.nanoTime();
		if (ahead >= MIN_WAIT_NANOS) {
			try {
				if (stopLatch.await(ahead, TimeUnit.NANOSECONDS)) {
					return false;
				}
			} catch (InterruptedException e) {
				Thread.currentThread().interrupt();
				return false;
			}
		}
		return true;
	}
}
