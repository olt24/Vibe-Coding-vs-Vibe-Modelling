package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;

/**
 * A checked request for a run, with the names of SRS Table 3.3.
 *
 * @param machineKeys the slot keys exactly as sent
 * @param slots       the slots of the run, in line order
 * @param randomSeed  0 for a seed to be drawn
 */
public record SimulationRequest(String simulationName, int simulationSpeed, boolean allMachines, String machineKeys,
		List<SlotType> slots, int errorChancePercent, int nonRecoverableErrorChancePercent, int maxRetriesPerPackage,
		int errorRecoveryTimeSec, int redPackagesCount, int bluePackagesCount, PackageOrder packageOrder,
		int randomSeed, boolean verboseLog) {

	/** The model's parameters, with the seed the run actually uses. */
	SimulationParameters parameters(int seed) {
		return new SimulationParameters(errorChancePercent, nonRecoverableErrorChancePercent, maxRetriesPerPackage,
				errorRecoveryTimeSec * 1_000L, redPackagesCount, bluePackagesCount, packageOrder, seed);
	}
}
