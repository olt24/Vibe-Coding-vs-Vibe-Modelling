package com.SE.Vibe.Coding_Base.replay;

import java.util.concurrent.TimeUnit;

/** A monotonic clock, replaceable in tests. */
interface Ticker {

	Ticker SYSTEM = new Ticker() {

		@Override
		public long nanoTime() {
			return System.nanoTime();
		}

		@Override
		public void sleep(long nanos) throws InterruptedException {
			TimeUnit.NANOSECONDS.sleep(nanos);
		}
	};

	long nanoTime();

	void sleep(long nanos) throws InterruptedException;
}
