package com.SE.Vibe.Coding_Base.persistence;

import java.math.BigDecimal;
import java.time.Instant;

/**
 * A stored run as the list shows it (SRS ANA-1).
 *
 * @param durationMillis     the real duration, or null while its end is not stored
 * @param changedMultipliers the machines with a power multiplier other than 1.0
 */
public record RunSummary(long id, String name, RunState state, Instant timeStarted, Long durationMillis,
		int speedMultiplier, BigDecimal packageGenerationInterval, int changedMultipliers) {
}
