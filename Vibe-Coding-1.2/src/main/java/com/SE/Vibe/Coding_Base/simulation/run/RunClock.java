package com.SE.Vibe.Coding_Base.simulation.run;

import java.time.Instant;

/** The time that runs follow. Tests supply their own. */
public interface RunClock {

	/** A clock that never jumps, as {@link System#nanoTime()}; only differences mean something. */
	long nanoTime();

	/** The wall-clock time, for the times that are stored. */
	Instant now();

	static RunClock system() {
		return new RunClock() {

			@Override
			public long nanoTime() {
				return System.nanoTime();
			}

			@Override
			public Instant now() {
				return Instant.now();
			}
		};
	}
}
