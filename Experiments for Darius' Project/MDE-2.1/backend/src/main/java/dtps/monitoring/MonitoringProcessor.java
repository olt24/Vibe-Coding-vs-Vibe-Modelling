/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.MachineState;
import dtps.ingestion.SignalEvent;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.function.LongSupplier;
import java.util.stream.Collectors;

/**
 * Applies events to the machines in memory, keeps the metrics and the figures of the status
 * line. Plain Java without broker or database. Its methods may be called from any thread.
 */
@jsweet.lang.Erased
public final class MonitoringProcessor {

  /** A state change of one machine, and when the message that caused it arrived. */
  @jsweet.lang.Erased
  public record StateChange(String mqttTopic, String displayName, MachineState from, MachineState to,
                            long arrivalNanos) {
  }

  /** A copy of everything that is written to the domain apart from the states. */
  @jsweet.lang.Erased
  public record Values(Map<String, Map<String, Object>> attributesByTopic,
                       double co2Grams, double electricityKwh) {
  }

  /** The machines by topic, in the order they were given. */
  private final Map<String, MachineSnapshot> machines = new LinkedHashMap<>();
  private final LineMetrics metrics = new LineMetrics();
  private final LongSupplier nanoTime;

  private long accepted;
  private long acceptedAtLastStatus;
  private long longestDelayNanos;

  /**
   * @param machinesInLineOrder one snapshot per registered machine
   * @param nanoTime            the clock of the events' arrival times, {@code System::nanoTime}
   */
  public MonitoringProcessor(List<MachineSnapshot> machinesInLineOrder, LongSupplier nanoTime) {
    machinesInLineOrder.forEach(machine -> machines.put(machine.mqttTopic(), machine));
    this.nanoTime = nanoTime;
  }

  /** Applies an accepted event to its machine and counts it. */
  public synchronized Optional<StateChange> process(SignalEvent event) {
    MachineSnapshot machine = machine(event.machineTopic());
    MachineState before = machine.state();
    boolean changed = SignalRules.apply(machine, event);
    metrics.count(machine);
    accepted++;
    recordDelay(event.arrivalNanos());
    return changed
        ? Optional.of(new StateChange(machine.mqttTopic(), machine.displayName(), before, machine.state(),
            event.arrivalNanos()))
        : Optional.empty();
  }

  /** Notes that something caused by a message that arrived then has just been finished. */
  public synchronized void recordDelay(long arrivalNanos) {
    longestDelayNanos = Math.max(longestDelayNanos, nanoTime.getAsLong() - arrivalNanos);
  }

  public synchronized MachineSnapshot machine(String mqttTopic) {
    MachineSnapshot machine = machines.get(mqttTopic);
    if (machine == null) {
      throw new IllegalArgumentException("no machine with topic " + mqttTopic);
    }
    return machine;
  }

  public synchronized Values values() {
    Map<String, Map<String, Object>> attributes = new LinkedHashMap<>();
    machines.forEach((topic, machine) -> attributes.put(topic, machine.values()));
    return new Values(attributes, metrics.co2Grams(), metrics.electricityKwh());
  }

  /**
   * The status line, or empty if no message was accepted since the previous one. The longest
   * delay covers the time since the previous line.
   */
  public synchronized Optional<String> statusLine(int queueLength) {
    if (accepted == acceptedAtLastStatus) {
      return Optional.empty();
    }
    List<String> counts = new ArrayList<>();
    machines.values().forEach(m -> counts.add(m.displayName() + "=" + m.acceptedMessages()));
    String line = String.format(Locale.ROOT,
        "Ingestion status: accepted %s; CO2 %.2f g; energy %.2f kWh; queue %d; longest delay %d ms",
        counts.stream().collect(Collectors.joining(", ")), metrics.co2Grams(), metrics.electricityKwh(),
        queueLength, longestDelayNanos / 1_000_000);
    acceptedAtLastStatus = accepted;
    longestDelayNanos = 0;
    return Optional.of(line);
  }
}
