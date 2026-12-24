package com.SE.Vibe.Coding_Base.analysis;

import java.time.Instant;

import com.SE.Vibe.Coding_Base.simulation.run.RunState;

/**
 * A stored run with the figures by which the most recent ones are compared (ANA-2). The results are null
 * for a run that has none.
 *
 * @param packagesPerHour the generated packages over the whole configured duration (PLAN.md I-16)
 * @param totalEnergy in Wh
 * @param differencePercent (generated − expected) ÷ expected × 100
 */
public record RecentRun(long id, String name, RunState state, Instant timeCreated, Long durationMillis,
		Double packagesPerHour, Double totalEnergy, Long expectedPackages, Integer generatedPackages,
		Double differencePercent) {
}
