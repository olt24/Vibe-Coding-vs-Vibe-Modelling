/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.DtpsManager;
import dtps.SimConfig;
import dtps.SimCranePosition;
import dtps.SimMachine;
import dtps.SimMachineState;
import dtps.SimPackageOrder;
import dtps.SimTurntablePosition;
import dtps.Simulation;
import dtps.SimulationBuilder;
import dtps.SimulationState;
import dtps.simulation.SlotKey;

/**
 * Runs with results as the backend keeps them, for tests of the views that show them. They are
 * built on the active context, which the test chooses.
 */
public final class TestRuns {

  private TestRuns() {
  }

  /** The results of a slot as the engine keeps them: throughput unrounded. */
  public record Result(SlotKey key, int processed, int errors, long downtimeMs, long plantMs, long realMs,
                       int seconds, long wh, double throughput) {
  }

  public static SimConfig config(String process) {
    return DtpsManager.simConfigBuilder().speedModifier(1).errorChance(0.0).nonRecoverableErrorChance(0.0)
        .maxRetriesPerPackage(2).errorRecoveryTimeMs(10_000L).randomSeed(1).redPackagesCount(1)
        .bluePackagesCount(1).packageOrder(SimPackageOrder.COLOR_SORTED).verboseLog(false).processName(process)
        .build().orElseThrow();
  }

  public static SimMachine slot(SlotKey key) {
    SimConfig config = config(key.processName());
    String name = key.machineName();
    switch (key) {
      case SORTING_LINE:
        return DtpsManager.simSortingLineBuilder().name(name).currentState(SimMachineState.INIT).running(false)
            .actionLog("").config(config).build().orElseThrow();
      case VACUUM_GRIPPER_1:
      case VACUUM_GRIPPER_2:
        return DtpsManager.simVacuumGripperBuilder().name(name).currentState(SimMachineState.INIT).running(false)
            .actionLog("").config(config).itemGrabbed(false).build().orElseThrow();
      case CONVEYOR_BELT:
        return DtpsManager.simConveyorBeltBuilder().name(name).currentState(SimMachineState.INIT).running(false)
            .actionLog("").config(config).build().orElseThrow();
      case MULTI_PROCESSING:
        return DtpsManager.simMultiProcessingBuilder().name(name).currentState(SimMachineState.INIT)
            .running(false).actionLog("").config(config).ovenLight(false).itemInOven(false).sawRunning(false)
            .turntablePosition(SimTurntablePosition.VACUUM).build().orElseThrow();
      default:
        return DtpsManager.simHighBayBuilder().name(name).currentState(SimMachineState.INIT).running(false)
            .actionLog("").config(config).itemOnCantilever(false).cranePosition(SimCranePosition.HOME)
            .storedItems(0).build().orElseThrow();
    }
  }

  /**
   * A run with the given slots in the given order; those with a result in {@code results} have one.
   * Its identifier is its gem id, as the backend sets it.
   */
  public static Simulation run(String name, boolean full, int duration, int total, int average, int machines,
                               SlotKey[] slots, Result... results) {
    SimulationBuilder builder = DtpsManager.simulationBuilder().simulationId("0").name(name)
        .state(SimulationState.FINISHED).failureReason("").fullSimulation(full).machineKeys(full ? "" : "x")
        .startTime("2026-12-01T10:00:00.000").duration(duration).totalConsumption(total).avgConsumption(average)
        .countMachines(machines).config(config(""));
    for (SlotKey key : slots) {
      SimMachine slot = slot(key);
      for (Result r : results) {
        if (r.key() == key) {
          slot.setResult(DtpsManager.simMachineResultBuilder().simMachineResultId("1").machineName(key.machineName())
              .processedPackagesCount(r.processed()).errorCount(r.errors()).downtimeMs(r.downtimeMs())
              .simulatedDurationMs(r.plantMs()).realDurationMs(r.realMs()).duration(r.seconds())
              .consumption(r.wh()).throughput(r.throughput()).build().orElseThrow());
        }
      }
      builder.slotsAdd(slot);
    }
    Simulation run = builder.build().orElseThrow();
    run.setSimulationId(String.valueOf(run.getGemId()));
    return run;
  }

  /** SRS Table 7.2 with the throughputs unrounded, the slots arriving in a scrambled order. */
  public static Simulation ac5() {
    SlotKey[] scrambled = {SlotKey.HIGH_BAY, SlotKey.VACUUM_GRIPPER_2, SlotKey.SORTING_LINE,
        SlotKey.VACUUM_GRIPPER_1, SlotKey.MULTI_PROCESSING, SlotKey.CONVEYOR_BELT};
    return run("AC5", true, 1, 144, 24, 6, scrambled,
        new Result(SlotKey.SORTING_LINE, 2, 0, 0, 9_000, 100, 1, 16, 2 / (9.0 / 3600)),
        new Result(SlotKey.VACUUM_GRIPPER_1, 2, 0, 0, 14_000, 150, 1, 24, 2 / (14.0 / 3600)),
        new Result(SlotKey.CONVEYOR_BELT, 2, 0, 0, 8_000, 80, 1, 12, 2 / (8.0 / 3600)),
        new Result(SlotKey.VACUUM_GRIPPER_2, 2, 0, 0, 14_000, 150, 1, 24, 2 / (14.0 / 3600)),
        new Result(SlotKey.MULTI_PROCESSING, 2, 0, 0, 28_500, 285, 1, 36, 2 / (28.5 / 3600)),
        new Result(SlotKey.HIGH_BAY, 2, 0, 0, 23_200, 232, 1, 32, 2 / (23.2 / 3600)));
  }

  public static Simulation ac6() {
    return run("AC6", false, 5, 120, 60, 2, new SlotKey[] {SlotKey.SORTING_LINE, SlotKey.HIGH_BAY},
        new Result(SlotKey.SORTING_LINE, 5, 0, 0, 21_000, 2_100, 2, 40, 5 / (21.0 / 3600)),
        new Result(SlotKey.HIGH_BAY, 5, 0, 0, 59_600, 5_960, 5, 80, 5 / (59.6 / 3600)));
  }
}
