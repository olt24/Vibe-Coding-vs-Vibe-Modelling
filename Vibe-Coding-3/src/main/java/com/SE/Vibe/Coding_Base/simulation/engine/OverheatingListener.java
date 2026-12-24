package com.SE.Vibe.Coding_Base.simulation.engine;

import com.SE.Vibe.Coding_Base.twin.Machine;

/** Hears of each overheating event of a simulated line (SRS MOD-6). */
@FunctionalInterface
public interface OverheatingListener {

	/**
	 * A machine overheated. Called on the thread that advances the engine, in the order of the events, once
	 * everything at that instant has happened. It may read the engine but must not advance or end it.
	 *
	 * @param atMicros the simulated time, in microseconds from the start of the run
	 */
	void overheated(Machine machine, long atMicros);
}
