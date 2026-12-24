package com.SE.Vibe.Coding_Base.simulation.run;

import java.util.function.LongConsumer;

/** What others may follow of the runs, without a way to start or stop one. */
public interface RunFeed {

	/** @return the progress of the active or last run; never waits */
	RunStatus status();

	/** @return the packages of the active run as last updated, all of one moment; never waits */
	RunTracking tracking();

	/**
	 * Adds a listener that is given the ID of each run once its end is stored.
	 * {@link #status()} then already shows the end. It is called on the thread
	 * that advances the runs, so it must return at once.
	 */
	void addEndListener(LongConsumer listener);
}
