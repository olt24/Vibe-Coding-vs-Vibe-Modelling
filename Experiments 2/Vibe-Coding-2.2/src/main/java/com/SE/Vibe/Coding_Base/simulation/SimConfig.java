package com.SE.Vibe.Coding_Base.simulation;

/**
 * The parameters of a run (Table 3.3) as the model needs them. {@code randomSeed} is the final seed: the run service
 * draws a new one for the user's seed 0 before it gets here. Every slot works with its own copy.
 */
public record SimConfig(int speedModifier, int errorChancePercent, int nonRecoverableErrorChancePercent,
		int maxRetriesPerPackage, int errorRecoveryTimeSec, int redPackagesCount, int bluePackagesCount,
		PackageOrder packageOrder, long randomSeed, boolean verboseLog) {

	/** The defaults of Table 3.3. */
	public static SimConfig defaults() {
		return new SimConfig(1, 0, 0, 2, 10, 1, 1, PackageOrder.COLOR_SORTED, 0, false);
	}

	public SimConfig withSpeed(int speed) {
		return new SimConfig(speed, errorChancePercent, nonRecoverableErrorChancePercent, maxRetriesPerPackage,
				errorRecoveryTimeSec, redPackagesCount, bluePackagesCount, packageOrder, randomSeed, verboseLog);
	}

	public SimConfig withErrors(int errorPercent, int nonRecoverablePercent) {
		return new SimConfig(speedModifier, errorPercent, nonRecoverablePercent, maxRetriesPerPackage,
				errorRecoveryTimeSec, redPackagesCount, bluePackagesCount, packageOrder, randomSeed, verboseLog);
	}

	public SimConfig withRetries(int maxRetries, int recoverySec) {
		return new SimConfig(speedModifier, errorChancePercent, nonRecoverableErrorChancePercent, maxRetries,
				recoverySec, redPackagesCount, bluePackagesCount, packageOrder, randomSeed, verboseLog);
	}

	public SimConfig withWorkpieces(int red, int blue) {
		return new SimConfig(speedModifier, errorChancePercent, nonRecoverableErrorChancePercent, maxRetriesPerPackage,
				errorRecoveryTimeSec, red, blue, packageOrder, randomSeed, verboseLog);
	}

	public SimConfig withOrder(PackageOrder order) {
		return new SimConfig(speedModifier, errorChancePercent, nonRecoverableErrorChancePercent, maxRetriesPerPackage,
				errorRecoveryTimeSec, redPackagesCount, bluePackagesCount, order, randomSeed, verboseLog);
	}

	public SimConfig withSeed(long seed) {
		return new SimConfig(speedModifier, errorChancePercent, nonRecoverableErrorChancePercent, maxRetriesPerPackage,
				errorRecoveryTimeSec, redPackagesCount, bluePackagesCount, packageOrder, seed, verboseLog);
	}

	public SimConfig withVerbose(boolean verbose) {
		return new SimConfig(speedModifier, errorChancePercent, nonRecoverableErrorChancePercent, maxRetriesPerPackage,
				errorRecoveryTimeSec, redPackagesCount, bluePackagesCount, packageOrder, randomSeed, verbose);
	}
}
