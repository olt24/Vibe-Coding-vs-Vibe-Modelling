package com.SE.Vibe.Coding_Base.simulation.engine;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * Hears of each overheating event when it happens, on the thread that advances
 * the simulation. It must not call back into the simulation.
 */
@FunctionalInterface
public interface OverheatingListener {

	/** @param micros the simulated time of the event */
	void overheated(Machine machine, long micros);
}
