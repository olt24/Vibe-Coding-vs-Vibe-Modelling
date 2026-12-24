package com.SE.Vibe.Coding_Base.analysis;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * What one machine did in a run (ANA-5). Energies are in Wh.
 *
 * @param energyShare its share of the total energy, in %
 * @param energyPerPackage its energy divided by the generated packages
 * @param processedPackages the packages it received ({@code processedSteps})
 */
public record MachineAnalysis(String machineName, double energy, double energyShare, double energyPerPackage,
		int overheatingEvents, int processedPackages) {

	/** The stored result of one machine. */
	public record Stored(double energy, int overheatingEvents, int processedPackages) {
	}

	/**
	 * The six machines in process order. A figure whose divisor is 0 is 0 (PLAN.md I-18).
	 *
	 * @param stored the result of each machine
	 */
	static List<MachineAnalysis> of(Map<Machine, Stored> stored, double totalEnergy, int generatedPackages) {
		List<MachineAnalysis> result = new ArrayList<>(stored.size());
		for (Machine machine : Machine.values()) {
			Stored of = stored.get(machine);
			result.add(new MachineAnalysis(machine.machineName(), of.energy(),
					totalEnergy == 0 ? 0 : of.energy() / totalEnergy * 100,
					generatedPackages == 0 ? 0 : of.energy() / generatedPackages, of.overheatingEvents(),
					of.processedPackages()));
		}
		return List.copyOf(result);
	}

	/**
	 * The names of the machine or all tied machines with the most overheating events, in the order given;
	 * none if no machine overheated (PLAN.md I-18).
	 */
	static List<String> mostOverheated(List<MachineAnalysis> machines) {
		int most = machines.stream().mapToInt(MachineAnalysis::overheatingEvents).max().orElse(0);
		return most == 0 ? List.of()
				: machines.stream().filter(machine -> machine.overheatingEvents() == most)
						.map(MachineAnalysis::machineName).toList();
	}
}
