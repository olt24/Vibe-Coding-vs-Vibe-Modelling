package com.SE.Vibe.Coding_Base.simulation;

/** All waiting of a slot goes through this interface, so the model itself never sleeps. */
public interface Pacer {

	/**
	 * Waits until the slot's model clock (plant time plus downtime) has reached the given
	 * value, scaled by the run's speed.
	 *
	 * @return false if the run was stopped while waiting, true otherwise
	 */
	boolean awaitModelTime(long modelMillis);
}
