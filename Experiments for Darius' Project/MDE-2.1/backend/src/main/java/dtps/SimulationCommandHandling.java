/* (c) https://github.com/MontiCore/monticore */

package dtps;

import dtps.simulation.PackageOrder;
import dtps.simulation.RunConfig;
import dtps.simulation.SlotKey;

import java.util.ArrayList;
import java.util.List;

/**
 * Does what the commands ask, holding {@link DomainWriter#LOCK}. Parameters that no run can
 * have create nothing; messages for the user are the form's job.
 */
@jsweet.lang.Erased
final class SimulationCommandHandling implements SimulationCommands.Handler {

  private final SimulationRuns runs;

  SimulationCommandHandling(SimulationRuns runs) {
    this.runs = runs;
  }

  @Override
  public boolean start(String name, int speed, boolean all, String machineKeys, int errorChancePercent,
                       int nonRecoverablePercent, int maxRetries, int recoverySec, int red, int blue,
                       String packageOrder, int seed, boolean verboseLog) {
    synchronized (DomainWriter.LOCK) {
      RunConfig config;
      try {
        config = config(all, machineKeys, speed, errorChancePercent, nonRecoverablePercent, maxRetries,
            recoverySec, red, blue, packageOrder, seed, verboseLog);
      } catch (IllegalArgumentException | NullPointerException e) {
        return false;
      }
      runs.start(name, config);
      return true;
    }
  }

  @Override
  public boolean stop(long simulationGemId) {
    synchronized (DomainWriter.LOCK) {
      Simulation simulation = SimulationRuns.find(simulationGemId);
      return simulation != null && simulation.getState() == SimulationState.RUNNING && runs.stop(simulation);
    }
  }

  @Override
  public boolean restart(long simulationGemId) {
    synchronized (DomainWriter.LOCK) {
      Simulation simulation = SimulationRuns.find(simulationGemId);
      return simulation != null && runs.restart(simulation) != null;
    }
  }

  /** The engine's configuration, which refuses what no run can have; the seed 0 is drawn here. */
  private RunConfig config(boolean all, String machineKeys, int speed, int errorPercent, int nonRecoverablePercent,
                           int maxRetries, int recoverySec, int red, int blue, String packageOrder, int seed,
                           boolean verboseLog) {
    if (errorPercent < 0 || errorPercent > 100 || nonRecoverablePercent < 0 || nonRecoverablePercent > 100
        || recoverySec < 0 || seed < 0) {
      throw new IllegalArgumentException("a parameter is out of range");
    }
    List<SlotKey> slots = new ArrayList<>();
    if (!all) {
      for (String key : machineKeys.split(",")) {
        slots.add(SlotKey.of(key.trim()));
      }
    }
    return new RunConfig(all, slots, speed, errorPercent / 100.0, nonRecoverablePercent / 100.0, maxRetries,
        recoverySec * 1000L, seed == 0 ? runs.drawSeed() : seed, red, blue,
        PackageOrder.valueOf(packageOrder.trim()), verboseLog);
  }
}
