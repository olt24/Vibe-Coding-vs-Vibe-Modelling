/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.DomainWriter;
import dtps.DtpsManager;
import dtps.GlobalStats;
import dtps.MachineState;
import dtps.MonitoringConveyorBelt;
import dtps.MonitoringHighBay;
import dtps.MonitoringMachine;
import dtps.MonitoringMultiProcessing;
import dtps.MonitoringSortingLine;
import dtps.MonitoringVacuumGripper;
import dtps.machines.MachineRegistry;
import dtps.machines.MachineType;
import dtps.mqtt.SignalEvent;

import java.time.Clock;
import java.time.Duration;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.function.Consumer;
import java.util.function.IntSupplier;
import java.util.logging.Logger;

/**
 * Keeps the monitored machines and global metrics up to date: events are applied to the processor's
 * snapshots; states are written at once, everything else periodically and only if it differs.
 */
@jsweet.lang.Erased
public final class MonitoringService {

  static final Duration WRITE_PAUSE = Duration.ofMillis(200);
  static final Duration STATUS_PAUSE = Duration.ofSeconds(10);

  private static final Logger LOG = Logger.getLogger(MonitoringService.class.getName());

  private final MonitoringProcessor processor;
  private final DomainWriter writer;
  private final Clock clock;
  private final IntSupplier queueLength;
  /** gemId of each machine by its topic; the registry does not change after start. */
  private final Map<String, Long> machineIds = new HashMap<>();

  /** Takes over the machines registered at this moment. */
  public MonitoringService(DomainWriter writer, Clock clock, IntSupplier queueLength) {
    List<MonitoringProcessor.Profile> profiles = new ArrayList<>();
    for (MonitoringMachine machine : MachineRegistry.inLineOrder()) {
      machineIds.put(machine.getMqttTopic(), machine.getGemId());
      profiles.add(new MonitoringProcessor.Profile(machine.getMqttTopic(), machine.getDisplayName(),
          typeOf(machine), machine.getCo2PerEvent(), machine.getElectricityKwhPerEvent()));
    }
    this.processor = new MonitoringProcessor(profiles);
    this.writer = writer;
    this.clock = clock;
    this.queueLength = queueLength;
  }

  private static MachineType typeOf(MonitoringMachine machine) {
    if (machine instanceof MonitoringSortingLine) {
      return MachineType.SORTING_LINE;
    } else if (machine instanceof MonitoringVacuumGripper) {
      return MachineType.VACUUM_GRIPPER;
    } else if (machine instanceof MonitoringConveyorBelt) {
      return MachineType.CONVEYOR_BELT;
    } else if (machine instanceof MonitoringMultiProcessing) {
      return MachineType.MULTI_PROCESSING;
    } else if (machine instanceof MonitoringHighBay) {
      return MachineType.HIGH_BAY;
    }
    throw new IllegalStateException("Unknown kind of machine: " + machine.getDisplayName());
  }

  /** Starts the periodic writing and status line. */
  public void start() {
    writer.every(WRITE_PAUSE, this::writeChanges);
    writer.every(STATUS_PAUSE, this::logStatus);
  }

  /** Applies one event; called in arrival order from one thread. */
  public void accept(SignalEvent event) {
    processor.process(event, System.nanoTime())
        .ifPresent(change -> writer.execute(() -> writeState(change)));
  }

  /** To be called after maintenance dates were changed. */
  public void recomputeHealthScore() {
    writer.execute(this::writeHealthScore);
  }

  private void writeState(MonitoringProcessor.StateChange change) {
    MonitoringMachine machine = machine(change.topic());
    set(machine.getState(), change.to(), machine::setState);
    writeHealthScore();
  }

  private void writeHealthScore() {
    List<HealthScore.Machine> machines = new ArrayList<>();
    for (MonitoringMachine machine : DtpsManager.getMonitoringMachineList()) {
      machines.add(new HealthScore.Machine(machine.getLastMaintenance(), machine.getMaintenanceDue(),
          machine.getState() == MachineState.ERROR));
    }
    GlobalStats stats = globalStats();
    set(stats.getHealthScore(), HealthScore.of(machines, LocalDate.now(clock)), stats::setHealthScore);
  }

  /**
   * Writes the attributes and totals that changed since the last call and differ from the domain.
   *
   * @return the number of values written
   */
  int writeChanges() {
    MonitoringProcessor.Changes changes = processor.takeChanges();
    int written = 0;
    for (Map.Entry<String, Map<String, Object>> machine : changes.attributes().entrySet()) {
      written += write(machine(machine.getKey()), machine.getValue());
    }
    if (changes.totals().isPresent()) {
      GlobalStats stats = globalStats();
      written += set(stats.getTotalCo2Emissions(), changes.totals().get().co2Emissions(),
          stats::setTotalCo2Emissions);
      written += set(stats.getTotalEnergyConsumption(), changes.totals().get().energyConsumption(),
          stats::setTotalEnergyConsumption);
    }
    return written;
  }

  /** Writes what is pending now instead of waiting for the next period. */
  public int flush() {
    return DomainWriter.locked(this::writeChanges);
  }

  void logStatus() {
    processor.takeStatus(queueLength.getAsInt()).ifPresent(status -> LOG.info(status.line()));
  }

  private MonitoringMachine machine(String topic) {
    return DtpsManager.monitoringMachineOpt(machineIds.get(topic)).orElseThrow();
  }

  private static GlobalStats globalStats() {
    return DtpsManager.getGlobalStatsList().get(0);
  }

  private static int write(MonitoringMachine machine, Map<String, Object> values) {
    int written = 0;
    if (machine instanceof MonitoringSortingLine m) {
      written += flag(values, "conveyorRunning", m.isConveyorRunning(), m::setConveyorRunning);
      written += flag(values, "compressorRunning", m.isCompressorRunning(), m::setCompressorRunning);
      written += flag(values, "actRedEjector", m.isActRedEjector(), m::setActRedEjector);
    } else if (machine instanceof MonitoringVacuumGripper m) {
      written += flag(values, "actVerticalUp", m.isActVerticalUp(), m::setActVerticalUp);
      written += flag(values, "actVerticalDown", m.isActVerticalDown(), m::setActVerticalDown);
      written += flag(values, "actRotRight", m.isActRotRight(), m::setActRotRight);
      written += flag(values, "actRotLeft", m.isActRotLeft(), m::setActRotLeft);
      written += flag(values, "actArmOut", m.isActArmOut(), m::setActArmOut);
      written += flag(values, "actArmIn", m.isActArmIn(), m::setActArmIn);
      written += flag(values, "compressorOn", m.isCompressorOn(), m::setCompressorOn);
      written += flag(values, "valve", m.isValve(), m::setValve);
      written += set(m.getRotation(), (Double) values.get("rotation"), m::setRotation);
      written += set(m.getHeight(), (Integer) values.get("height"), m::setHeight);
      written += set(m.getForward(), (Integer) values.get("forward"), m::setForward);
    } else if (machine instanceof MonitoringConveyorBelt m) {
      written += flag(values, "forward", m.isForward(), m::setForward);
      written += flag(values, "conveyorRunning", m.isConveyorRunning(), m::setConveyorRunning);
    } else if (machine instanceof MonitoringMultiProcessing m) {
      written += flag(values, "conveyorRunning", m.isConveyorRunning(), m::setConveyorRunning);
      written += flag(values, "actOvenInward", m.isActOvenInward(), m::setActOvenInward);
      written += flag(values, "sensOven", m.isSensOven(), m::setSensOven);
      written += flag(values, "ovenLight", m.isOvenLight(), m::setOvenLight);
      written += flag(values, "actGripperToOven", m.isActGripperToOven(), m::setActGripperToOven);
      written += flag(values, "sensTurntablePosVacuum", m.isSensTurntablePosVacuum(),
          m::setSensTurntablePosVacuum);
      written += flag(values, "actRotClockwise", m.isActRotClockwise(), m::setActRotClockwise);
      written += flag(values, "sensTurntablePosSaw", m.isSensTurntablePosSaw(), m::setSensTurntablePosSaw);
      written += flag(values, "actSaw", m.isActSaw(), m::setActSaw);
      written += flag(values, "conveyorForward", m.isConveyorForward(), m::setConveyorForward);
      written += flag(values, "compressor", m.isCompressor(), m::setCompressor);
    } else if (machine instanceof MonitoringHighBay m) {
      written += flag(values, "actDown", m.isActDown(), m::setActDown);
      written += flag(values, "actUp", m.isActUp(), m::setActUp);
      written += flag(values, "actCantileverForward", m.isActCantileverForward(), m::setActCantileverForward);
      written += flag(values, "actCantileverBackward", m.isActCantileverBackward(), m::setActCantileverBackward);
    }
    return written;
  }

  private static int flag(Map<String, Object> values, String attribute, boolean current, Consumer<Boolean> setter) {
    return set(current, (Boolean) values.get(attribute), setter);
  }

  /** Calls the setter only if the value differs, as every call persists and broadcasts. */
  private static <T> int set(T current, T wanted, Consumer<T> setter) {
    if (Objects.equals(current, wanted)) {
      return 0;
    }
    setter.accept(wanted);
    return 1;
  }
}
