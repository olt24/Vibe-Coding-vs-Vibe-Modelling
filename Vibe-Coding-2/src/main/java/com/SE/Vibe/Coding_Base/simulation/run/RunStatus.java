package com.SE.Vibe.Coding_Base.simulation.run;

import java.util.List;

/**
 * The progress of the active run, or of the last one that has ended. Before the
 * first run since the backend started, every value but {@code running} is null.
 * All values are of the same simulated time.
 *
 * @param running  whether a run is active, which includes storing its end
 * @param machines the six simulated machines in process order
 */
public record RunStatus(boolean running, Long runId, RunParameters parameters, Double elapsedSimulatedSeconds,
		Double totalSimulatedSeconds, Double percentDone, Long expectedPackages, Integer generatedPackages,
		Integer completedPackages, Integer overheatingEvents, List<RunMachine> machines) {

	static final RunStatus NONE = new RunStatus(false, null, null, null, null, null, null, null, null, null, null);
}
