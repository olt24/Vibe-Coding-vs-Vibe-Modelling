/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

import ftdt.FtdtManager;
import ftdt.MachineResult;
import ftdt.SimulationParameters;
import ftdt.SimulationRun;
import ftdt.SimulationRunBuilder;
import ftdt.ingest.MachineCatalog;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import ftdt.opt.RunVector;
import java.util.ArrayList;
import java.util.List;
import java.util.logging.Logger;

/**
 * The only code that writes simulation runs (SRS DAT-1, DAT-2, SIM-9). A run is stored when it is
 * created, with its parameters and six empty machine results, and completed once when it ends.
 * It uses the generated builders and manager only. There is deliberately no way to delete a run.
 *
 * <p>The identifier of a run is its database-generated {@code gemId}.
 */
@jsweet.lang.Erased
public final class RunStore {

  /**
   * Stands for "not ended" in {@code timeEnded}: the model attribute cannot be null. The field
   * {@code running} tells whether a run has ended; {@code timeEnded} is only meaningful when
   * {@code running} is false.
   */
  public static final LocalDateTime NOT_ENDED = LocalDateTime.of(1970, 1, 1, 0, 0, 0);

  private static final Logger LOG = Logger.getLogger(RunStore.class.getName());
  private static final DateTimeFormatter NAME_TIME =
      DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");

  private RunStore() {
  }

  /** The name of a run created at the given time: {@code "Run " + yyyy-MM-dd HH:mm:ss}. */
  public static String runName(LocalDateTime startTime) {
    return "Run " + NAME_TIME.format(startTime);
  }

  /**
   * Stores a new running run with its parameters and six empty machine results in process order
   * and returns its id.
   */
  public static long createRun(RunParameters parameters, LocalDateTime startTime) {
    if (parameters == null || startTime == null) {
      throw new IllegalArgumentException("Parameters and start time are required");
    }
    // the parts come first: they hold no reference to the run, the run is built with them
    SimulationParameters storedParameters = FtdtManager.simulationParametersBuilder()
        .simulationDays(parameters.getSimulationDays())
        .simulationHours(parameters.getSimulationHours())
        .simulationMinutes(parameters.getSimulationMinutes())
        .speedMultiplier(parameters.getSpeedMultiplier())
        .packageGenerationInterval(parameters.getPackageGenerationInterval())
        .machinePowerMultipliers(new ArrayList<>(parameters.getMachinePowerMultipliers()))
        .build().get();
    List<Double> m = parameters.getMachinePowerMultipliers();
    SimulationRunBuilder builder = FtdtManager.simulationRunBuilder()
        .name(runName(startTime))
        .timeCreated(startTime)
        .timeEnded(NOT_ENDED)
        .duration(0L)
        .vectorG(parameters.getPackageGenerationInterval())
        .vectorMSortingLine01(m.get(0))
        .vectorMVacuumGripper02(m.get(1))
        .vectorMConveyorBelt01(m.get(2))
        .vectorMVacuumGripper01(m.get(3))
        .vectorMMultiProcessing01(m.get(4))
        .vectorMHighBay01(m.get(5))
        .packagesPerHour(new ArrayList<Integer>())
        .energySeries(new ArrayList<Double>())
        .running(true)
        .params(storedParameters);
    for (String machine : MachineCatalog.machineNames()) {
      MachineResult result = FtdtManager.machineResultBuilder().machineName(machine)
          .energy(0.0).overheatingCounter(0).processedSteps(0).build().get();
      builder.resultsAdd(result);
    }
    SimulationRun run = builder.build().get();
    double[] vector = new double[RunVector.MACHINES];
    for (int i = 0; i < vector.length; i++) {
      vector[i] = m.get(i);
    }
    ftdt.opt.RunIndex.shared().add(new ftdt.opt.IndexEntry(run.getGemId(),
        RunVector.distanceVector(parameters.getPackageGenerationInterval(), vector),
        (parameters.getSimulationDays() * 1440.0 + parameters.getSimulationHours() * 60.0
            + parameters.getSimulationMinutes()) / 60.0, 0, 0.0));
    LOG.info("Stored " + run.getName() + " with id " + run.getGemId());
    return run.getGemId();
  }

  /**
   * Completes a running run: stores the results, the end time and the real duration in
   * milliseconds, and marks it as not running (last, so that a failed write can be repeated).
   *
   * @throws IllegalArgumentException if no run with this id exists
   * @throws IllegalStateException if the run is not running, or does not have its six results
   */
  public static void finishRun(long runId, RunOutcome outcome, LocalDateTime endTime,
      long realDurationMs) {
    if (outcome == null || endTime == null) {
      throw new IllegalArgumentException("Outcome and end time are required");
    }
    if (realDurationMs < 0) {
      throw new IllegalArgumentException("The real duration must not be negative");
    }
    if (!FtdtManager.getSimulationRunList().getIDs().contains(runId)) {
      throw new IllegalArgumentException("No run with id " + runId);
    }
    SimulationRun run = FtdtManager.getSimulationRunSure(runId);
    if (!run.isRunning()) {
      throw new IllegalStateException("Run " + runId + " is not running; it was already finished");
    }
    // check everything before writing anything
    List<MachineResult> stored = new ArrayList<>();
    for (MachineOutcome machine : outcome.getMachines()) {
      MachineResult found = null;
      for (MachineResult candidate : run.getResultsList()) {
        if (machine.getMachineName().equals(candidate.getMachineName())) {
          found = candidate;
        }
      }
      if (found == null) {
        throw new IllegalStateException("Run " + runId + " has no result for "
            + machine.getMachineName());
      }
      stored.add(found);
    }
    if (run.getResultsList().size() != stored.size()) {
      throw new IllegalStateException("Run " + runId + " does not have exactly "
          + stored.size() + " results");
    }

    for (int i = 0; i < stored.size(); i++) {
      MachineOutcome machine = outcome.getMachines().get(i);
      stored.get(i).setEnergy(machine.getEnergy());
      stored.get(i).setOverheatingCounter(machine.getOverheatingCounter());
      stored.get(i).setProcessedSteps(machine.getProcessedSteps());
    }
    while (run.sizePackagesPerHour() > 0) {
      run.removePackagesPerHour(run.sizePackagesPerHour() - 1);
    }
    for (int i = 0; i < outcome.getPackagesPerHour().size(); i++) {
      run.addPackagesPerHour(i, outcome.getPackagesPerHour().get(i));
    }
    while (run.sizeEnergySeries() > 0) {
      run.removeEnergySeries(run.sizeEnergySeries() - 1);
    }
    for (int i = 0; i < outcome.getEnergySeries().size(); i++) {
      run.addEnergySeries(i, outcome.getEnergySeries().get(i));
    }
    run.setExpectedPackages(outcome.getExpectedPackages());
    run.setGeneratedPackages(outcome.getGeneratedPackages());
    run.setEstimatedThroughput(outcome.getEstimatedThroughput());
    run.setRealThroughput(outcome.getRealThroughput());
    run.setEstimatedTimePerPackage(outcome.getEstimatedTimePerPackage());
    run.setRealTimePerPackage(outcome.getRealTimePerPackage());
    run.setTotalEnergy(outcome.getTotalEnergy());
    run.setDuration(realDurationMs);
    run.setTimeEnded(endTime);
    run.setRunning(false);
    ftdt.opt.RunIndex.shared().update(runId, outcome.getGeneratedPackages(),
        outcome.getTotalEnergy());
    LOG.info("Finished " + run.getName() + " (id " + runId + "), generated "
        + outcome.getGeneratedPackages() + " packages");
  }

  /**
   * At start-up: a run that was still running when the application ended can never finish, so it
   * is marked as not running (its results stay as they were stored).
   *
   * @return how many runs were marked
   */
  public static int endInterruptedRuns() {
    int count = 0;
    for (Long id : new ArrayList<>(FtdtManager.getSimulationRunList().getIDs())) {
      SimulationRun run = FtdtManager.getSimulationRunSure(id);
      if (run.isRunning()) {
        run.setRunning(false);
        LOG.warning("Run " + id + " was interrupted by the end of the application; it is marked "
            + "as not running");
        count++;
      }
    }
    return count;
  }
}
