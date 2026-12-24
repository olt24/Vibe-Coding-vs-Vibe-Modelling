/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.DomainWriter;
import dtps.DtpsManager;
import dtps.GlobalStats;
import dtps.MachineRegistry;
import dtps.MachineState;
import dtps.MonitoringMachine;
import dtps.ingestion.SignalEvent;

import java.time.Clock;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.function.IntSupplier;
import java.util.function.LongSupplier;
import java.util.logging.Logger;

/**
 * Lets the monitored machines follow the line (SRS ING-6, MON-5, MON-6, PER-1). Events are
 * applied in memory on the thread that delivers them. Every state change is written to the
 * domain at once; other changed values and the totals are written by {@link #flush()}. All
 * domain access happens in tasks of the {@link DomainWriter}.
 */
@jsweet.lang.Erased
public final class MonitoringService {

  public static final long FLUSH_PERIOD_MS = 200;
  public static final long STATUS_PERIOD_MS = 10_000;

  private static final Logger LOG = Logger.getLogger(MonitoringService.class.getName());

  /** The domain machines by topic, in line order. */
  private final Map<String, MonitoringMachine> machines = new LinkedHashMap<>();
  private final GlobalStats globalStats;
  private final MonitoringProcessor processor;
  private final DomainWriter writer;
  private final Clock today;

  private MonitoringService(List<MonitoringMachine> inLineOrder, GlobalStats globalStats,
                            DomainWriter writer, LongSupplier nanoTime, Clock today) {
    this.globalStats = globalStats;
    this.writer = writer;
    this.today = today;
    List<MachineSnapshot> snapshots = new ArrayList<>();
    for (MonitoringMachine machine : inLineOrder) {
      machines.put(machine.getMqttTopic(), machine);
      snapshots.add(new MachineSnapshot(MachineBindings.kindOf(machine), machine.getMqttTopic(),
          machine.getDisplayName(), machine.getCo2PerEvent(), machine.getElectricityKwhPerEvent()));
    }
    this.processor = new MonitoringProcessor(snapshots, nanoTime);
  }

  /**
   * For the machines and statistics created at backend start. Must be called where the domain
   * may be read, before any event is delivered.
   *
   * @param today gives the day, in the local zone, for the health score
   */
  public static MonitoringService forRegisteredMachines(DomainWriter writer, Clock today) {
    return new MonitoringService(MachineRegistry.inLineOrder(), DtpsManager.getGlobalStatsList().get(0),
        writer, System::nanoTime, today);
  }

  /** The {@code mqttTopic} of every monitored machine. */
  public java.util.Set<String> machineTopics() {
    return java.util.Set.copyOf(machines.keySet());
  }

  /** Applies one accepted event. Call from one thread, in arrival order. */
  public void accept(SignalEvent event) {
    processor.process(event).ifPresent(change -> {
      LOG.info(change.displayName() + ": " + change.from() + " -> " + change.to());
      // one task per change, with its own state: a state that lasts a moment is written too
      writer.submit(() -> {
        writeState(change.mqttTopic(), change.to());
        writeHealthScore();
        processor.recordDelay(change.arrivalNanos());
      });
    });
  }

  /** Writes the changed values and totals. States are never written here. */
  public void flush() {
    writer.submit(this::writeDifferences);
  }

  /** Recomputes the health score; for use after maintenance dates have changed. */
  public void recomputeHealthScore() {
    writer.submit(this::writeHealthScore);
  }

  /** Logs the status line if messages were accepted since the previous one. */
  public void logStatus(IntSupplier queueLength) {
    processor.statusLine(queueLength.getAsInt()).ifPresent(LOG::info);
  }

  /** Starts the periodic flush and status line. */
  public void startTimers(IntSupplier queueLength) {
    writer.schedule(this::writeDifferences, FLUSH_PERIOD_MS);
    writer.schedule(() -> logStatus(queueLength), STATUS_PERIOD_MS);
  }

  private void writeState(String topic, MachineState state) {
    MonitoringMachine machine = machines.get(topic);
    if (machine.getState() != state) {
      machine.setState(state);
    }
  }

  private void writeDifferences() {
    // copied first, so that receiving never waits for the database
    MonitoringProcessor.Values values = processor.values();
    machines.forEach((topic, machine) -> {
      Map<String, Object> attributes = values.attributesByTopic().get(topic);
      for (MachineBindings.Binding binding : MachineBindings.of(MachineBindings.kindOf(machine))) {
        Object value = attributes.get(binding.attribute());
        if (!value.equals(binding.get().apply(machine))) {
          binding.set().accept(machine, value);
        }
      }
    });
    if (globalStats.getTotalCo2Emissions() != values.co2Grams()) {
      globalStats.setTotalCo2Emissions(values.co2Grams());
    }
    if (globalStats.getTotalEnergyConsumption() != values.electricityKwh()) {
      globalStats.setTotalEnergyConsumption(values.electricityKwh());
    }
  }

  private void writeHealthScore() {
    List<HealthScore.Maintenance> maintenance = machines.values().stream()
        .map(m -> new HealthScore.Maintenance(m.getLastMaintenance(), m.getMaintenanceDue(),
            m.getState() == MachineState.ERROR))
        .toList();
    int score = HealthScore.of(maintenance, LocalDate.now(today));
    if (globalStats.getHealthScore() != score) {
      globalStats.setHealthScore(score);
    }
  }
}
