package com.SE.Vibe.Coding_Base.simulation;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

/**
 * Paces a slot in real time: a model time is reached at the slot's start plus that time divided by the
 * speed (SRS MOD-4). Deadlines are absolute, so late wake-ups do not add up, and waiting is skipped while the
 * slot is less than a millisecond ahead, which timers cannot do anyway. The stop latch ends any wait at once.
 */
final class RealPacer implements Pacer {

	private static final long SHORTEST_WAIT_NANOS = TimeUnit.MILLISECONDS.toNanos(1);

	private final long startNanos;
	private final int speed;
	private final CountDownLatch stop;
	private final Runnable beforeWait;

	/**
	 * @param startNanos {@link System#nanoTime()} at the start of the slot
	 * @param beforeWait called on the slot's thread before every wait, when the slot's state is consistent
	 */
	RealPacer(long startNanos, int speed, CountDownLatch stop, Runnable beforeWait) {
		this.startNanos = startNanos;
		this.speed = speed;
		this.stop = stop;
		this.beforeWait = beforeWait;
	}

	@Override
	public boolean stopRequested() {
		return stop.getCount() == 0;
	}

	@Override
	public boolean waitUntil(long modelTimeMs) throws InterruptedException {
		beforeWait.run();
		long ahead = deadline(modelTimeMs) - System.nanoTime();
		if (ahead >= SHORTEST_WAIT_NANOS) {
			return !stop.await(ahead, TimeUnit.NANOSECONDS);
		}
		return !stopRequested();
	}

	/** Waits out the whole of the given model time, however little is left, unless stopped. */
	void finish(long modelTimeMs) throws InterruptedException {
		long deadline = deadline(modelTimeMs);
		for (long ahead = deadline - System.nanoTime(); ahead > 0; ahead = deadline - System.nanoTime()) {
			if (stop.await(ahead, TimeUnit.NANOSECONDS)) {
				return;
			}
		}
	}

	/** In floating point, as long model times in nanoseconds would overflow. */
	long deadline(long modelTimeMs) {
		double offsetNanos = modelTimeMs * 1e6 / speed;
		return startNanos + (long) Math.min(offsetNanos, Long.MAX_VALUE / 4.0);
	}
}
