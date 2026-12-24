package com.SE.Vibe.Coding_Base.persistence;

import java.util.Arrays;
import java.util.Collections;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;

/**
 * The results of an ended run (SRS Table 4.3), as they are shown. What Table 5.1
 * stores is taken as it is; completed packages, packages per colour, average lead
 * time and energy per package come from the package records and the stored totals
 * (PLAN.md I-15).
 *
 * @param averageLeadTimeSeconds over the completed packages, or null while there are none
 * @param energyPerHourWh        the energy used within each simulated hour
 * @param energyPerMinuteWh      the energy used within each of the latest 300 simulated minutes
 * @param machines               one for each machine, in process order
 * @param mostOverheated         every machine with the most overheating events, in process
 *                               order; empty if none overheated (PLAN.md I-18)
 */
public record RunReport(long expectedPackages, long generatedPackages, long completedPackages,
		Map<PackageColor, Long> packagesPerColour, long estimatedThroughput, double realThroughput,
		long estimatedTimePerPackage, double realTimePerPackage, List<Integer> packagesPerHour,
		Double averageLeadTimeSeconds, double totalEnergyWh, double energyPerPackageWh,
		List<Double> energyPerHourWh, List<Double> energyPerMinuteWh, List<MachineReport> machines,
		List<String> mostOverheated) {

	/** The results that are stored with a run itself. */
	record Stored(long expectedPackages, long generatedPackages, long estimatedThroughput, double realThroughput,
			long estimatedTimePerPackage, double realTimePerPackage, List<Integer> packagesPerHour,
			double totalEnergyWh, List<Double> energyPerHourWh, List<Double> energyPerMinuteWh) {
	}

	/** What is stored of one machine of a run. */
	record StoredMachine(String machineName, double energyWh, int overheatingCounter, long processedSteps) {
	}

	/**
	 * The package records of a run of one colour, added up.
	 *
	 * @param leadMicros the lead times of the completed ones, in simulated microseconds
	 */
	record ColourTotals(PackageColor colour, long packages, long completed, long leadMicros) {
	}

	/**
	 * @param energySharePercent of the total energy
	 * @param energyPerPackageWh per generated package
	 */
	public record MachineReport(String machineName, double energyWh, double energySharePercent,
			double energyPerPackageWh, int overheatingCounter, long processedSteps) {
	}

	/** @param colours the totals of the colours that have packages */
	static RunReport of(Stored stored, List<StoredMachine> machines, List<ColourTotals> colours) {
		Map<PackageColor, Long> perColour = new EnumMap<>(PackageColor.class);
		for (PackageColor colour : PackageColor.values()) {
			perColour.put(colour, 0L);
		}
		long completed = 0;
		long leadMicros = 0;
		for (ColourTotals totals : colours) {
			perColour.put(totals.colour(), totals.packages());
			completed += totals.completed();
			leadMicros += totals.leadMicros();
		}

		Map<String, StoredMachine> byName = machines.stream()
				.collect(Collectors.toMap(StoredMachine::machineName, Function.identity()));
		List<MachineReport> reports = Arrays.stream(Machine.values())
				.map(machine -> byName.get(machine.machineName()))
				.map(machine -> new MachineReport(machine.machineName(), machine.energyWh(),
						divided(100 * machine.energyWh(), stored.totalEnergyWh()),
						divided(machine.energyWh(), stored.generatedPackages()), machine.overheatingCounter(),
						machine.processedSteps()))
				.toList();
		int most = reports.stream().mapToInt(MachineReport::overheatingCounter).max().orElse(0);
		List<String> mostOverheated = reports.stream()
				.filter(machine -> most > 0 && machine.overheatingCounter() == most)
				.map(MachineReport::machineName)
				.toList();

		return new RunReport(stored.expectedPackages(), stored.generatedPackages(), completed,
				Collections.unmodifiableMap(perColour), stored.estimatedThroughput(), stored.realThroughput(),
				stored.estimatedTimePerPackage(), stored.realTimePerPackage(), stored.packagesPerHour(),
				completed == 0 ? null : leadMicros / 1e6 / completed, stored.totalEnergyWh(),
				divided(stored.totalEnergyWh(), stored.generatedPackages()), stored.energyPerHourWh(),
				stored.energyPerMinuteWh(), reports, mostOverheated);
	}

	/** @return the quotient, or 0 if the divisor is 0 (PLAN.md I-18) */
	private static double divided(double dividend, double divisor) {
		return divisor == 0 ? 0 : dividend / divisor;
	}
}
