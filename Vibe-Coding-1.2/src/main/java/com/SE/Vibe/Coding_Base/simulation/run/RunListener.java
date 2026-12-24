package com.SE.Vibe.Coding_Base.simulation.run;

/** Told when a run is over. It is called on the run thread, so it must return at once. */
@FunctionalInterface
public interface RunListener {

	/**
	 * Called once for every run that started, after it has stopped being the active run, however it
	 * ended.
	 *
	 * @param resultsStored whether the run's results are now in the database
	 */
	void runOver(long runId, boolean resultsStored);
}
