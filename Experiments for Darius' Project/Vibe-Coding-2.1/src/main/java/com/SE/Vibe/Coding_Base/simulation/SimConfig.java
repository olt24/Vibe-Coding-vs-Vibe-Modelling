package com.SE.Vibe.Coding_Base.simulation;

import com.fasterxml.jackson.annotation.JsonInclude;

/**
 * The stored configuration of a run (SRS Table 5.1). Chances are from 0 to 1 and the recovery time is in
 * milliseconds. Every slot holds its own copy, which also names its process.
 */
public record SimConfig(Long id, int speedModifier, double errorChance, double nonRecoverableErrorChance,
		int maxRetriesPerPackage, long errorRecoveryTimeMs, int randomSeed, int redPackagesCount,
		int bluePackagesCount, PackageOrder packageOrder, boolean verboseLog,
		@JsonInclude(JsonInclude.Include.NON_NULL) String processName) {

	SimConfig withId(Long newId) {
		return new SimConfig(newId, speedModifier, errorChance, nonRecoverableErrorChance, maxRetriesPerPackage,
				errorRecoveryTimeMs, randomSeed, redPackagesCount, bluePackagesCount, packageOrder, verboseLog,
				processName);
	}

	SimConfig forProcess(String process) {
		return new SimConfig(null, speedModifier, errorChance, nonRecoverableErrorChance, maxRetriesPerPackage,
				errorRecoveryTimeMs, randomSeed, redPackagesCount, bluePackagesCount, packageOrder, verboseLog,
				process);
	}
}
