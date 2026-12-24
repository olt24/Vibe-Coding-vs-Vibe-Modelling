package com.SE.Vibe.Coding_Base.simulation;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

/**
 * Real-time pacer of one slot (MOD-4): model time is plant time plus downtime, and real time is model time divided by
 * the speed modifier. It waits for absolute deadlines (slot start + model time / speed), so delays do not accumulate;
 * it does not wait when less than 1 ms ahead; it waits on the run's stop latch, so a stop ends any wait at once.
 */
public final class RealPacer implements Pacer {

	private static final long MIN_WAIT_NANOS = 1_000_000L;

	private final long startNanos;
	private final long speed;
	private final CountDownLatch stop;

	public RealPacer(long startNanos, long speed, CountDownLatch stop) {
		this.startNanos = startNanos;
		this.speed = speed;
		this.stop = stop;
	}

	@Override
	public boolean advanceTo(long modelTimeMs) {
		long deadline = startNanos + modelTimeMs * 1_000_000L / speed;
		try {
			while (true) {
				if (stop.getCount() == 0) {
					return false;
				}
				long remaining = deadline - System.nanoTime();
				if (remaining < MIN_WAIT_NANOS) {
					return true;
				}
				if (stop.await(remaining, TimeUnit.NANOSECONDS)) {
					return false;
				}
			}
		} catch (InterruptedException e) {
			Thread.currentThread().interrupt();
			return false; // an interrupt counts as a stop
		}
	}

	@Override
	public boolean stopped() {
		return stop.getCount() == 0;
	}
}
