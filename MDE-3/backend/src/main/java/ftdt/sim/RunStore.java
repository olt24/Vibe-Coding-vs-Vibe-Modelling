package ftdt.sim;

import ftdt.FtdtManager;
import ftdt.MachineResult;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import ftdt.SimulationRunBuilder;
import ftdt.opt.OptimizationStore;
import ftdt.opt.RunIndex;
import ftdt.opt.RunVector;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.logging.Logger;

/**
 * Persistence of simulation runs (SRS Table 5.1, SIM-9) through the generated manager only: a run
 * is stored with its parameters and six empty machine results when it starts and completed when
 * it ends. Runs are never deleted; this class has no deletion and nothing else may add one.
 */
@jsweet.lang.Erased
public final class RunStore {

  private static final Logger LOG = Logger.getLogger(RunStore.class.getName());

  /** Format of the creation time inside the run name. */
  static final DateTimeFormatter NAME_TIME = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

  private RunStore() {
  }

  /** The name of a run created at the given time: "Run yyyy-MM-dd HH:mm:ss". */
  public static String runName(LocalDateTime timeCreated) {
    return "Run " + timeCreated.format(NAME_TIME);
  }

  /**
   * Stores a new, active run with its parameters and six empty machine results (named in process
   * order) and returns its database-generated id.
   */
  public static long createRun(RunParameters p, LocalDateTime startTime) {
    List<Double> m = p.machinePowerMultipliers();

    SimulationParameters params = FtdtManager.simulationParametersBuilder()
        .simulationDays(p.simulationDays())
        .simulationHours(p.simulationHours())
        .simulationMinutes(p.simulationMinutes())
        .speedMultiplier(p.speedMultiplier())
        .packageGenerationInterval(p.packageGenerationInterval())
        .machinePowerMultipliers(new ArrayList<>(m))
        .build().get();

    SimulationRunBuilder run = FtdtManager.simulationRunBuilder()
        .name(runName(startTime))
        .timeCreated(startTime)
        .timeEnded(Optional.empty())
        .duration(0L)
        // OPT-3 step 2 order: g, then the six multipliers (process order)
        .vectorG(p.packageGenerationInterval())
        .vectorMSortingLine01(m.get(0))
        .vectorMVacuumGripper02(m.get(1))
        .vectorMConveyorBelt01(m.get(2))
        .vectorMVacuumGripper01(m.get(3))
        .vectorMMultiProcessing01(m.get(4))
        .vectorMHighBay01(m.get(5))
        .expectedPackages(0)
        .generatedPackages(0)
        .estimatedThroughput(0)
        .realThroughput(0.0)
        .estimatedTimePerPackage(0)
        .realTimePerPackage(0.0)
        .packagesPerHour(new ArrayList<Integer>())
        .totalEnergy(0.0)
        .energySeries(new ArrayList<Double>())
        .running(true)
        .params(params);
    for (String machine : SimConstants.MACHINES) {
      MachineResult result = FtdtManager.machineResultBuilder()
          .machineName(machine)
          .energy(0.0)
          .overheatingCounter(0)
          .processedSteps(0)
          .build().get();
      run.resultsAdd(result);
    }
    SimulationRun stored = run.build().get();
    RunIndex.instance().put(stored.getGemId(),
        RunVector.fromProcessOrder(p.simulationDays(), p.simulationHours(), p.simulationMinutes(),
            p.speedMultiplier(), p.packageGenerationInterval(), m),
        0, 0.0);
    LOG.info("Run " + stored.getGemId() + " stored: " + stored.getName());
    return stored.getGemId();
  }

  /**
   * Completes a stored run: writes the Table 5.1 results, the end time and the real duration and
   * clears the running flag. The parameters are left unchanged.
   *
   * @throws IllegalArgumentException if no run has the id; nothing is changed then
   */
  public static void finishRun(long runId, RunResultValues v, LocalDateTime endTime,
      long realDurationMs) {
    Optional<SimulationRun> found = FtdtManager.simulationRunOpt(runId);
    if (!found.isPresent()) {
      throw new IllegalArgumentException("No simulation run with id " + runId);
    }
    SimulationRun run = found.get();

    // the machine results are a set: write them by machine name, in process order
    List<MachineResult> results = run.getResultsList();
    for (int i = 0; i < SimConstants.MACHINES.size(); i++) {
      String machine = SimConstants.MACHINES.get(i);
      RunResultValues.MachineValues values = v.machines().get(i);
      MachineResult target = null;
      for (MachineResult r : results) {
        if (machine.equals(r.getMachineName())) {
          target = r;
        }
      }
      if (target == null) {
        throw new IllegalStateException("Run " + runId + " has no result for " + machine);
      }
      target.setEnergy(values.energy());
      target.setOverheatingCounter(values.overheatingCounter());
      target.setProcessedSteps(values.processedSteps());
    }

    run.setExpectedPackages(v.expectedPackages());
    run.setGeneratedPackages(v.generatedPackages());
    run.setEstimatedThroughput(v.estimatedThroughput());
    run.setRealThroughput(v.realThroughput());
    run.setEstimatedTimePerPackage(v.estimatedTimePerPackage());
    run.setRealTimePerPackage(v.realTimePerPackage());
    replace(run.getPackagesPerHourList().size(), v.packagesPerHour(), run, true);
    run.setTotalEnergy(v.totalEnergy());
    replace(run.getEnergySeriesList().size(), v.energySeries(), run, false);
    run.setDuration(realDurationMs);
    run.setTimeEnded(Optional.of(endTime));
    run.setRunning(false);
    if (!RunIndex.instance().update(runId, v.generatedPackages(), v.totalEnergy())) {
      RunIndex.instance().put(runId, OptimizationStore.vectorOf(run), v.generatedPackages(),
          v.totalEnergy());
    }
    LOG.info("Run " + runId + " finished: " + v.generatedPackages() + " packages generated");
  }

  /** Clears a list attribute of the run and fills it with the given values, by index. */
  @SuppressWarnings("unchecked")
  private static void replace(int currentSize, List<? extends Number> values, SimulationRun run,
      boolean packagesPerHour) {
    for (int i = currentSize - 1; i >= 0; i--) {
      if (packagesPerHour) {
        run.removePackagesPerHour(i);
      } else {
        run.removeEnergySeries(i);
      }
    }
    for (int i = 0; i < values.size(); i++) {
      if (packagesPerHour) {
        run.addPackagesPerHour(i, (Integer) values.get(i));
      } else {
        run.addEnergySeries(i, (Double) values.get(i));
      }
    }
  }
}
