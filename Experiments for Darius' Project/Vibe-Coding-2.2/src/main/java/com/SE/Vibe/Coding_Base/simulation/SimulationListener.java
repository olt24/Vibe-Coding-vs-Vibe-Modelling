package com.SE.Vibe.Coding_Base.simulation;

import com.SE.Vibe.Coding_Base.simulation.SimulationViews.Details;
import java.util.List;

/** Told about the progress of runs; the push package implements it, so the model stays independent of it. */
public interface SimulationListener {

	/** A run started, made progress or ended; {@code run} has no action logs. */
	void onRun(Details run);

	/** The whole log window of one slot. */
	void onLog(long simulationId, String slotKey, List<String> lines);
}
