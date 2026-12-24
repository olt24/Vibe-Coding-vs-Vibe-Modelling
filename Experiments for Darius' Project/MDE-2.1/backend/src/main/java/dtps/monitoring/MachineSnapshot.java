/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.MachineState;

import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Objects;

/**
 * The values of one monitored machine in memory, starting like a registered machine. It is
 * not thread safe; {@link MonitoringProcessor} guards it.
 */
@jsweet.lang.Erased
public final class MachineSnapshot {

  private final MachineKind kind;
  private final String mqttTopic;
  private final String displayName;
  private final double co2PerEvent;
  private final double electricityKwhPerEvent;
  private final Map<String, Object> values;

  private MachineState state = MachineState.STOPPED;
  /** The latest values of the belt's two actuators, from which conveyorRunning follows. */
  boolean beltForwardActuator;
  boolean beltBackwardActuator;
  /** Accepted messages since the backend started. */
  long acceptedMessages;

  public MachineSnapshot(MachineKind kind, String mqttTopic, String displayName,
                         double co2PerEvent, double electricityKwhPerEvent) {
    this.kind = kind;
    this.mqttTopic = mqttTopic;
    this.displayName = displayName;
    this.co2PerEvent = co2PerEvent;
    this.electricityKwhPerEvent = electricityKwhPerEvent;
    this.values = new LinkedHashMap<>(kind.initialValues());
  }

  public MachineKind kind() {
    return kind;
  }

  public String mqttTopic() {
    return mqttTopic;
  }

  public String displayName() {
    return displayName;
  }

  public double co2PerEvent() {
    return co2PerEvent;
  }

  public double electricityKwhPerEvent() {
    return electricityKwhPerEvent;
  }

  public MachineState state() {
    return state;
  }

  /** @return whether the state changed */
  boolean setState(MachineState newState) {
    boolean changed = state != newState;
    state = Objects.requireNonNull(newState);
    return changed;
  }

  public long acceptedMessages() {
    return acceptedMessages;
  }

  /** The value of an attribute of this machine's type: a Boolean, Integer or Double. */
  public Object value(String attribute) {
    return Objects.requireNonNull(values.get(attribute), () -> kind + " has no attribute " + attribute);
  }

  /** A copy of all attributes of this machine's type. */
  public Map<String, Object> values() {
    return new LinkedHashMap<>(values);
  }

  void set(String attribute, Object value) {
    Object old = value(attribute);
    if (old.getClass() != value.getClass()) {
      throw new IllegalArgumentException(attribute + " of " + kind + " is no " + value.getClass().getSimpleName());
    }
    values.put(attribute, value);
  }
}
