package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.List;
import java.util.Map;
import java.util.OptionalDouble;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * The results of SRS Table 4.3 at one moment. T is the configured duration, also for a run ended early.
 * Energies are in Wh, throughputs in packages per hour. The maps hold every machine, in process order,
 * or every colour.
 *
 * @param estimatedTimePerPackage in minutes
 * @param realTimePerPackage in minutes
 * @param packagesPerHour the packages created in each simulated hour, up to that of the latest package
 * @param averageLeadTimeSeconds over the completed packages; empty if there is none
 * @param energyPerHourWh all machines, in each simulated hour of the run so far; an entry holds only the
 * energy of its own hour
 * @param energyPerMinuteWh the same for each of the latest 300 simulated minutes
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
		Map<Machine, Double> energyPerMachineWh,
		double totalEnergyWh,
		double energyPerPackageWh,
		List<Double> energyPerHourWh,
		List<Double> energyPerMinuteWh,
		Map<Machine, Integer> overheatingEvents,
		Map<Machine, Integer> processedSteps) {
}
