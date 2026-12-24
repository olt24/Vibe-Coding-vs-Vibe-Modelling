package dtps.monitoring;

import dtps.DtpsConstants;
import dtps.MachineState;
import dtps.ingest.SignalEvent;
import dtps.ingest.SignalValue;
import dtps.ingest.SignalValue.BooleanValue;
import dtps.ingest.SignalValue.FeedbackValue;
import dtps.ingest.SignalValue.IntegerValue;
import dtps.ingest.SignalValue.UnreadableExecution;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Set;

/**
 * The monitored machines and global totals in memory, changed by the rules of SRS Table 3.1 and
 * MON-5. Attributes are keyed by the names of the domain attributes. All methods are synchronised:
 * one thread applies events while another one copies the results.
 */
public final class MonitoringModel {

  public record MachineDefinition(String topic, String type, String displayName,
                                  double co2PerEvent, double electricityKwhPerEvent) {
  }

  public record StateChange(String topic, MachineState from, MachineState to, long arrivalNanos) {
  }

  public record MachineView(String topic, MachineState state, Map<String, Object> attributes, long accepted) {
  }

  public record Totals(double co2Grams, double energyKwh) {
  }

  /** @param accepted accepted messages by display name, in the order of the definitions */
  public record Status(Map<String, Long> accepted, Totals totals, long longestDelayNanos) {
  }

  private static final String SORTING_LINE = "SortingLine";
  private static final String VACUUM_GRIPPER = "VacuumGripper";
  private static final String CONVEYOR_BELT = "ConveyorBelt";
  private static final String MULTI_PROCESSING = "MultiProcessingwithOven";
  private static final String HIGH_BAY = "HighBay";

  private static final String CONVEYOR_RUNNING = "conveyorRunning";
  private static final String FORWARD = "forward";

  /** Signals whose boolean value is taken over into one attribute, per machine type. */
  private static final Map<String, Map<String, String>> BOOLEAN_SIGNALS = Map.of(
      SORTING_LINE, Map.of(
          "sortingLineActMotorConveyor", CONVEYOR_RUNNING,
          "sortingLineActCompressorOn", "compressorRunning",
          "sortingLineActRedEjector", "actRedEjector"),
      VACUUM_GRIPPER, Map.of(
          "vacuumActVerticalUp", "actVerticalUp",
          "vacuumActVerticalDown", "actVerticalDown",
          "vacuumActRotRight", "actRotRight",
          "vacuumActRotLeft", "actRotLeft",
          "vacuumActArmOut", "actArmOut",
          "vacuumActArmIn", "actArmIn",
          "vacuumActCompressorOn", "compressorOn",
          "vacuumActValve", "valve"),
      CONVEYOR_BELT, Map.of(),
      MULTI_PROCESSING, Map.of(
          "multiProcessingActOvenInward", "actOvenInward",
          "multiProcessingSensOven", "sensOven",
          "multiProcessingOvenLight", "ovenLight",
          "multiProcessingActGripperToOven", "actGripperToOven",
          "multiProcessingSensTurntablePosVacuum", "sensTurntablePosVacuum",
          "multiProcessingActRotClockwise", "actRotClockwise",
          "multiProcessingSensTurntablePosSaw", "sensTurntablePosSaw",
          "multiProcessingActSaw", "actSaw",
          "multiProcessingActConveyorForward", "conveyorForward",
          "multiProcessingCompressor", "compressor"),
      HIGH_BAY, Map.of(
          "highbayActDown", "actDown",
          "highbayActUp", "actUp",
          "highbayActCantileverForward", "actCantileverForward",
          "highbayActCantileverBackward", "actCantileverBackward"));

  private static final Set<MachineState> IGNORED_FEEDBACK =
      Set.of(MachineState.UNINITIALIZED_ACTIVE, MachineState.INITIALIZED_ACTIVE);

  private static final class Machine {
    final MachineDefinition definition;
    final Map<String, Object> attributes = new LinkedHashMap<>();
    MachineState state = MachineState.STOPPED;
    long accepted;
    boolean actBackward;  // latest conveyorActBackward of a belt, not an attribute

    Machine(MachineDefinition definition) {
      this.definition = definition;
      Map<String, String> signals = BOOLEAN_SIGNALS.get(definition.type());
      if (signals == null) {
        throw new IllegalArgumentException("No monitoring rules for machine type " + definition.type());
      }
      signals.values().forEach(attribute -> attributes.put(attribute, false));
      switch (definition.type()) {
        case VACUUM_GRIPPER -> {
          attributes.put("rotation", 0.0);
          attributes.put("height", 0);
          attributes.put(FORWARD, 0);
        }
        case CONVEYOR_BELT -> {
          attributes.put(FORWARD, false);
          attributes.put(CONVEYOR_RUNNING, false);
        }
        case MULTI_PROCESSING -> attributes.put(CONVEYOR_RUNNING, false);
        default -> {
        }
      }
    }
  }

  private final Map<String, Machine> machines = new LinkedHashMap<>();
  private double co2Grams;
  private double energyKwh;
  private boolean changed;
  private boolean acceptedSinceStatus;
  private long longestDelayNanos;

  public MonitoringModel(List<MachineDefinition> definitions) {
    definitions.forEach(definition -> machines.put(definition.topic(), new Machine(definition)));
  }

  /**
   * Applies one accepted event.
   *
   * @param nowNanos {@link System#nanoTime()} of the processing
   * @return the change of the machine's state, if the event caused one
   */
  public synchronized Optional<StateChange> apply(SignalEvent event, long nowNanos) {
    Machine machine = machines.get(event.machineTopic());
    if (machine == null) {
      return Optional.empty();
    }
    count(machine);
    acceptedSinceStatus = true;
    changed = true;
    recordDelay(nowNanos - event.arrivalNanos());

    MachineState before = machine.state;
    switch (event.signal()) {
      case "isExecuting" -> executing(machine, event.value());
      case "machine_feedback" -> feedback(machine, event.value());
      default -> measurement(machine, event.signal(), event.value());
    }
    return machine.state == before
        ? Optional.empty()
        : Optional.of(new StateChange(event.machineTopic(), before, machine.state, event.arrivalNanos()));
  }

  public synchronized void recordDelay(long nanos) {
    longestDelayNanos = Math.max(longestDelayNanos, nanos);
  }

  public synchronized List<MachineView> machines() {
    List<MachineView> views = new ArrayList<>();
    machines.forEach((topic, machine) -> views.add(
        new MachineView(topic, machine.state, new LinkedHashMap<>(machine.attributes), machine.accepted)));
    return views;
  }

  public synchronized Totals totals() {
    return new Totals(co2Grams, energyKwh);
  }

  public synchronized MachineDefinition definition(String topic) {
    return machines.get(topic).definition;
  }

  /** True once after events have been applied; used to skip writing when nothing happened. */
  public synchronized boolean takeChanged() {
    boolean result = changed;
    changed = false;
    return result;
  }

  /** The figures of the next status line, empty if nothing was accepted since the previous one. */
  public synchronized Optional<Status> takeStatus() {
    if (!acceptedSinceStatus) {
      return Optional.empty();
    }
    Map<String, Long> accepted = new LinkedHashMap<>();
    machines.values().forEach(machine -> accepted.put(machine.definition.displayName(), machine.accepted));
    Status status = new Status(accepted, totals(), longestDelayNanos);
    acceptedSinceStatus = false;
    longestDelayNanos = 0;
    return Optional.of(status);
  }

  private void count(Machine machine) {
    machine.accepted++;
    if (machine.accepted % DtpsConstants.STATS_UPDATE_INTERVAL == 0) {
      co2Grams += DtpsConstants.STATS_UPDATE_INTERVAL * machine.definition.co2PerEvent();
      energyKwh += DtpsConstants.STATS_UPDATE_INTERVAL * machine.definition.electricityKwhPerEvent();
    }
  }

  private static void executing(Machine machine, SignalValue value) {
    if (value instanceof UnreadableExecution) {
      machine.state = MachineState.ERROR;
    } else if (value instanceof BooleanValue executing) {
      machine.state = executing.value() ? MachineState.RUNNING : MachineState.STOPPED;
      String type = machine.definition.type();
      if (type.equals(MULTI_PROCESSING)) {
        machine.attributes.put(CONVEYOR_RUNNING, executing.value());
      } else if (!executing.value() && (type.equals(SORTING_LINE) || type.equals(CONVEYOR_BELT))) {
        machine.attributes.put(CONVEYOR_RUNNING, false);
      }
    }
  }

  private static void feedback(Machine machine, SignalValue value) {
    if (value instanceof FeedbackValue feedback) {
      Arrays.stream(MachineState.values())
          .filter(state -> state.name().equals(feedback.status()) && !IGNORED_FEEDBACK.contains(state))
          .findFirst()
          .ifPresent(state -> machine.state = state);
    }
  }

  private static void measurement(Machine machine, String signal, SignalValue value) {
    String type = machine.definition.type();
    if (value instanceof BooleanValue flag) {
      if (type.equals(CONVEYOR_BELT)) {
        belt(machine, signal, flag.value());
        return;
      }
      String attribute = BOOLEAN_SIGNALS.get(type).get(signal);
      if (attribute != null) {
        machine.attributes.put(attribute, flag.value());
      }
    } else if (value instanceof IntegerValue count && type.equals(VACUUM_GRIPPER)) {
      encoder(machine, signal, count.value());
    }
  }

  private static void belt(Machine machine, String signal, boolean value) {
    if (signal.equals("conveyorActForward")) {
      machine.attributes.put(FORWARD, value);
    } else if (signal.equals("conveyorActBackward")) {
      machine.actBackward = value;
    } else {
      return;
    }
    machine.attributes.put(CONVEYOR_RUNNING, (Boolean) machine.attributes.get(FORWARD) || machine.actBackward);
  }

  private static void encoder(Machine machine, String signal, long count) {
    switch (signal) {
      case "vacuumSensRotEncoderCounter" -> {
        double degrees = (count / 61.2 * 360) % 360;
        machine.attributes.put("rotation", degrees < 0 ? degrees + 360 : degrees);
      }
      case "vacuumSensVerticalEncoderCounter" -> machine.attributes.put("height", millimetres(count));
      case "vacuumSensArmEncoderCounter" -> machine.attributes.put(FORWARD, millimetres(count));
      default -> {
      }
    }
  }

  private static int millimetres(long count) {
    return Math.toIntExact(Math.round(count * 5 / 75.0));
  }
}
