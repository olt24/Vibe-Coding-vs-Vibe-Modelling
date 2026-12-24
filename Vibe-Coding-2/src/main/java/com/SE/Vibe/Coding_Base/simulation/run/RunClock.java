package com.SE.Vibe.Coding_Base.simulation.run;

import java.time.Instant;

/** The time that runs pass in; tests replace it. */
public interface RunClock {

	/** @return nanoseconds from an arbitrary start; it is never set back */
	long nanoTime();

	/** @return the time of day, for what is stored */
	Instant now();

	RunClock SYSTEM = new RunClock() {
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
