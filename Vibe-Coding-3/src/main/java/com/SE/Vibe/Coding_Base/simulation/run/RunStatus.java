package com.SE.Vibe.Coding_Base.simulation.run;

import java.util.List;

/**
 * What can be told of a run at one moment: of the active one, or else of the one that ended last. Times
 * are simulated, in seconds. Before the first run of a backend everything but {@code running} is null.
 *
 * @param running whether the run is flagged as running: from its start until its end is stored
 * @param machines the six simulated twins in process order, at the same moment as the other values
 */
public record RunStatus(
		boolean running,
		Long runId,
		RunParameters.View parameters,
		Double elapsedSimulatedSeconds,
		Long totalSimulatedSeconds,
		Double percentageDone,
		Long expectedPackages,
		Integer generatedPackages,
		Integer completedPackages,
		Integer overheatingEvents,
		List<SimulatedMachine> machines) {

	/** The status before the first run of a backend. */
	public static final RunStatus NO_RUN = new RunStatus(false, null, null, null, null, null, null, null, null, null,
			null);
}
