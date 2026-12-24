package com.SE.Vibe.Coding_Base.replay;

import java.util.concurrent.locks.LockSupport;

/** A monotonic clock; tests replace it with a simulated one. */
interface Ticker {

	long nanoTime();

	/** Waits until {@link #nanoTime()} reaches the given value; returns at once if it has. */
	void sleepUntil(long nanoTime) throws InterruptedException;

	Ticker SYSTEM = new Ticker() {
		@Override
		public long nanoTime() {
			return System.nanoTime();
		}

		@Override
		public void sleepUntil(long deadline) throws InterruptedException {
			// Parking can return early, so the clock is asked again.
			for (long wait = deadline - System.nanoTime(); wait > 0; wait = deadline - System.nanoTime()) {
				LockSupport.parkNanos(wait);
				if (Thread.interrupted()) {
					throw new InterruptedException();
				}
			}
		}
	};
}
