package com.SE.Vibe.Coding_Base.analysis;

import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.simulation.engine.PackageColor;

/**
 * The results of an ended run: every result of SRS Table 4.3. Completed packages, packages per colour,
 * average lead time and energy per package are worked out from the package records and the stored
 * totals each time (PLAN.md I-15); the others are stored. Energies are in Wh, throughputs in packages
 * per hour, times per package in minutes.
 *
 * @param packagesPerHour the packages created in each simulated hour, from hour 0
 * @param averageLeadTimeSeconds simulated; null if no package was completed
 * @param energyPerHourWh all machines, within each simulated hour of the run
 * @param energyPerMinuteWh the same within each of the latest 300 minutes of the run
 * @param machines the six machines in process order
 * @param mostOverheated every machine with the most overheating events, in process order; empty if none
 * overheated
 */
public record StoredResults(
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
		double totalEnergyWh,
		double energyPerPackageWh,
		List<Double> energyPerHourWh,
		List<Double> energyPerMinuteWh,
		List<MachineFigures> machines,
		List<String> mostOverheated) {

	/** Every machine with the most overheating events, or none if there were no events (PLAN.md I-18). */
	static List<String> mostOverheated(List<MachineFigures> machines) {
		int most = machines.stream().mapToInt(MachineFigures::overheatingEvents).max().orElse(0);
		return most == 0 ? List.of()
				: machines.stream().filter(machine -> machine.overheatingEvents() == most)
						.map(MachineFigures::machineName).toList();
	}
}
