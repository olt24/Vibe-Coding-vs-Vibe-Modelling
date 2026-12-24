/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.Constants;
import dtps.MachineState;
import dtps.machines.MachineType;
import dtps.mqtt.SignalEvent;
import dtps.mqtt.SignalValue;

import java.math.BigDecimal;
import java.time.Duration;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.logging.Logger;

/**
 * Applies accepted signals to in-memory snapshots of the machines (SRS Table 3.1) and keeps the
 * message counts and totals (MON-5). Knows nothing of broker or database. Thread-safe.
 */
@jsweet.lang.Erased
public final class MonitoringProcessor {

  private static final Logger LOG = Logger.getLogger(MonitoringProcessor.class.getName());

  /** What the processor needs to know about a registered machine. */
  @jsweet.lang.Erased
  public record Profile(String topic, String displayName, MachineType type,
                        double co2PerEvent, double electricityKwhPerEvent) {
  }

  @jsweet.lang.Erased
  public record StateChange(String topic, String displayName, MachineState from, MachineState to) {
  }

  /** A machine as the processor holds it; attributes carry the names of the domain model. */
  @jsweet.lang.Erased
  public record View(MachineState state, Map<String, Object> attributes, long accepted) {
  }

  @jsweet.lang.Erased
  public record Totals(double co2Emissions, double energyConsumption) {
  }

  /**
   * What changed since the last call, apart from states.
   *
   * @param attributes all attributes of every machine of which one changed, by machine topic
   * @param totals     the totals, if they changed
   */
  @jsweet.lang.Erased
  public record Changes(Map<String, Map<String, Object>> attributes, Optional<Totals> totals) {
  }

  @jsweet.lang.Erased
  public record Status(Map<String, Long> accepted, Totals totals, int queueLength, Duration longestDelay) {

    public String line() {
      StringBuilder line = new StringBuilder("Monitoring status: accepted ");
      String separator = "";
      for (Map.Entry<String, Long> machine : accepted.entrySet()) {
        line.append(separator).append(machine.getKey()).append('=').append(machine.getValue());
        separator = ", ";
      }
      return line.append(String.format(Locale.ROOT, "; CO2 %.2f g; energy %.2f kWh; queue %d; longest delay %d ms",
          totals.co2Emissions(), totals.energyConsumption(), queueLength, longestDelay.toMillis())).toString();
    }
  }

  private static final class Machine {
    private final Profile profile;
    private final Map<String, Object> attributes = new LinkedHashMap<>();
    private MachineState state = MachineState.STOPPED;
    private long accepted;
    private boolean changed;
    /** Latest values of the two signals that together make the belt run. */
    private boolean actForward;
    private boolean actBackward;

    private Machine(Profile profile) {
      this.profile = profile;
    }

    private void set(String attribute, Object value) {
      if (!Objects.equals(attributes.put(attribute, value), value)) {
        changed = true;
      }
    }
  }

  @jsweet.lang.Erased
  /** Signal to attribute, per machine type, for the signals whose value is taken as received. */
  private static final Map<MachineType, Map<String, String>> DIRECT = Map.of(
      MachineType.SORTING_LINE, Map.of(
          "sortingLineActMotorConveyor", "conveyorRunning",
          "sortingLineActCompressorOn", "compressorRunning",
          "sortingLineActRedEjector", "actRedEjector"),
      MachineType.VACUUM_GRIPPER, Map.of(
          "vacuumActVerticalUp", "actVerticalUp",
          "vacuumActVerticalDown", "actVerticalDown",
          "vacuumActRotRight", "actRotRight",
          "vacuumActRotLeft", "actRotLeft",
          "vacuumActArmOut", "actArmOut",
          "vacuumActArmIn", "actArmIn",
          "vacuumActCompressorOn", "compressorOn",
          "vacuumActValve", "valve"),
      MachineType.CONVEYOR_BELT, Map.of(),
      MachineType.MULTI_PROCESSING, Map.of(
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
      MachineType.HIGH_BAY, Map.of(
          "highbayActDown", "actDown",
          "highbayActUp", "actUp",
          "highbayActCantileverForward", "actCantileverForward",
          "highbayActCantileverBackward", "actCantileverBackward"));

  private final Map<String, Machine> machines = new LinkedHashMap<>();
  private BigDecimal co2 = BigDecimal.ZERO;
  private BigDecimal energy = BigDecimal.ZERO;
  private boolean totalsChanged;
  private long acceptedSinceStatus;
  private long longestDelayNanos;

  /** @param profiles the registered machines, in the order the status line lists them */
  public MonitoringProcessor(List<Profile> profiles) {
    for (Profile profile : profiles) {
      Machine machine = new Machine(profile);
      initialise(machine);
      machine.changed = false;
      machines.put(profile.topic(), machine);
    }
  }

  private static void initialise(Machine machine) {
    for (String attribute : DIRECT.get(machine.profile.type()).values()) {
      machine.set(attribute, false);
    }
    switch (machine.profile.type()) {
      case VACUUM_GRIPPER -> {
        machine.set("rotation", 0.0);
        machine.set("height", 0);
        machine.set("forward", 0);
      }
      case CONVEYOR_BELT -> {
        machine.set("forward", false);
        machine.set("conveyorRunning", false);
      }
      case MULTI_PROCESSING -> machine.set("conveyorRunning", false);
      default -> {
      }
    }
  }

  /**
   * Counts and applies one event.
   *
   * @param nowNanos {@link System#nanoTime()} at processing, to measure the delay
   * @return the state change the event caused, if any
   */
  public synchronized Optional<StateChange> process(SignalEvent event, long nowNanos) {
    Machine machine = machines.get(event.machineTopic());
    if (machine == null) {
      return Optional.empty();
    }
    acceptedSinceStatus++;
    longestDelayNanos = Math.max(longestDelayNanos, nowNanos - event.arrivalNanos());
    count(machine);
    MachineState before = machine.state;
    apply(machine, event.signal(), event.value());
    if (machine.state == before) {
      return Optional.empty();
    }
    LOG.info(machine.profile.displayName() + " state " + before + " -> " + machine.state);
    return Optional.of(new StateChange(event.machineTopic(), machine.profile.displayName(), before, machine.state));
  }

  private void count(Machine machine) {
    machine.accepted++;
    if (machine.accepted % Constants.STATS_UPDATE_INTERVAL == 0) {
      BigDecimal step = BigDecimal.valueOf(Constants.STATS_UPDATE_INTERVAL);
      co2 = co2.add(BigDecimal.valueOf(machine.profile.co2PerEvent()).multiply(step));
      energy = energy.add(BigDecimal.valueOf(machine.profile.electricityKwhPerEvent()).multiply(step));
      totalsChanged = true;
    }
  }

  private void apply(Machine machine, String signal, SignalValue value) {
    MachineType type = machine.profile.type();
    if (signal.equals("isExecuting")) {
      applyExecuting(machine, value);
    } else if (signal.equals("machine_feedback")) {
      if (value instanceof SignalValue.Feedback feedback) {
        applyFeedback(machine, feedback.status());
      }
    } else if (value instanceof SignalValue.Flag flag) {
      String attribute = DIRECT.get(type).get(signal);
      if (attribute != null) {
        machine.set(attribute, flag.value());
      } else if (type == MachineType.CONVEYOR_BELT) {
        applyBelt(machine, signal, flag.value());
      }
    } else if (value instanceof SignalValue.Count counter && type == MachineType.VACUUM_GRIPPER) {
      applyEncoder(machine, signal, counter.value());
    }
  }

  private static void applyExecuting(Machine machine, SignalValue value) {
    if (!(value instanceof SignalValue.Flag executing)) {
      machine.state = MachineState.ERROR;
      return;
    }
    machine.state = executing.value() ? MachineState.RUNNING : MachineState.STOPPED;
    MachineType type = machine.profile.type();
    if (type == MachineType.MULTI_PROCESSING) {
      machine.set("conveyorRunning", executing.value());
    } else if (!executing.value() && (type == MachineType.SORTING_LINE || type == MachineType.CONVEYOR_BELT)) {
      machine.set("conveyorRunning", false);
    }
  }

  private static void applyFeedback(Machine machine, String status) {
    for (MachineState state : MachineState.values()) {
      if (state.name().equals(status)
          && state != MachineState.UNINITIALIZED_ACTIVE && state != MachineState.INITIALIZED_ACTIVE) {
        machine.state = state;
      }
    }
  }

  private static void applyBelt(Machine machine, String signal, boolean value) {
    if (signal.equals("conveyorActForward")) {
      machine.actForward = value;
      machine.set("forward", value);
    } else if (signal.equals("conveyorActBackward")) {
      machine.actBackward = value;
    } else {
      return;
    }
    machine.set("conveyorRunning", machine.actForward || machine.actBackward);
  }

  private static void applyEncoder(Machine machine, String signal, long count) {
    switch (signal) {
      case "vacuumSensRotEncoderCounter" -> machine.set("rotation", ((count / 61.2 * 360) % 360 + 360) % 360);
      case "vacuumSensVerticalEncoderCounter" -> machine.set("height", millimetres(count));
      case "vacuumSensArmEncoderCounter" -> machine.set("forward", millimetres(count));
      default -> {
      }
    }
  }

  private static int millimetres(long count) {
    return Math.toIntExact(Math.round(count * 5 / 75.0));
  }

  public synchronized View view(String topic) {
    Machine machine = machines.get(topic);
    return new View(machine.state, new LinkedHashMap<>(machine.attributes), machine.accepted);
  }

  public synchronized Totals totals() {
    return new Totals(co2.doubleValue(), energy.doubleValue());
  }

  public synchronized Changes takeChanges() {
    Map<String, Map<String, Object>> changed = new LinkedHashMap<>();
    for (Machine machine : machines.values()) {
      if (machine.changed) {
        changed.put(machine.profile.topic(), new LinkedHashMap<>(machine.attributes));
        machine.changed = false;
      }
    }
    Optional<Totals> totals = totalsChanged ? Optional.of(totals()) : Optional.empty();
    totalsChanged = false;
    return new Changes(changed, totals);
  }

  @jsweet.lang.Erased
  /** A report, if messages were accepted since the previous one. */
  public synchronized Optional<Status> takeStatus(int queueLength) {
    if (acceptedSinceStatus == 0) {
      return Optional.empty();
    }
    Map<String, Long> accepted = new LinkedHashMap<>();
    for (Machine machine : new ArrayList<>(machines.values())) {
      accepted.put(machine.profile.displayName(), machine.accepted);
    }
    Status status = new Status(accepted, totals(), queueLength, Duration.ofNanos(longestDelayNanos));
    acceptedSinceStatus = 0;
    longestDelayNanos = 0;
    return Optional.of(status);
  }
}
