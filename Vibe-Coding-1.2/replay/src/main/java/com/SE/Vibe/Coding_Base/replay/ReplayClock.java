package com.SE.Vibe.Coding_Base.replay;

import java.util.concurrent.locks.LockSupport;

/** The monotonic time the replay's timetable runs on. Tests use a clock that does not really wait. */
public interface ReplayClock {

	long nanoTime();

	/** Returns at once if the time has already passed. */
	void sleepUntil(long nanoTime) throws InterruptedException;

	static ReplayClock system() {
		return new ReplayClock() {

			@Override
			public long nanoTime() {
				return System.nanoTime();
			}

			@Override
			public void sleepUntil(long nanoTime) throws InterruptedException {
				for (long left = nanoTime - System.nanoTime(); left > 0; left = nanoTime - System.nanoTime()) {
					LockSupport.parkNanos(left);
					if (Thread.interrupted()) {
						throw new InterruptedException();
					}
				}
			}
		};
	}
}
