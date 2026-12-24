package ftdt.sim;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * The run results of SRS Table 4.3, computed from a simulation engine. T is always the configured
 * duration of the engine, also for a run stopped early. Completed packages, packages per colour,
 * average lead time and energy per package are available here but are not stored (interpretation
 * 17); {@link #toStoredValues()} gives the values of Table 5.1.
 */
@jsweet.lang.Erased
public final class RunResults {

  private static final double MS_PER_MINUTE = 60_000.0;

  private final int expectedPackages;
  private final int generatedPackages;
  private final int completedPackages;
  private final int estimatedThroughput;
  private final double realThroughput;
  private final int estimatedTimePerPackage;
  private final double realTimePerPackage;
  private final List<Integer> packagesPerHour;
  private final int packagesRed;
  private final int packagesBlue;
  private final int packagesWhite;
  private final double averageLeadTimeSeconds;
  private final List<Double> machineEnergy;
  private final double totalEnergy;
  private final double energyPerPackage;
  private final List<Double> energySeries;
  private final List<Integer> overheatingCounters;
  private final List<Integer> processedSteps;

  private RunResults(SimulationEngine e) {
    long durationMs = e.durationMs();
    if (durationMs <= 0) {
      throw new IllegalArgumentException("a run needs a positive duration");
    }
    long gMs = e.creationIntervalMs();
    int n = e.generatedPackages();

    expectedPackages = (int) ((durationMs + gMs - 1) / gMs);
    generatedPackages = n;
    completedPackages = e.completedPackages();
    estimatedThroughput = (int) ((long) expectedPackages * 3_600_000L / durationMs);
    realThroughput = n / (durationMs / MS_PER_MINUTE / 60.0);
    estimatedTimePerPackage = (int) (durationMs / (60_000L * Math.max(expectedPackages, 1)));
    realTimePerPackage = durationMs / MS_PER_MINUTE / Math.max(n, 1);

    List<Integer> perHour = new ArrayList<>();
    for (Package p : e.packages()) {
      int hour = (int) (p.creationMs() / 3_600_000L);
      while (perHour.size() <= hour) {
        perHour.add(0);
      }
      perHour.set(hour, perHour.get(hour) + 1);
    }
    packagesPerHour = Collections.unmodifiableList(perHour);

    packagesRed = e.packagesOfColour(PackageColour.RED);
    packagesBlue = e.packagesOfColour(PackageColour.BLUE);
    packagesWhite = e.packagesOfColour(PackageColour.WHITE);

    double leadSum = 0;
    int completed = 0;
    for (Package p : e.packages()) {
      if (p.isCompleted()) {
        leadSum += (p.completionMs() - p.creationMs()) / 1000.0;
        completed++;
      }
    }
    averageLeadTimeSeconds = completed == 0 ? 0 : leadSum / completed;

    List<Double> energy = new ArrayList<>();
    List<Integer> overheating = new ArrayList<>();
    List<Integer> steps = new ArrayList<>();
    for (int i = 0; i < SimConstants.MACHINES.size(); i++) {
      energy.add(e.energyWh(i));
      overheating.add(e.overheatingCounter(i));
      steps.add(e.processedSteps(i));
    }
    machineEnergy = Collections.unmodifiableList(energy);
    overheatingCounters = Collections.unmodifiableList(overheating);
    processedSteps = Collections.unmodifiableList(steps);
    totalEnergy = e.totalEnergyWh();
    energyPerPackage = n == 0 ? 0 : totalEnergy / n;

    // per interval: differences of the cumulative values, then the partial interval up to now
    List<Double> series = new ArrayList<>();
    double previous = 0;
    for (double cumulative : e.seriesBoundaryWh()) {
      series.add(cumulative - previous);
      previous = cumulative;
    }
    long coveredMs = e.seriesBoundaryWh().size() * e.seriesIntervalMs();
    if (e.now() > coveredMs) {
      series.add(totalEnergy - previous);
    }
    energySeries = Collections.unmodifiableList(series);
  }

  /** Results of the engine as it stands now (finished or stopped). */
  public static RunResults of(SimulationEngine engine) {
    return new RunResults(engine);
  }

  public int expectedPackages() {
    return expectedPackages;
  }

  public int generatedPackages() {
    return generatedPackages;
  }

  public int completedPackages() {
    return completedPackages;
  }

  /** Packages per hour, rounded down. */
  public int estimatedThroughput() {
    return estimatedThroughput;
  }

  /** Packages per hour. */
  public double realThroughput() {
    return realThroughput;
  }

  /** Minutes, rounded down. */
  public int estimatedTimePerPackage() {
    return estimatedTimePerPackage;
  }

  /** Minutes. */
  public double realTimePerPackage() {
    return realTimePerPackage;
  }

  /** Packages created in each simulated hour up to the hour of the latest package. */
  public List<Integer> packagesPerHour() {
    return packagesPerHour;
  }

  public int packagesRed() {
    return packagesRed;
  }

  public int packagesBlue() {
    return packagesBlue;
  }

  public int packagesWhite() {
    return packagesWhite;
  }

  /** Mean of completion minus creation over completed packages, in simulated seconds. */
  public double averageLeadTimeSeconds() {
    return averageLeadTimeSeconds;
  }

  /** Energy in Wh per machine in process order. */
  public List<Double> machineEnergy() {
    return machineEnergy;
  }

  public double totalEnergy() {
    return totalEnergy;
  }

  /** Total energy divided by the generated packages, 0 if none. */
  public double energyPerPackage() {
    return energyPerPackage;
  }

  /** Energy in Wh per simulated minute (T up to 300 min) or hour; the last entry may be partial. */
  public List<Double> energySeries() {
    return energySeries;
  }

  public List<Integer> overheatingCounters() {
    return overheatingCounters;
  }

  public List<Integer> processedSteps() {
    return processedSteps;
  }

  /** The values stored for a run (SRS Table 5.1). */
  public RunResultValues toStoredValues() {
    List<RunResultValues.MachineValues> machines = new ArrayList<>();
    for (int i = 0; i < machineEnergy.size(); i++) {
      machines.add(new RunResultValues.MachineValues(machineEnergy.get(i),
          overheatingCounters.get(i), processedSteps.get(i)));
    }
    return new RunResultValues(expectedPackages, generatedPackages, estimatedThroughput,
        realThroughput, estimatedTimePerPackage, realTimePerPackage, packagesPerHour,
        totalEnergy, energySeries, machines);
  }
}
