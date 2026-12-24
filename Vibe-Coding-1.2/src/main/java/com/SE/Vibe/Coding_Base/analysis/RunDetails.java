package com.SE.Vibe.Coding_Base.analysis;

import java.time.Instant;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunState;

/**
 * One stored run with its parameters and results.
 *
 * @param timeEnded null, like the duration and the results, while the run has no results
 * @param parameters as they were given at the start
 */
public record RunDetails(long id, String name, RunState state, Instant timeCreated, Instant timeEnded,
		Long durationMillis, RunParameters parameters, AnalysedResults results) {
}
