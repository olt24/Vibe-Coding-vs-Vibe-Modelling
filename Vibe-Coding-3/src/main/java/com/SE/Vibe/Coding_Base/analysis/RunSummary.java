package com.SE.Vibe.Coding_Base.analysis;

import java.math.BigDecimal;
import java.time.Instant;

/**
 * A run as a list shows it (SRS ANA-1).
 *
 * @param durationMillis real time; null unless the run has ended
 * @param packageGenerationInterval g
 * @param changedMachines how many machine multipliers are not 1.0
 */
public record RunSummary(
		long id,
		String name,
		RunState status,
		Instant timeStarted,
		Long durationMillis,
		int speedMultiplier,
		BigDecimal packageGenerationInterval,
		int changedMachines) {
}
