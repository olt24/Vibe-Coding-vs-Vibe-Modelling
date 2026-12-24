package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.List;
import java.util.Map;
import java.util.OptionalDouble;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;

/**
 * The results of SRS Table 4.3 at one moment. N is the number of generated
 * packages, and T is always the configured duration, also when the simulation
 * ended before it.
 *
 * @param expectedPackages         T ÷ g, rounded up
 * @param generatedPackages        N
 * @param completedPackages        the packages stored by the high bay
 * @param packagesPerColour        N split by colour
 * @param estimatedThroughput      expected packages per hour of T, rounded down
 * @param realThroughput           N per hour of T
 * @param estimatedTimePerPackage  T divided by the expected packages, in whole minutes, rounded down
 * @param realTimePerPackage       T divided by N, in minutes
 * @param packagesPerHour          the packages created in each simulated hour, up to that of the latest
 * @param averageLeadTimeSeconds   over the completed packages; empty while there are none
 * @param machines                 one for each machine, in process order
 * @param totalEnergyWh            the sum of the machines' energies
 * @param energyPerPackageWh       the total energy divided by N
 * @param energyPerHourWh          the energy used within each simulated hour so far
 * @param energyPerMinuteWh        the energy used within each of the latest 300 simulated minutes so far
 */
public record RunResults(long expectedPackages, int generatedPackages, int completedPackages,
		Map<PackageColor, Integer> packagesPerColour, long estimatedThroughput, double realThroughput,
		long estimatedTimePerPackage, double realTimePerPackage, List<Integer> packagesPerHour,
		OptionalDouble averageLeadTimeSeconds, List<MachineResult> machines, double totalEnergyWh,
		double energyPerPackageWh, List<Double> energyPerHourWh, List<Double> energyPerMinuteWh) {

	/**
	 * @param processedSteps      the packages the machine received, by transfer or,
	 *                            for the sorting line, by creation
	 * @param overheatingCounter  the machine's overheating events
	 */
	public record MachineResult(Machine machine, double energyWh, int processedSteps, int overheatingCounter) {
	}
}
