package com.SE.Vibe.Coding_Base.simulation.run;

import com.SE.Vibe.Coding_Base.simulation.engine.Progress;

/**
 * The active run and how far it has come, the body of {@code GET /api/simulation}. Without an active
 * run, {@code running} is false and everything else is null.
 *
 * @param percentage of the simulated duration, from 0 to 100
 */
public record RunStatus(boolean running, Long runId, RunParameters parameters, Double elapsedSimulatedSeconds,
		Long totalSimulatedSeconds, Double percentage, Long expectedPackages, Integer generatedPackages,
		Integer completedPackages, Integer overheatingEvents) {

	static RunStatus idle() {
		return new RunStatus(false, null, null, null, null, null, null, null, null, null);
	}

	static RunStatus of(long runId, RunParameters parameters, Progress progress) {
		long totalSeconds = parameters.durationMinutes() * 60L;
		double elapsedSeconds = progress.timeMicros() / 1e6;
		return new RunStatus(true, runId, parameters, elapsedSeconds, totalSeconds,
				100 * elapsedSeconds / totalSeconds, progress.expectedPackages(), progress.generatedPackages(),
				progress.completedPackages(), progress.overheatingEvents());
	}
}
