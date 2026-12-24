package com.SE.Vibe.Coding_Base.analysis;

/**
 * What one machine did in an ended run (SRS ANA-5).
 *
 * @param energySharePercent of the energy of all six; 0 if that is 0 (PLAN.md I-18)
 * @param energyPerPackageWh per generated package; 0 if there is none
 * @param processedPackages the packages it received (SRS {@code processedSteps})
 */
public record MachineFigures(
		String machineName,
		double energyWh,
		double energySharePercent,
		double energyPerPackageWh,
		int overheatingEvents,
		int processedPackages) {

	static MachineFigures of(String machineName, double energyWh, double totalEnergyWh, int generatedPackages,
			int overheatingEvents, int processedPackages) {
		return new MachineFigures(machineName, energyWh, totalEnergyWh == 0 ? 0 : 100 * energyWh / totalEnergyWh,
				generatedPackages == 0 ? 0 : energyWh / generatedPackages, overheatingEvents, processedPackages);
	}
}
