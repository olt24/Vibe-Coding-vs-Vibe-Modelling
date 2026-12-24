/* (c) https://github.com/MontiCore/monticore */

package dtps.runs;

import dtps.CranePosition;
import dtps.DtpsManager;
import dtps.SimHighBay;
import dtps.SimMachine;
import dtps.SimMachineResult;
import dtps.SimMultiProcessing;
import dtps.SimSlotState;
import dtps.SimVacuumGripper;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.TurntablePosition;
import dtps.machines.LineMachine;
import dtps.simulation.RunObserver;
import dtps.simulation.RunSettings;
import dtps.simulation.RunSnapshot;
import dtps.simulation.RunState;
import dtps.simulation.SimulationRun;
import dtps.simulation.SlotInternals;
import dtps.simulation.SlotResult;
import dtps.simulation.SlotSnapshot;

import java.util.ArrayList;
import java.util.EnumMap;
import java.util.EnumSet;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Set;
import java.util.function.Consumer;

/**
 * A run of the engine together with its domain objects. As observer it only asks for a publication
 * when a slot starts or ends and when the run ends; {@link #publish} writes what differs.
 */
@jsweet.lang.Erased
final class PublishedRun implements RunObserver {

  private final long simulationGemId;
  /** The domain slots in line order; the engine has the same ones. */
  private final Map<LineMachine, Long> slotGemIds = new EnumMap<>(LineMachine.class);
  private final SimulationRun run;
  private final Consumer<PublishedRun> publishNow;
  /** Slots whose start has been reported; used by the thread of the run only. */
  private final Set<LineMachine> started = EnumSet.noneOf(LineMachine.class);

  PublishedRun(Simulation simulation, RunSettings settings, Consumer<PublishedRun> publishNow) {
    this.simulationGemId = simulation.getGemId();
    List<SimMachine> slots = new ArrayList<>(simulation.getSlotsList());
    if (slots.size() != settings.slots().size()) {
      throw new IllegalStateException("the run has " + slots.size() + " slots");
    }
    for (int i = 0; i < slots.size(); i++) {
      slotGemIds.put(settings.slots().get(i), slots.get(i).getGemId());
    }
    this.publishNow = publishNow;
    this.run = new SimulationRun(settings, this);
  }

  long simulationGemId() {
    return simulationGemId;
  }

  void start() {
    run.start();
  }

  void stop() {
    run.stop();
  }

  @Override
  public void slotChanged(SlotSnapshot slot) {
    if (started.add(slot.slot())) {
      publishNow.accept(this);
    }
  }

  @Override
  public void slotEnded(SlotSnapshot slot) {
    publishNow.accept(this);
  }

  @Override
  public void runEnded(RunSnapshot snapshot) {
    publishNow.accept(this);
  }

  /**
   * Writes the values of the run that differ from the domain.
   *
   * @param withLogs also write the action logs and the run duration; always done once the run ended
   * @return true if the end of the run has been written
   */
  boolean publish(boolean withLogs) {
    RunSnapshot snapshot = run.snapshot();
    boolean ended = snapshot.state() != RunState.RUNNING;
    Simulation simulation = DtpsManager.simulationOpt(simulationGemId).orElseThrow();
    for (SlotSnapshot slot : snapshot.slots()) {
      SimMachine machine = DtpsManager.simMachineOpt(slotGemIds.get(slot.slot())).orElseThrow();
      write(machine, slot);
      if (withLogs || ended) {
        set(machine.getActionLog(), run.log(slot.slot()).text(), machine::setActionLog);
      }
    }
    set(simulation.getTotalConsumption(), snapshot.totalConsumption(), simulation::setTotalConsumption);
    set(simulation.getAvgConsumption(), snapshot.avgConsumption(), simulation::setAvgConsumption);
    set(simulation.getCountMachines(), snapshot.countMachines(), simulation::setCountMachines);
    if (withLogs || ended) {
      set(simulation.getDuration(), snapshot.durationSeconds(), simulation::setDuration);
    }
    if (ended) {
      set(simulation.getFailureReason(), snapshot.failureReason(), simulation::setFailureReason);
      // last, so that whoever sees the run ended sees all of it
      set(simulation.getState(), SimulationState.valueOf(snapshot.state().name()), simulation::setState);
    }
    return ended;
  }

  private static void write(SimMachine machine, SlotSnapshot slot) {
    set(machine.getCurrentState(), SimSlotState.valueOf(slot.state().name()), machine::setCurrentState);
    set(machine.isRunning(), slot.running(), machine::setRunning);
    SlotInternals internals = slot.internals();
    if (machine instanceof SimVacuumGripper gripper) {
      set(gripper.isItemGrabbed(), internals.itemGrabbed(), gripper::setItemGrabbed);
    } else if (machine instanceof SimMultiProcessing station) {
      set(station.isOvenLight(), internals.ovenLight(), station::setOvenLight);
      set(station.isItemInOven(), internals.itemInOven(), station::setItemInOven);
      set(station.isSawRunning(), internals.sawRunning(), station::setSawRunning);
      set(station.getTurntablePosition(), TurntablePosition.valueOf(internals.turntablePosition().name()),
          station::setTurntablePosition);
    } else if (machine instanceof SimHighBay bay) {
      set(bay.isItemOnCantilever(), internals.itemOnCantilever(), bay::setItemOnCantilever);
      set(bay.getCranePosition(), CranePosition.valueOf(internals.cranePosition().name()), bay::setCranePosition);
      set(bay.getStoredItems(), internals.storedItems(), bay::setStoredItems);
    }
    if (slot.result() != null) {
      write(machine, slot.machineName(), slot.result());
    }
  }

  /** Creates the result when the slot has started (I-16), updates it afterwards. */
  private static void write(SimMachine machine, String machineName, SlotResult values) {
    if (!machine.isPresentResult()) {
      SimMachineResult created = DtpsManager.simMachineResultBuilder()
          .simMachineResultId("").machineName(machineName)
          .processedPackagesCount(values.processedPackagesCount()).errorCount(values.errorCount())
          .downtimeMs(values.downtimeMs()).simulatedDurationMs(values.simulatedDurationMs())
          .realDurationMs(values.realDurationMs()).duration(values.durationSeconds())
          .consumption(values.consumptionWh()).throughput(values.throughput())
          .build().orElseThrow();
      created.setSimMachineResultId(Long.toString(created.getGemId()));
      machine.setResult(created);
      return;
    }
    SimMachineResult result = machine.getResult();
    set(result.getProcessedPackagesCount(), values.processedPackagesCount(), result::setProcessedPackagesCount);
    set(result.getErrorCount(), values.errorCount(), result::setErrorCount);
    set(result.getDowntimeMs(), values.downtimeMs(), result::setDowntimeMs);
    set(result.getSimulatedDurationMs(), values.simulatedDurationMs(), result::setSimulatedDurationMs);
    set(result.getRealDurationMs(), values.realDurationMs(), result::setRealDurationMs);
    set(result.getDuration(), values.durationSeconds(), result::setDuration);
    set(result.getConsumption(), values.consumptionWh(), result::setConsumption);
    set(result.getThroughput(), values.throughput(), result::setThroughput);
  }

  /** Calls the setter only if the value differs, as every call persists and broadcasts. */
  private static <T> void set(T current, T wanted, Consumer<T> setter) {
    if (!Objects.equals(current, wanted)) {
      setter.accept(wanted);
    }
  }
}
