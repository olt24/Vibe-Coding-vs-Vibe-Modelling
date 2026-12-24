package com.SE.Vibe.Coding_Base.simulation;

/**
 * The content of an exported run configuration (SRS SIM-8): exactly the keys of Table 3.3, chances as
 * integer percentages and the recovery time in seconds.
 */
public record RunConfigurationFile(String simulationName, int simulationSpeed, boolean allMachines,
		String machineKeys, int errorChancePercent, int nonRecoverableErrorChancePercent, int maxRetriesPerPackage,
		int errorRecoveryTimeSec, int redPackagesCount, int bluePackagesCount, PackageOrder packageOrder,
		int randomSeed, boolean verboseLog) {

	static RunConfigurationFile of(SimulationRequest request) {
		return new RunConfigurationFile(request.simulationName(), request.simulationSpeed(), request.allMachines(),
				request.machineKeys(), request.errorChancePercent(), request.nonRecoverableErrorChancePercent(),
				request.maxRetriesPerPackage(), request.errorRecoveryTimeSec(), request.redPackagesCount(),
				request.bluePackagesCount(), request.packageOrder(), request.randomSeed(), request.verboseLog());
	}

	/** The run's name with every character that file names must not hold replaced. */
	static String fileName(String runName) {
		return runName.replaceAll("[\\\\/:*?\"<>|\\p{Cc}]", "_") + ".json";
	}
}
