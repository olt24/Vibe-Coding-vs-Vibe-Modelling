package ftdt.sim;

import ftdt.Colour;
import ftdt.ingest.MachineCatalog;
import jsweet.lang.Erased;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;

/**
 * The results of a run as defined in SRS Table 4.3, whether it is active, has reached its end or was
 * stopped. Rates and expected packages always use the configured duration T. Times per package are in
 * simulated minutes, throughputs in packages per hour, energies in Wh.
 *
 * @param packagesPerHour     the packages created in each simulated hour up to that of the latest one
 * @param energySeries        the energy of each simulated hour of the run
 * @param energySeriesMinutes the energy of each of the most recent 300 simulated minutes
 * @param machines            one entry per machine, in process order
 */
@Erased
public record RunResults(
    int expectedPackages,
    int generatedPackages,
    int completedPackages,
    int estimatedThroughput,
    double realThroughput,
    int estimatedTimePerPackage,
    double realTimePerPackage,
    List<Integer> packagesPerHour,
    Map<Colour, Integer> packagesPerColour,
    double averageLeadTimeSeconds,
    double totalEnergy,
    double energyPerPackage,
    List<Double> energySeries,
    List<Double> energySeriesMinutes,
    List<MachineTotals> machines) {

  private static final long MINUTE = 60_000;
  private static final long HOUR = 60 * MINUTE;

  /** The results of the run as far as the engine has simulated it. */
  public static RunResults of(SimulationEngine engine) {
    long duration = engine.duration();
    long interval = engine.creationInterval();
    // whole numbers, so that quotients that come out even are not rounded wrongly
    long expected = (duration + interval - 1) / interval;
    int generated = engine.packages().size();
    double total = engine.totalEnergyWh();

    List<MachineTotals> machines = new ArrayList<>();
    for (String machine : MachineCatalog.machineNames()) {
      machines.add(new MachineTotals(machine, engine.energyWh(machine), engine.overheatingCounter(machine),
          engine.processedSteps(machine)));
    }

    return new RunResults(
        Math.toIntExact(expected),
        generated,
        engine.completedPackages(),
        Math.toIntExact(expected * HOUR / duration),
        (double) generated * HOUR / duration,
        Math.toIntExact(duration / (Math.max(expected, 1) * MINUTE)),
        (double) duration / MINUTE / Math.max(generated, 1),
        perHour(engine.packages()),
        engine.packagesPerColour(),
        engine.packages().stream()
            .filter(Package::isCompleted)
            .mapToLong(p -> p.completionTime().getAsLong() - p.creationTime())
            .average()
            .orElse(0) / 1000,
        total,
        generated == 0 ? 0 : total / generated,
        engine.energySeriesPerHour(),
        engine.energySeriesPerRecentMinute(),
        List.copyOf(machines));
  }

  /** The part of the results that is stored with the run (SRS Table 5.1). */
  public RunTotals totals() {
    return new RunTotals(expectedPackages, generatedPackages, estimatedThroughput, realThroughput,
        estimatedTimePerPackage, realTimePerPackage, packagesPerHour, totalEnergy, energySeries,
        energySeriesMinutes, machines);
  }

  private static List<Integer> perHour(List<Package> packages) {
    if (packages.isEmpty()) {
      return List.of();
    }
    // packages are in the order of their creation
    int[] counts = new int[Math.toIntExact(packages.get(packages.size() - 1).creationTime() / HOUR) + 1];
    for (Package p : packages) {
      counts[(int) (p.creationTime() / HOUR)]++;
    }
    return Arrays.stream(counts).boxed().toList();
  }
}
