package com.SE.Vibe.Coding_Base.analysis;

import java.time.Instant;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;

/**
 * One stored run with its parameters and, once it has ended, its results.
 *
 * @param timeEnded null unless the run has ended, as is {@code durationMillis}
 * @param parameters as they were sent at the start
 * @param results null unless the run has ended
 */
public record RunDetails(
		long id,
		String name,
		RunState status,
		Instant timeStarted,
		Instant timeEnded,
		Long durationMillis,
		RunParameters.View parameters,
		StoredResults results) {
}
