package com.SE.Vibe.replay;

import java.util.concurrent.TimeUnit;

/** Monotonic time and waiting, replaceable in tests. */
interface Clock {

	long nanoTime();

	/** Returns once {@link #nanoTime()} has reached the deadline; returns at once if it already has. */
	void sleepUntil(long deadlineNanos) throws InterruptedException;

	Clock SYSTEM = new Clock() {

		@Override
		public long nanoTime() {
			return System.nanoTime();
		}

		@Override
		public void sleepUntil(long deadlineNanos) throws InterruptedException {
			long remaining;
			while ((remaining = deadlineNanos - System.nanoTime()) > 0) {
				TimeUnit.NANOSECONDS.sleep(remaining);
			}
		}
	};
}
