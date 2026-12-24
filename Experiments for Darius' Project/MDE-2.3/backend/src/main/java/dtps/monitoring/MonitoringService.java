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
import dtps.ingest.SignalEvent;
import dtps.machines.MachineRegistry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.Clock;
import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.Executor;
import java.util.concurrent.TimeUnit;
import java.util.function.IntSupplier;
import java.util.stream.Collectors;

/**
 * Keeps the monitored machines and global metrics in step with the line: events change the
 * {@link MonitoringModel}, and the writer copies it into the domain objects.
 */
public final class MonitoringService {

  static final long FLUSH_PAUSE_MILLIS = 200;
  static final long STATUS_PAUSE_MILLIS = 10_000;

  private static final Logger LOG = LoggerFactory.getLogger(MonitoringService.class);

  private final MonitoringModel model;
  private final Map<String, MonitoringMachine> machines;
  private final GlobalStats globalStats;
  private final Executor writer;
  private final Clock clock;

  private MonitoringService(MonitoringModel model, Map<String, MonitoringMachine> machines,
                            GlobalStats globalStats, Executor writer, Clock clock) {
    this.model = model;
    this.machines = machines;
    this.globalStats = globalStats;
    this.writer = writer;
    this.clock = clock;
  }

  /**
   * For the registered machines. Counters and totals start at 0.
   *
   * @param writer runs every change of domain objects; normally the {@link DomainWriter}
   * @param clock  gives today's date for the health score
   */
  public static MonitoringService create(Executor writer, Clock clock) {
    Map<String, MonitoringMachine> machines = new LinkedHashMap<>();
    MachineRegistry.inLineOrder().forEach(machine -> machines.put(machine.getMqttTopic(), machine));
    MonitoringModel model = new MonitoringModel(machines.values().stream()
        .map(machine -> new MonitoringModel.MachineDefinition(machine.getMqttTopic(), machine.getName(),
            machine.getDisplayName(), machine.getCo2PerEvent(), machine.getElectricityKwhPerEvent()))
        .toList());
    return new MonitoringService(model, machines, DtpsManager.getGlobalStatsList().get(0), writer, clock);
  }

  public Set<String> machineTopics() {
    return Set.copyOf(machines.keySet());
  }

  /** Writes the buffered changes and logs the status line regularly. */
  public void start(DomainWriter domainWriter, IntSupplier queueLength) {
    domainWriter.repeat(FLUSH_PAUSE_MILLIS, this::flush);
    domainWriter.repeat(STATUS_PAUSE_MILLIS, () -> logStatus(queueLength.getAsInt()));
  }

  /** Applies an accepted event. A change of state is written at once, everything else with the next flush. */
  public void accept(SignalEvent event) {
    model.apply(event, System.nanoTime()).ifPresent(change -> {
      LOG.info("{}: {} -> {}", model.definition(change.topic()).displayName(), change.from(), change.to());
      writer.execute(() -> writeState(change));
    });
  }

  /** To be called after maintenance dates have been changed. */
  public void recomputeHealthScore() {
    writer.execute(this::updateHealthScore);
  }

  /** Copies changed attributes and totals into the domain objects. Runs on the writer. */
  public void flush() {
    if (!model.takeChanged()) {
      return;
    }
    model.machines().forEach(view -> writeAttributes(machines.get(view.topic()), view.attributes()));
    MonitoringModel.Totals totals = model.totals();
    if (globalStats.getTotalCo2Emissions() != totals.co2Grams()) {
      globalStats.setTotalCo2Emissions(totals.co2Grams());
    }
    if (globalStats.getTotalEnergyConsumption() != totals.energyKwh()) {
      globalStats.setTotalEnergyConsumption(totals.energyKwh());
    }
  }

  void logStatus(int queueLength) {
    model.takeStatus().ifPresent(status -> LOG.info("{}", statusLine(status, queueLength)));
  }

  static String statusLine(MonitoringModel.Status status, int queueLength) {
    String accepted = status.accepted().entrySet().stream()
        .map(entry -> entry.getKey() + "=" + entry.getValue())
        .collect(Collectors.joining(", "));
    return String.format(Locale.ROOT, "Status: accepted %s; CO2 %.2f g; energy %.2f kWh; queue %d; longest delay %d ms",
        accepted, status.totals().co2Grams(), status.totals().energyKwh(), queueLength,
        TimeUnit.NANOSECONDS.toMillis(status.longestDelayNanos()));
  }

  private void writeState(MonitoringModel.StateChange change) {
    MonitoringMachine machine = machines.get(change.topic());
    if (machine.getState() != change.to()) {
      machine.setState(change.to());
    }
    updateHealthScore();
    model.recordDelay(System.nanoTime() - change.arrivalNanos());
  }

  private void updateHealthScore() {
    List<HealthScore.Maintenance> maintenance = machines.values().stream()
        .map(machine -> new HealthScore.Maintenance(machine.getLastMaintenance(), machine.getMaintenanceDue(),
            machine.getState() == MachineState.ERROR))
        .toList();
    int score = HealthScore.of(maintenance, LocalDate.now(clock));
    if (globalStats.getHealthScore() != score) {
      globalStats.setHealthScore(score);
    }
  }

  /** Sets only what differs, so that clients are told about changes only. */
  private static void writeAttributes(MonitoringMachine machine, Map<String, Object> values) {
    values.forEach((attribute, value) -> {
      if (machine instanceof MonitoringSortingLine sorting) {
        write(sorting, attribute, (Boolean) value);
      } else if (machine instanceof MonitoringVacuumGripper gripper) {
        write(gripper, attribute, value);
      } else if (machine instanceof MonitoringConveyorBelt belt) {
        write(belt, attribute, (Boolean) value);
      } else if (machine instanceof MonitoringMultiProcessing processing) {
        write(processing, attribute, (Boolean) value);
      } else if (machine instanceof MonitoringHighBay highBay) {
        write(highBay, attribute, (Boolean) value);
      }
    });
  }

  private static void write(MonitoringSortingLine m, String attribute, boolean v) {
    switch (attribute) {
      case "conveyorRunning" -> { if (m.isConveyorRunning() != v) m.setConveyorRunning(v); }
      case "compressorRunning" -> { if (m.isCompressorRunning() != v) m.setCompressorRunning(v); }
      case "actRedEjector" -> { if (m.isActRedEjector() != v) m.setActRedEjector(v); }
      default -> throw unknown(m, attribute);
    }
  }

  private static void write(MonitoringVacuumGripper m, String attribute, Object value) {
    switch (attribute) {
      case "rotation" -> { double v = (Double) value; if (m.getRotation() != v) m.setRotation(v); }
      case "height" -> { int v = (Integer) value; if (m.getHeight() != v) m.setHeight(v); }
      case "forward" -> { int v = (Integer) value; if (m.getForward() != v) m.setForward(v); }
      case "actVerticalUp" -> { boolean v = (Boolean) value; if (m.isActVerticalUp() != v) m.setActVerticalUp(v); }
      case "actVerticalDown" -> { boolean v = (Boolean) value; if (m.isActVerticalDown() != v) m.setActVerticalDown(v); }
      case "actRotRight" -> { boolean v = (Boolean) value; if (m.isActRotRight() != v) m.setActRotRight(v); }
      case "actRotLeft" -> { boolean v = (Boolean) value; if (m.isActRotLeft() != v) m.setActRotLeft(v); }
      case "actArmOut" -> { boolean v = (Boolean) value; if (m.isActArmOut() != v) m.setActArmOut(v); }
      case "actArmIn" -> { boolean v = (Boolean) value; if (m.isActArmIn() != v) m.setActArmIn(v); }
      case "compressorOn" -> { boolean v = (Boolean) value; if (m.isCompressorOn() != v) m.setCompressorOn(v); }
      case "valve" -> { boolean v = (Boolean) value; if (m.isValve() != v) m.setValve(v); }
      default -> throw unknown(m, attribute);
    }
  }

  private static void write(MonitoringConveyorBelt m, String attribute, boolean v) {
    switch (attribute) {
      case "forward" -> { if (m.isForward() != v) m.setForward(v); }
      case "conveyorRunning" -> { if (m.isConveyorRunning() != v) m.setConveyorRunning(v); }
      default -> throw unknown(m, attribute);
    }
  }

  private static void write(MonitoringMultiProcessing m, String attribute, boolean v) {
    switch (attribute) {
      case "conveyorRunning" -> { if (m.isConveyorRunning() != v) m.setConveyorRunning(v); }
      case "actOvenInward" -> { if (m.isActOvenInward() != v) m.setActOvenInward(v); }
      case "sensOven" -> { if (m.isSensOven() != v) m.setSensOven(v); }
      case "ovenLight" -> { if (m.isOvenLight() != v) m.setOvenLight(v); }
      case "actGripperToOven" -> { if (m.isActGripperToOven() != v) m.setActGripperToOven(v); }
      case "sensTurntablePosVacuum" -> { if (m.isSensTurntablePosVacuum() != v) m.setSensTurntablePosVacuum(v); }
      case "actRotClockwise" -> { if (m.isActRotClockwise() != v) m.setActRotClockwise(v); }
      case "sensTurntablePosSaw" -> { if (m.isSensTurntablePosSaw() != v) m.setSensTurntablePosSaw(v); }
      case "actSaw" -> { if (m.isActSaw() != v) m.setActSaw(v); }
      case "conveyorForward" -> { if (m.isConveyorForward() != v) m.setConveyorForward(v); }
      case "compressor" -> { if (m.isCompressor() != v) m.setCompressor(v); }
      default -> throw unknown(m, attribute);
    }
  }

  private static void write(MonitoringHighBay m, String attribute, boolean v) {
    switch (attribute) {
      case "actDown" -> { if (m.isActDown() != v) m.setActDown(v); }
      case "actUp" -> { if (m.isActUp() != v) m.setActUp(v); }
      case "actCantileverForward" -> { if (m.isActCantileverForward() != v) m.setActCantileverForward(v); }
      case "actCantileverBackward" -> { if (m.isActCantileverBackward() != v) m.setActCantileverBackward(v); }
      default -> throw unknown(m, attribute);
    }
  }

  private static IllegalStateException unknown(MonitoringMachine machine, String attribute) {
    return new IllegalStateException("No attribute " + attribute + " on " + machine.getDisplayName());
  }
}
