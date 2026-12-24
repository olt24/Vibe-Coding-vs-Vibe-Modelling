package com.SE.Vibe.Coding_Base.persistence;

import java.time.Instant;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;

/**
 * One stored run with the parameters it was started with.
 *
 * @param timeEnded null while its end is not stored, as are the real duration and the results
 */
public record StoredRun(long id, String name, RunState state, Instant timeStarted, Instant timeEnded,
		Long durationMillis, RunParameters parameters, RunReport results) {
}
