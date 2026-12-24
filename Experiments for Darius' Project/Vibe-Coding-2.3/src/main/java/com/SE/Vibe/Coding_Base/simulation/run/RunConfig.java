package com.SE.Vibe.Coding_Base.simulation.run;

import com.SE.Vibe.Coding_Base.simulation.PackageOrder;
import com.SE.Vibe.Coding_Base.simulation.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.SlotKey;
import java.util.List;

/**
 * A validated run configuration (SRS Table 3.3). {@code machineKeys} is stored exactly as sent (I-10);
 * {@code slots} are the slots of the run in line order.
 */
public record RunConfig(String name, int speed, boolean fullRun, String machineKeys, List<SlotKey> slots,
		int errorChancePercent, int nonRecoverableErrorChancePercent, int maxRetriesPerPackage, int errorRecoveryTimeSec,
		int redPackagesCount, int bluePackagesCount, PackageOrder packageOrder, long randomSeed, boolean verboseLog) {

	public RunConfig withSeed(long seed) {
		return new RunConfig(name, speed, fullRun, machineKeys, slots, errorChancePercent, nonRecoverableErrorChancePercent,
				maxRetriesPerPackage, errorRecoveryTimeSec, redPackagesCount, bluePackagesCount, packageOrder, seed, verboseLog);
	}

	/** The parameters the model needs. */
	public RunParameters toParameters() {
		return new RunParameters(speed, errorChancePercent, nonRecoverableErrorChancePercent, maxRetriesPerPackage,
				errorRecoveryTimeSec * 1000, randomSeed, redPackagesCount, bluePackagesCount, packageOrder, verboseLog);
	}
}
