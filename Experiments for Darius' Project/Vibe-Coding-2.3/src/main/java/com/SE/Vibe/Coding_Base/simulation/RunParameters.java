package com.SE.Vibe.Coding_Base.simulation;

/**
 * The parameters of a run (SRS Table 3.3) that the model needs. The speed modifier and the
 * verbose flag are used by the run service and the action log, not by the model itself.
 */
public record RunParameters(int speedModifier, int errorChancePercent, int nonRecoverableErrorChancePercent,
		int maxRetriesPerPackage, int errorRecoveryTimeMs, long randomSeed, int redPackagesCount,
		int bluePackagesCount, PackageOrder packageOrder, boolean verboseLog) {

	/** The defaults of the new-run form (Table 3.3): speed 1, no errors, 2 retries, 10 s recovery, COLOR_SORTED, seed 0. */
	public static RunParameters defaults(int red, int blue) {
		return new RunParameters(1, 0, 0, 2, 10_000, 0, red, blue, PackageOrder.COLOR_SORTED, false);
	}

	public RunParameters withErrors(int errorChancePercent, int nonRecoverablePercent, int maxRetries, int recoveryMs) {
		return new RunParameters(speedModifier, errorChancePercent, nonRecoverablePercent, maxRetries, recoveryMs,
				randomSeed, redPackagesCount, bluePackagesCount, packageOrder, verboseLog);
	}

	public RunParameters withOrder(PackageOrder order, long seed) {
		return new RunParameters(speedModifier, errorChancePercent, nonRecoverableErrorChancePercent,
				maxRetriesPerPackage, errorRecoveryTimeMs, seed, redPackagesCount, bluePackagesCount, order, verboseLog);
	}
}
