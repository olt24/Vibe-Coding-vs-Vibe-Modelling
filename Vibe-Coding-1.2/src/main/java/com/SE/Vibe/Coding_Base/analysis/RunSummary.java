package com.SE.Vibe.Coding_Base.analysis;

import java.math.BigDecimal;
import java.time.Instant;

import com.SE.Vibe.Coding_Base.simulation.run.RunState;

/**
 * A stored run as the run list shows it (ANA-1).
 *
 * @param timeCreated when it was started
 * @param durationMillis how long it really took, or null while it has no results
 * @param adjustedMachines how many machines have a speed multiplier m other than 1.0
 */
public record RunSummary(long id, String name, RunState state, Instant timeCreated, Long durationMillis,
		int speedMultiplier, BigDecimal packageGenerationInterval, int adjustedMachines) {
}
