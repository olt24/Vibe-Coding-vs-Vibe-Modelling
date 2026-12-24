package com.SE.Vibe.Coding_Base.simulation.run;

/** Hears of every status of the runs, as {@link RunService} sets it. */
@FunctionalInterface
public interface RunListener {

	/**
	 * Called with each new status, in order: at a run's start, at every step of it, and at its end. A
	 * status that is not running is a run's end, passed on once, after its results are stored.
	 *
	 * <p>Called on the thread that runs the simulation, so it must only take note and return.
	 */
	void runStatus(RunStatus status);

	/**
	 * Called after each status of an active run, on the same thread and with the same duty, with the
	 * run's packages at that moment.
	 */
	default void runTracking(RunTracking tracking) {
	}
}
