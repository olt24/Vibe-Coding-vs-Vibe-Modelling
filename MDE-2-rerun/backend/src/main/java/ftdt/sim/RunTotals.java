package ftdt.sim;

import jsweet.lang.Erased;

import java.util.List;

/**
 * The results of a run that are stored (SRS Tables 4.3 and 5.1). Energies are in Wh, times per
 * package in simulated minutes, throughputs in packages per hour.
 *
 * @param energySeries        the energy of each simulated hour of the run
 * @param energySeriesMinutes the energy of each of the most recent 300 simulated minutes
 * @param machines            exactly one entry per machine
 */
@Erased
public record RunTotals(
    int expectedPackages,
    int generatedPackages,
    int estimatedThroughput,
    double realThroughput,
    int estimatedTimePerPackage,
    double realTimePerPackage,
    List<Integer> packagesPerHour,
    double totalEnergy,
    List<Double> energySeries,
    List<Double> energySeriesMinutes,
    List<MachineTotals> machines) {
}
