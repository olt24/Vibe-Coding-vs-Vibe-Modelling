package com.SE.Vibe.Coding_Base.analysis;

import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.PackageColor;

/**
 * The results of an ended run, every one of SRS Table 4.3, with the analysis per machine. Energies are in
 * Wh. Completed packages, packages per colour, average lead time and energy per package are not stored:
 * they are worked out from the stored packages and totals whenever the run is read (PLAN.md I-15).
 *
 * @param estimatedThroughput packages per hour, rounded down
 * @param realThroughput packages per hour
 * @param estimatedTimePerPackage minutes, rounded down
 * @param realTimePerPackage minutes
 * @param packagesPerHour packages created in each simulated hour, from hour 0 to that of the latest one
 * @param averageLeadTimeSeconds from creation to completion over the completed packages; null without one
 * @param hourlyEnergy the energy used within each simulated hour; the last one may be partial
 * @param minuteEnergy the same for each of the latest 300 minutes
 * @param machines the six in process order
 * @param mostOverheated the machine or tied machines with the most overheating events; empty if none had any
 */
public record AnalysedResults(
		long expectedPackages,
		int generatedPackages,
		int completedPackages,
		long estimatedThroughput,
		double realThroughput,
		long estimatedTimePerPackage,
		double realTimePerPackage,
		List<Integer> packagesPerHour,
		Map<PackageColor, Integer> packagesPerColour,
		Double averageLeadTimeSeconds,
		double totalEnergy,
		double energyPerPackage,
		List<Double> hourlyEnergy,
		List<Double> minuteEnergy,
		List<MachineAnalysis> machines,
		List<String> mostOverheated) {
}
