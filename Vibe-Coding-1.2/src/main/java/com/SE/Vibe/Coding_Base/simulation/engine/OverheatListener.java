package com.SE.Vibe.Coding_Base.simulation.engine;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * Told of every overheating of a run, in the order in which they happen, each once the instant it belongs
 * to is complete. It may read the engine but must not advance or stop it.
 */
@FunctionalInterface
public interface OverheatListener {

	/** @param simulatedMicros when the transfer that caused it happened */
	void overheated(Machine machine, long simulatedMicros);
}
