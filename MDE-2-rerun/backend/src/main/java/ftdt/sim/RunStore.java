package ftdt.sim;

import ftdt.FtdtManager;
import ftdt.MachineResult;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import ftdt.commands.SimulationRun_addEnergySeries;
import ftdt.commands.SimulationRun_addEnergySeriesMinutes;
import ftdt.commands.SimulationRun_addPackagesPerHour;
import ftdt.ingest.MachineCatalog;
import ftdt.opt.OptimizationStore;
import jsweet.lang.Erased;
import umlp.backendrte.command.CommandManager;
import umlp.backendrte.common.NotificationScope;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;

/**
 * The one place where simulation runs are written (SRS Table 5.1): a run is stored with its
 * parameters when it starts and with its results when it ends. Runs are never deleted (SIM-9).
 */
@Erased
public final class RunStore {

  private static final DateTimeFormatter NAME_TIME = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

  private RunStore() {
  }

  /** Stores a new, running run with its parameters and one empty result per machine. */
  public static SimulationRun createRun(RunParameters parameters, LocalDateTime startTime) {
    Objects.requireNonNull(startTime, "startTime");
    List<String> machines = MachineCatalog.machineNames();
    List<Double> multipliers = parameters.machinePowerMultipliers();
    if (multipliers == null || multipliers.size() != machines.size()
        || multipliers.stream().anyMatch(Objects::isNull)) {
      throw new IllegalArgumentException("A run needs one power multiplier per machine: " + multipliers);
    }
    Map<String, Double> multiplierOf = new HashMap<>();
    for (int i = 0; i < machines.size(); i++) {
      multiplierOf.put(machines.get(i), multipliers.get(i));
    }

    SimulationParameters stored = FtdtManager.simulationParametersBuilder()
        .simulationDays(parameters.simulationDays())
        .simulationHours(parameters.simulationHours())
        .simulationMinutes(parameters.simulationMinutes())
        .speedMultiplier(parameters.speedMultiplier())
        .packageGenerationInterval(parameters.packageGenerationInterval())
        .machinePowerMultipliers(new ArrayList<>(multipliers))
        .build()
        .orElseThrow();
    Set<MachineResult> results = new LinkedHashSet<>();
    for (String machine : machines) {
      results.add(FtdtManager.machineResultBuilder().machineName(machine).build().orElseThrow());
    }
    SimulationRun created = FtdtManager.simulationRunBuilder()
        .name("Run " + NAME_TIME.format(startTime))
        .timeCreated(startTime)
        .timeEnded(Optional.empty())
        .vectorG(parameters.packageGenerationInterval())
        .vectorMSortingLine01(multiplierOf.get("SortingLine01"))
        .vectorMVacuumGripper02(multiplierOf.get("VacuumGripper02"))
        .vectorMConveyorBelt01(multiplierOf.get("ConveyorBelt01"))
        .vectorMVacuumGripper01(multiplierOf.get("VacuumGripper01"))
        .vectorMMultiProcessing01(multiplierOf.get("MultiProcessing01"))
        .vectorMHighBay01(multiplierOf.get("HighBay01"))
        .packagesPerHour(new ArrayList<>())
        .energySeries(new ArrayList<>())
        .energySeriesMinutes(new ArrayList<>())
        .params(stored)
        .results(results)
        .running(true)
        .build()
        .orElseThrow();
    // every stored run with a parameter vector counts for the suggestions, a running one too (OPT-3)
    OptimizationStore.index(created);
    return created;
  }

  /**
   * Stores the results of a running run and ends it.
   *
   * @throws IllegalArgumentException if the run does not exist or the results lack a machine
   * @throws IllegalStateException if the run has already ended
   */
  public static void finishRun(long runId, RunTotals totals, LocalDateTime endTime, long realDurationMs) {
    Objects.requireNonNull(endTime, "endTime");
    Objects.requireNonNull(totals.packagesPerHour(), "packagesPerHour");
    Objects.requireNonNull(totals.energySeries(), "energySeries");
    Objects.requireNonNull(totals.energySeriesMinutes(), "energySeriesMinutes");
    SimulationRun run = existing(runId);
    if (!run.isRunning()) {
      throw new IllegalStateException("Run " + runId + " has already ended");
    }
    Map<String, MachineTotals> totalsOf = new HashMap<>();
    for (MachineTotals machine : totals.machines()) {
      totalsOf.put(machine.machineName(), machine);
    }
    if (totals.machines().size() != MachineCatalog.machineNames().size()
        || !totalsOf.keySet().equals(Set.copyOf(MachineCatalog.machineNames()))) {
      throw new IllegalArgumentException("Run " + runId + " needs exactly one result per machine: " + totalsOf.keySet());
    }

    for (MachineResult result : run.getResultsList()) {
      MachineTotals machine = totalsOf.get(result.getMachineName());
      result.setEnergy(machine.energy());
      result.setOverheatingCounter(machine.overheatingCounter());
      result.setProcessedSteps(machine.processedSteps());
    }
    storeSeries(run, totals);
    run.setExpectedPackages(totals.expectedPackages());
    run.setGeneratedPackages(totals.generatedPackages());
    run.setEstimatedThroughput(totals.estimatedThroughput());
    run.setRealThroughput(totals.realThroughput());
    run.setEstimatedTimePerPackage(totals.estimatedTimePerPackage());
    run.setRealTimePerPackage(totals.realTimePerPackage());
    run.setTotalEnergy(totals.totalEnergy());
    run.setDuration(realDurationMs);
    run.setTimeEnded(Optional.of(endTime));
    OptimizationStore.index(run);
    // last, so that whoever sees the run as ended sees all of its results
    run.setRunning(false);
  }

  /**
   * Marks a run as ended whose simulation was lost, as after a crash. Its results stay empty. Does
   * nothing to a run that has ended.
   *
   * @throws IllegalArgumentException if the run does not exist
   */
  public static void endInterrupted(long runId, LocalDateTime time) {
    Objects.requireNonNull(time, "time");
    SimulationRun run = existing(runId);
    if (run.isRunning()) {
      run.setTimeEnded(Optional.of(time));
      run.setRunning(false);
    }
  }

  private static SimulationRun existing(long runId) {
    // only this run: listing all runs would load every one of them with its series
    return FtdtManager.loadAllSimulationRunWithIDs(new ArrayList<>(List.of(runId))).stream()
        .filter(Objects::nonNull)
        .findFirst()
        .orElseThrow(() -> new IllegalArgumentException("There is no run " + runId));
  }

  /*
   * Every add that reaches the database writes the whole list (see ftdt.SimulationRunDbObserver),
   * far too slow for each of thousands of entries. So all entries but the last are added in memory
   * only (MINIMAL reaches neither the database nor the clients) and sent to the clients by the same
   * command the add method would send; adding the last one normally then stores the list once.
   */
  private static void storeSeries(SimulationRun run, RunTotals totals) {
    long id = run.getGemId();
    // a failed earlier attempt may have left entries in memory
    run.getPackagesPerHourList().clear();
    run.getEnergySeriesList().clear();
    run.getEnergySeriesMinutesList().clear();
    List<Integer> perHour = totals.packagesPerHour();
    for (int i = 0; i < perHour.size() - 1; i++) {
      run.addPackagesPerHour(i, perHour.get(i), NotificationScope.MINIMAL);
      CommandManager.sendCommandToSubscribers(new SimulationRun_addPackagesPerHour(id, perHour.get(i), i));
    }
    if (!perHour.isEmpty()) {
      run.addPackagesPerHour(perHour.size() - 1, perHour.get(perHour.size() - 1));
    }
    List<Double> energy = totals.energySeries();
    for (int i = 0; i < energy.size() - 1; i++) {
      run.addEnergySeries(i, energy.get(i), NotificationScope.MINIMAL);
      CommandManager.sendCommandToSubscribers(new SimulationRun_addEnergySeries(id, energy.get(i), i));
    }
    if (!energy.isEmpty()) {
      run.addEnergySeries(energy.size() - 1, energy.get(energy.size() - 1));
    }
    List<Double> minutes = totals.energySeriesMinutes();
    for (int i = 0; i < minutes.size() - 1; i++) {
      run.addEnergySeriesMinutes(i, minutes.get(i), NotificationScope.MINIMAL);
      CommandManager.sendCommandToSubscribers(new SimulationRun_addEnergySeriesMinutes(id, minutes.get(i), i));
    }
    if (!minutes.isEmpty()) {
      run.addEnergySeriesMinutes(minutes.size() - 1, minutes.get(minutes.size() - 1));
    }
  }
}
