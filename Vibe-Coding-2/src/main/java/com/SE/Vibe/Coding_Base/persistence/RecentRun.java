package com.SE.Vibe.Coding_Base.persistence;

import java.time.Instant;

/**
 * A recent run as the comparison shows it (SRS ANA-2). While its end is not
 * stored, the duration and everything after it are null.
 *
 * @param packagesPerHour   N ÷ (T ÷ 60) (PLAN.md I-16)
 * @param differencePercent (generated − expected) ÷ expected × 100
 */
public record RecentRun(long id, String name, RunState state, Instant timeStarted, Long durationMillis,
		Double packagesPerHour, Double totalEnergyWh, Long expectedPackages, Long generatedPackages,
		Double differencePercent) {
}
