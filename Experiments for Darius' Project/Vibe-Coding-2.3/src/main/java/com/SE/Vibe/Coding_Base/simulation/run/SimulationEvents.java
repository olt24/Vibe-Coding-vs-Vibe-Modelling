package com.SE.Vibe.Coding_Base.simulation.run;

import java.util.List;
import java.util.function.Supplier;

/** Told about changes of runs and logs, so that they can be pushed to the UIs (no push code in this package). */
public interface SimulationEvents {

	SimulationEvents NONE = new SimulationEvents() {
	};

	/** A run started, made progress, or one of its slots or the run itself ended. */
	default void runChanged(long simulationId) {
	}

	/**
	 * A slot's log has new lines. The window is given as a supplier so that the receiver reads it at the moment
	 * it sends, which keeps the sent windows in order even when several threads report at the same time.
	 */
	default void logChanged(long simulationId, long simMachineId, String slotKey, Supplier<List<String>> window) {
	}
}
