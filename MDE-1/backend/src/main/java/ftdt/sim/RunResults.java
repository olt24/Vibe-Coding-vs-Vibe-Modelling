/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * The results of a finished or stopped run according to SRS Table 4.3, computed once from the
 * engine. T is always the configured duration in minutes, also for a run stopped early; what has
 * happened so far (packages, energy, heat) is read from the engine.
 *
 * <p>The energy series is one list: per simulated minute if T is at most 300 minutes, per hour
 * otherwise, the final partial interval counting as one entry (interpretation 8 of the plan; a
 * literal reading of Table 4.3 would give an hourly series for the whole run and a per-minute
 * series for the latest 300 minutes).
 *
 * <p>Only the values of SRS Table 5.1 are part of {@link #toOutcome()}; completed packages,
 * packages per colour, average lead time and energy per package stay available here for the
 * live statistics (interpretation 17).
 */
@jsweet.lang.Erased
public final class RunResults {

  private static final long HOUR_MS = 3_600_000L;
  /** Runs up to this duration get an energy series per minute, longer ones per hour. */
  private static final int MINUTE_SERIES_LIMIT = 300;

  private final int configuredMinutes;
  private final int expectedPackages;
  private final int generatedPackages;
  private final int completedPackages;
  private final int estimatedThroughput;
  private final double realThroughput;
  private final int estimatedTimePerPackage;
  private final double realTimePerPackage;
  private final List<Integer> packagesPerHour;
  private final int[] packagesPerColour;
  private final double averageLeadTimeSeconds;
  private final List<String> machineNames;
  private final List<Double> energyPerMachine;
  private final double totalEnergy;
  private final double energyPerPackage;
  private final List<Double> energySeries;
  private final List<Integer> overheatingCounters;
  private final List<Integer> processedSteps;

  private RunResults(SimulationEngine engine, int configuredMinutes, double g) {
    this.configuredMinutes = configuredMinutes;
    this.expectedPackages = (int) Math.ceil(configuredMinutes / g - 1e-9);
    this.generatedPackages = engine.getGeneratedPackages();
    this.completedPackages = engine.getCompletedPackages();
    this.estimatedThroughput =
        (int) (((long) expectedPackages * 60L) / configuredMinutes);
    this.realThroughput = generatedPackages * 60.0 / configuredMinutes;
    this.estimatedTimePerPackage = configuredMinutes / Math.max(expectedPackages, 1);
    this.realTimePerPackage = configuredMinutes / (double) Math.max(generatedPackages, 1);

    this.packagesPerHour = Collections.unmodifiableList(packagesPerHour(engine));
    this.packagesPerColour = new int[PackageColour.values().length];
    double leadMs = 0;
    int completed = 0;
    for (LinePackage candidate : engine.getPackages()) {
      packagesPerColour[candidate.getColour().ordinal()]++;
      if (candidate.isCompleted()) {
        leadMs += candidate.getCompletionMs() - candidate.getCreationMs();
        completed++;
      }
    }
    this.averageLeadTimeSeconds = completed == 0 ? 0.0 : leadMs / completed / 1000.0;

    List<String> names = new ArrayList<>();
    List<Double> energies = new ArrayList<>();
    List<Integer> overheating = new ArrayList<>();
    List<Integer> steps = new ArrayList<>();
    for (int i = 0; i < engine.getMachineCount(); i++) {
      names.add(engine.getMachineName(i));
      energies.add(engine.getEnergyWh(i));
      overheating.add(engine.getOverheatingCount(i));
      steps.add(engine.getProcessedSteps(i));
    }
    this.machineNames = Collections.unmodifiableList(names);
    this.energyPerMachine = Collections.unmodifiableList(energies);
    this.overheatingCounters = Collections.unmodifiableList(overheating);
    this.processedSteps = Collections.unmodifiableList(steps);
    this.totalEnergy = engine.getTotalEnergyWh();
    this.energyPerPackage = generatedPackages == 0 ? 0.0 : totalEnergy / generatedPackages;
    this.energySeries = Collections.unmodifiableList(energySeries(engine, configuredMinutes));
  }

  /**
   * Computes the results of the run in the engine.
   *
   * @param engine the engine of a finished or stopped run
   * @param configuredMinutes T, the configured duration in whole minutes, at least 1
   * @param packageGenerationIntervalMinutes g in minutes, positive
   * @throws IllegalArgumentException if an argument is not valid
   */
  public static RunResults of(SimulationEngine engine, int configuredMinutes,
      double packageGenerationIntervalMinutes) {
    if (engine == null) {
      throw new IllegalArgumentException("An engine is required");
    }
    if (configuredMinutes < 1) {
      throw new IllegalArgumentException("The configured duration must be at least 1 minute");
    }
    if (packageGenerationIntervalMinutes <= 0) {
      throw new IllegalArgumentException("The package generation interval must be positive");
    }
    return new RunResults(engine, configuredMinutes, packageGenerationIntervalMinutes);
  }

  /** One entry per simulated hour up to the hour of the latest created package. */
  private static List<Integer> packagesPerHour(SimulationEngine engine) {
    List<Integer> counts = new ArrayList<>();
    for (LinePackage candidate : engine.getPackages()) {
      int hour = (int) (candidate.getCreationMs() / HOUR_MS);
      while (counts.size() <= hour) {
        counts.add(0);
      }
      counts.set(hour, counts.get(hour) + 1);
    }
    return counts;
  }

  /** The energy series: full intervals from the minute totals, then the partial interval. */
  private static List<Double> energySeries(SimulationEngine engine, int configuredMinutes) {
    List<Double> series = new ArrayList<>();
    int step = configuredMinutes <= MINUTE_SERIES_LIMIT ? 1 : 60;
    int recorded = engine.getRecordedMinutes();
    for (int end = step; end <= recorded; end += step) {
      series.add(engine.getTotalEnergyWhAtMinute(end) - engine.getTotalEnergyWhAtMinute(end - step));
    }
    int lastBoundary = (recorded / step) * step;
    if (engine.getTimeMs() > lastBoundary * 60_000L) {
      series.add(engine.getTotalEnergyWh() - engine.getTotalEnergyWhAtMinute(lastBoundary));
    }
    return series;
  }

  /** The values stored with a run (SRS Table 5.1), for {@link RunStore#finishRun}. */
  public RunOutcome toOutcome() {
    List<MachineOutcome> machines = new ArrayList<>();
    for (int i = 0; i < machineNames.size(); i++) {
      machines.add(new MachineOutcome(machineNames.get(i), energyPerMachine.get(i),
          overheatingCounters.get(i), processedSteps.get(i)));
    }
    return new RunOutcome(expectedPackages, generatedPackages, estimatedThroughput,
        realThroughput, estimatedTimePerPackage, realTimePerPackage, packagesPerHour,
        totalEnergy, energySeries, machines);
  }

  public int getConfiguredMinutes() {
    return configuredMinutes;
  }

  /** ⌈T ÷ g⌉, with T the configured duration. */
  public int getExpectedPackages() {
    return expectedPackages;
  }

  public int getGeneratedPackages() {
    return generatedPackages;
  }

  public int getCompletedPackages() {
    return completedPackages;
  }

  /** Expected packages ÷ (T ÷ 60), rounded down, packages per hour. */
  public int getEstimatedThroughput() {
    return estimatedThroughput;
  }

  /** N ÷ (T ÷ 60), packages per hour. */
  public double getRealThroughput() {
    return realThroughput;
  }

  /** T ÷ max(expected, 1), rounded down, in minutes. */
  public int getEstimatedTimePerPackage() {
    return estimatedTimePerPackage;
  }

  /** T ÷ max(N, 1) in minutes. */
  public double getRealTimePerPackage() {
    return realTimePerPackage;
  }

  /** Packages created in each simulated hour, up to the hour of the latest package. */
  public List<Integer> getPackagesPerHour() {
    return packagesPerHour;
  }

  public int getPackagesOfColour(PackageColour colour) {
    return packagesPerColour[colour.ordinal()];
  }

  /** The mean of completion minus creation over the completed packages, in simulated seconds. */
  public double getAverageLeadTimeSeconds() {
    return averageLeadTimeSeconds;
  }

  /** The machine names in process order. */
  public List<String> getMachineNames() {
    return machineNames;
  }

  /** The energy of each machine in Wh, in process order. */
  public List<Double> getEnergyPerMachine() {
    return energyPerMachine;
  }

  public double getTotalEnergy() {
    return totalEnergy;
  }

  /** Total energy ÷ N in Wh, 0 if no package was generated. */
  public double getEnergyPerPackage() {
    return energyPerPackage;
  }

  /** Total energy per minute (T up to 300 minutes) or per hour, in Wh. */
  public List<Double> getEnergySeries() {
    return energySeries;
  }

  /** The overheating events of each machine, in process order. */
  public List<Integer> getOverheatingCounters() {
    return overheatingCounters;
  }

  /** The processed packages of each machine, in process order. */
  public List<Integer> getProcessedSteps() {
    return processedSteps;
  }
}
