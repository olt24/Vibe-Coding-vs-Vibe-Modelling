package com.SE.Vibe.Coding_Base.simulation;

/**
 * Takes all waiting of a slot, so the model itself knows no clock. Times are model times of the slot: plant
 * duration plus downtime since its start. Being absolute, they let a real pacer wait without drift.
 */
public interface Pacer {

	/** Whether the run is to stop; asked before every transition. */
	boolean stopRequested();

	/**
	 * Waits until the slot may reach the given model time.
	 *
	 * @return false if the run was stopped before that
	 */
	boolean waitUntil(long modelTimeMs) throws InterruptedException;
}
