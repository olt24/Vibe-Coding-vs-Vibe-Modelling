package com.SE.Vibe.Coding_Base.analysis;

import java.math.BigDecimal;
import java.time.Instant;

/**
 * A run as the comparison shows it (SRS ANA-2): what a list shows, and the results compared. Every
 * result is null while the run has none.
 *
 * @param packagesPerHour generated packages ÷ (T ÷ 60) (PLAN.md I-16)
 * @param differencePercent (generated − expected) ÷ expected × 100
 */
public record RecentRun(
		long id,
		String name,
		RunState status,
		Instant timeStarted,
		Long durationMillis,
		int speedMultiplier,
		BigDecimal packageGenerationInterval,
		int changedMachines,
		Double packagesPerHour,
		Double totalEnergyWh,
		Long expectedPackages,
		Integer generatedPackages,
		Double differencePercent) {
}
