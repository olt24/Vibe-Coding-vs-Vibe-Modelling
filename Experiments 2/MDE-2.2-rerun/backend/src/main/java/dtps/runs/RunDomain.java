/* (c) https://github.com/MontiCore/monticore */

package dtps.runs;

import dtps.CranePosition;
import dtps.DtpsManager;
import dtps.PackageOrder;
import dtps.SimConfig;
import dtps.SimMachine;
import dtps.SimSlotState;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.TurntablePosition;
import dtps.machines.LineMachine;
import dtps.simulation.RunSettings;
import dtps.simulation.SlotInternals;
import dtps.simulation.SlotProcess;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

/** Creates the domain objects of a new run (Table 5.1). */
@jsweet.lang.Erased
final class RunDomain {

  private static final DateTimeFormatter START_TIME = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS");

  private RunDomain() {
  }

  static Simulation create(String name, RunSettings settings, LocalDateTime now) {
    List<String> keys = new ArrayList<>();
    if (!settings.fullSimulation()) {
      for (LineMachine slot : settings.slots()) {
        keys.add(slot.slotKey());
      }
    }
    Simulation simulation = DtpsManager.simulationBuilder()
        .simulationId("").name(name).state(SimulationState.RUNNING).failureReason("")
        .fullSimulation(settings.fullSimulation()).machineKeys(String.join(",", keys))
        .startTime(START_TIME.format(now)).duration(0).totalConsumption(0).avgConsumption(0)
        .countMachines(settings.slots().size())
        .config(config(settings, ""))
        .build().orElseThrow();
    simulation.setSimulationId(Long.toString(simulation.getGemId()));
    for (LineMachine slot : settings.slots()) {
      simulation.addSlots(slot(slot, settings));
    }
    return simulation;
  }

  private static SimConfig config(RunSettings settings, String processName) {
    return DtpsManager.simConfigBuilder()
        .speedModifier(settings.speedModifier()).errorChance(settings.errorChance())
        .nonRecoverableErrorChance(settings.nonRecoverableErrorChance())
        .maxRetriesPerPackage(settings.maxRetriesPerPackage())
        .errorRecoveryTimeMs(settings.errorRecoveryTimeMs())
        .randomSeed(Math.toIntExact(settings.randomSeed()))
        .redPackagesCount(settings.redPackagesCount()).bluePackagesCount(settings.bluePackagesCount())
        .packageOrder(PackageOrder.valueOf(settings.packageOrder().name()))
        .verboseLog(settings.verboseLog()).processName(processName)
        .build().orElseThrow();
  }

  /** A slot that has not started, with its own copy of the configuration. */
  private static SimMachine slot(LineMachine slot, RunSettings settings) {
    SlotProcess process = SlotProcess.of(slot);
    SimConfig config = config(settings, process.processName());
    String name = process.machineName();
    SlotInternals initial = SlotInternals.INITIAL;
    return switch (slot) {
      case SORTING_LINE -> DtpsManager.simSortingLineBuilder()
          .name(name).currentState(SimSlotState.INIT).running(false).actionLog("").config(config)
          .build().orElseThrow();
      case VACUUM_GRIPPER_1, VACUUM_GRIPPER_2 -> DtpsManager.simVacuumGripperBuilder()
          .name(name).currentState(SimSlotState.INIT).running(false).actionLog("").config(config)
          .itemGrabbed(initial.itemGrabbed())
          .build().orElseThrow();
      case CONVEYOR_BELT -> DtpsManager.simConveyorBeltBuilder()
          .name(name).currentState(SimSlotState.INIT).running(false).actionLog("").config(config)
          .build().orElseThrow();
      case MULTI_PROCESSING -> DtpsManager.simMultiProcessingBuilder()
          .name(name).currentState(SimSlotState.INIT).running(false).actionLog("").config(config)
          .ovenLight(initial.ovenLight()).itemInOven(initial.itemInOven()).sawRunning(initial.sawRunning())
          .turntablePosition(TurntablePosition.valueOf(initial.turntablePosition().name()))
          .build().orElseThrow();
      case HIGH_BAY -> DtpsManager.simHighBayBuilder()
          .name(name).currentState(SimSlotState.INIT).running(false).actionLog("").config(config)
          .itemOnCantilever(initial.itemOnCantilever())
          .cranePosition(CranePosition.valueOf(initial.cranePosition().name()))
          .storedItems(initial.storedItems())
          .build().orElseThrow();
    };
  }
}
