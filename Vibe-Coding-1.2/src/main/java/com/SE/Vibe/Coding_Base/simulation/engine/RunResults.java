package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.List;
import java.util.Map;
import java.util.OptionalDouble;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;

/**
 * The results of a run, SRS Table 4.3, as they are at one moment. T is always the configured duration,
 * also for a run that was stopped early. Energies are in Wh; the maps list the machines in process order.
 *
 * @param estimatedThroughput packages per hour, rounded down
 * @param realThroughput packages per hour
 * @param estimatedTimePerPackage minutes, rounded down
 * @param realTimePerPackage minutes
 * @param packagesPerHour packages created in each simulated hour, from hour 0 to that of the latest one
 * @param averageLeadTimeSeconds from creation to completion, over the completed packages; empty without one
 * @param hourlyEnergy the energy used within each simulated hour so far; the last one may be partial
 * @param minuteEnergy the same for each of the latest {@value #MINUTE_ENTRIES} minutes
 * @param processedSteps the packages each machine received, by transfer or, for SortingLine01, by creation
 * @param overheatingCounter how often each machine overheated
 */
public record RunResults(
		long expectedPackages,
		int generatedPackages,
		int completedPackages,
		long estimatedThroughput,
		double realThroughput,
		long estimatedTimePerPackage,
		double realTimePerPackage,
		List<Integer> packagesPerHour,
		Map<PackageColor, Integer> packagesPerColour,
		OptionalDouble averageLeadTimeSeconds,
		Map<Machine, Double> energyPerMachine,
		double totalEnergy,
		double energyPerPackage,
		List<Double> hourlyEnergy,
		List<Double> minuteEnergy,
		Map<Machine, Integer> processedSteps,
		Map<Machine, Integer> overheatingCounter) {

	/** How many of the latest minutes the energy per minute covers. */
	public static final int MINUTE_ENTRIES = 300;
}
