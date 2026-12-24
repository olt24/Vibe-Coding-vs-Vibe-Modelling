package com.SE.Vibe.Coding_Base.simulation;

/**
 * All waiting of a slot goes through its pacer. The model calls {@link #advanceTo} with the model time (plant
 * duration plus downtime, in ms) reached after each executed transition and each recovery wait; a real pacer waits
 * until slot start + modelTime / speed, a test pacer returns at once.
 */
public interface Pacer {

	/** Waits until the model time is reached; returns false if the run was stopped meanwhile. */
	boolean advanceTo(long modelTimeMs);

	/** True once the run has been stopped; checked before every transition. */
	boolean stopped();
}
