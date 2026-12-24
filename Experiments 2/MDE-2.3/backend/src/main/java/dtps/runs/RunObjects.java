package dtps.runs;

import dtps.CranePosition;
import dtps.DtpsManager;
import dtps.PackageOrder;
import dtps.SimConfig;
import dtps.SimHighBay;
import dtps.SimMachine;
import dtps.SimMachineResult;
import dtps.SimMultiProcessing;
import dtps.SimVacuumGripper;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.SlotState;
import dtps.TurntablePosition;
import dtps.simulation.ProcessState;
import dtps.simulation.SlotInternals;
import dtps.simulation.SlotResult;
import dtps.simulation.SlotType;

import java.util.Optional;

/**
 * Creates and changes the domain objects of runs. Values are set only where they differ, so that clients are
 * told about changes only. Callers hold {@link dtps.DomainWriter#LOCK}.
 */
final class RunObjects {

  private RunObjects() {
  }

  /** A RUNNING run with its configuration and its slots, none of which has started. */
  static Simulation create(RunRequest request, int seed, String startTime) {
    SimConfig config = config(request, seed, "");
    Simulation simulation = required(DtpsManager.simulationBuilder()
        .simulationId("")
        .name(request.simulationName())
        .state(SimulationState.RUNNING)
        .failureReason("")
        .fullSimulation(request.allMachines())
        .machineKeys(request.storedMachineKeys())
        .startTime(startTime)
        .duration(0L)
        .totalConsumption(0L)
        .avgConsumption(0L)
        .countMachines(request.slots().size())
        .config(config)
        .build(), "run");
    simulation.setSimulationId(String.valueOf(simulation.getGemId()));
    for (SlotType type : request.slots()) {
      simulation.addSlots(slot(type, config(request, seed, type.processName())));
    }
    return simulation;
  }

  private static SimConfig config(RunRequest request, int seed, String processName) {
    return required(DtpsManager.simConfigBuilder()
        .speedModifier(request.simulationSpeed())
        .errorChance(request.errorChance())
        .nonRecoverableErrorChance(request.nonRecoverableChance())
        .maxRetriesPerPackage(request.maxRetriesPerPackage())
        .errorRecoveryTimeMs(request.errorRecoveryTimeMs())
        .randomSeed(seed)
        .redPackagesCount(request.redPackagesCount())
        .bluePackagesCount(request.bluePackagesCount())
        .packageOrder(PackageOrder.valueOf(request.packageOrder()))
        .verboseLog(request.verboseLog())
        .processName(processName)
        .build(), "configuration");
  }

  /** The slot with the initial values of SRS Table 5.1. */
  private static SimMachine slot(SlotType type, SimConfig config) {
    String name = type.machineName();
    Optional<? extends SimMachine> slot;
    // no arrow switch: MontiGem's transpiler cannot read one
    if (type == SlotType.SORTING_LINE) {
      slot = DtpsManager.simSortingLineBuilder()
          .name(name).currentState(SlotState.INIT).running(false).actionLog("").config(config)
          .build();
    } else if (type == SlotType.VACUUM_GRIPPER_1 || type == SlotType.VACUUM_GRIPPER_2) {
      slot = DtpsManager.simVacuumGripperBuilder()
          .name(name).currentState(SlotState.INIT).running(false).actionLog("").config(config)
          .itemGrabbed(false)
          .build();
    } else if (type == SlotType.CONVEYOR_BELT) {
      slot = DtpsManager.simConveyorBeltBuilder()
          .name(name).currentState(SlotState.INIT).running(false).actionLog("").config(config)
          .build();
    } else if (type == SlotType.MULTI_PROCESSING) {
      slot = DtpsManager.simMultiProcessingBuilder()
          .name(name).currentState(SlotState.INIT).running(false).actionLog("").config(config)
          .ovenLight(false).itemInOven(false).sawRunning(false).turntablePosition(TurntablePosition.VACUUM)
          .build();
    } else {
      slot = DtpsManager.simHighBayBuilder()
          .name(name).currentState(SlotState.INIT).running(false).actionLog("").config(config)
          .itemOnCantilever(false).cranePosition(CranePosition.HOME).storedItems(0)
          .build();
    }
    return required(slot, name + " slot");
  }

  static void writeState(SimMachine slot, ProcessState state, boolean running) {
    SlotState value = SlotState.valueOf(state.name());
    if (slot.getCurrentState() != value) {
      slot.setCurrentState(value);
    }
    if (slot.isRunning() != running) {
      slot.setRunning(running);
    }
  }

  static void writeLog(SimMachine slot, String text) {
    if (!slot.getActionLog().equals(text)) {
      slot.setActionLog(text);
    }
  }

  static void writeInternals(SimMachine slot, SlotInternals internals) {
    if (slot instanceof SimVacuumGripper gripper) {
      if (gripper.isItemGrabbed() != internals.itemGrabbed()) {
        gripper.setItemGrabbed(internals.itemGrabbed());
      }
    } else if (slot instanceof SimMultiProcessing processing) {
      if (processing.isOvenLight() != internals.ovenLight()) {
        processing.setOvenLight(internals.ovenLight());
      }
      if (processing.isItemInOven() != internals.itemInOven()) {
        processing.setItemInOven(internals.itemInOven());
      }
      if (processing.isSawRunning() != internals.sawRunning()) {
        processing.setSawRunning(internals.sawRunning());
      }
      TurntablePosition turntable = TurntablePosition.valueOf(internals.turntablePosition().name());
      if (processing.getTurntablePosition() != turntable) {
        processing.setTurntablePosition(turntable);
      }
    } else if (slot instanceof SimHighBay highBay) {
      if (highBay.isItemOnCantilever() != internals.itemOnCantilever()) {
        highBay.setItemOnCantilever(internals.itemOnCantilever());
      }
      CranePosition crane = CranePosition.valueOf(internals.cranePosition().name());
      if (highBay.getCranePosition() != crane) {
        highBay.setCranePosition(crane);
      }
      if (highBay.getStoredItems() != internals.storedItems()) {
        highBay.setStoredItems(internals.storedItems());
      }
    }
  }

  static SimMachineResult createResult(String machineName, SlotResult values) {
    SimMachineResult result = required(DtpsManager.simMachineResultBuilder()
        .simMachineResultId("")
        .machineName(machineName)
        .processedPackagesCount(values.processedPackagesCount())
        .errorCount(values.errorCount())
        .downtimeMs(values.downtimeMs())
        .simulatedDurationMs(values.simulatedDurationMs())
        .realDurationMs(values.realDurationMs())
        .duration(values.durationSec())
        .consumption(values.consumption())
        .throughput(values.throughput())
        .build(), "result");
    result.setSimMachineResultId(String.valueOf(result.getGemId()));
    return result;
  }

  static void writeResult(SimMachineResult result, SlotResult values) {
    if (result.getProcessedPackagesCount() != values.processedPackagesCount()) {
      result.setProcessedPackagesCount(values.processedPackagesCount());
    }
    if (result.getErrorCount() != values.errorCount()) {
      result.setErrorCount(values.errorCount());
    }
    if (result.getDowntimeMs() != values.downtimeMs()) {
      result.setDowntimeMs(values.downtimeMs());
    }
    if (result.getSimulatedDurationMs() != values.simulatedDurationMs()) {
      result.setSimulatedDurationMs(values.simulatedDurationMs());
    }
    if (result.getRealDurationMs() != values.realDurationMs()) {
      result.setRealDurationMs(values.realDurationMs());
    }
    if (result.getDuration() != values.durationSec()) {
      result.setDuration(values.durationSec());
    }
    if (result.getConsumption() != values.consumption()) {
      result.setConsumption(values.consumption());
    }
    if (result.getThroughput() != values.throughput()) {
      result.setThroughput(values.throughput());
    }
  }

  private static <T> T required(Optional<T> built, String what) {
    return built.orElseThrow(() -> new IllegalStateException("The " + what + " could not be created"));
  }
}
