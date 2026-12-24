package com.SE.Vibe.Coding_Base.simulation;

import java.util.Objects;

/**
 * The parameters of a run that the model uses (SRS Table 3.3). Speed does not belong to them: it only
 * changes how long waiting takes, which is the pacer's business.
 *
 * @param errorChancePercent               chance of an error per transition, 0 to 100
 * @param nonRecoverableErrorChancePercent share of non-recoverable errors, 0 to 100
 * @param maxRetriesPerPackage             recoverable errors a workpiece survives
 * @param errorRecoveryTimeMs              downtime per recoverable error
 * @param redPackagesCount                 number of red workpieces
 * @param bluePackagesCount                number of blue workpieces
 * @param packageOrder                     order of the batch
 * @param randomSeed                       seed of every random draw
 */
public record SimulationParameters(int errorChancePercent, int nonRecoverableErrorChancePercent,
		int maxRetriesPerPackage, long errorRecoveryTimeMs, int redPackagesCount, int bluePackagesCount,
		PackageOrder packageOrder, int randomSeed) {

	public SimulationParameters {
		requireRange("errorChancePercent", errorChancePercent, 100);
		requireRange("nonRecoverableErrorChancePercent", nonRecoverableErrorChancePercent, 100);
		requireRange("maxRetriesPerPackage", maxRetriesPerPackage, Integer.MAX_VALUE);
		requireRange("errorRecoveryTimeMs", errorRecoveryTimeMs, Long.MAX_VALUE);
		requireRange("redPackagesCount", redPackagesCount, Integer.MAX_VALUE);
		requireRange("bluePackagesCount", bluePackagesCount, Integer.MAX_VALUE);
		requireRange("randomSeed", randomSeed, Integer.MAX_VALUE);
		Objects.requireNonNull(packageOrder, "packageOrder");
		long workpieces = (long) redPackagesCount + bluePackagesCount;
		if (workpieces < 1 || workpieces > Integer.MAX_VALUE) {
			throw new IllegalArgumentException("redPackagesCount + bluePackagesCount must be at least 1");
		}
	}

	private static void requireRange(String name, long value, long maximum) {
		if (value < 0 || value > maximum) {
			throw new IllegalArgumentException(name + " must be from 0 to " + maximum + ", not " + value);
		}
	}
}
