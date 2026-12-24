/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.MachineState;
import dtps.ingestion.SignalEvent;
import dtps.ingestion.SignalValue;

import java.util.EnumMap;
import java.util.Map;
import java.util.Set;

/**
 * The rules of SRS Table 3.1: what one signal changes on a machine of a given type. A signal
 * without a rule for that type changes nothing.
 */
@jsweet.lang.Erased
final class SignalRules {

  private static final Set<MachineState> IGNORED_FEEDBACK =
      Set.of(MachineState.UNINITIALIZED_ACTIVE, MachineState.INITIALIZED_ACTIVE);

  /** Per type, the signals whose boolean value an attribute takes unchanged. */
  private static final Map<MachineKind, Map<String, String>> COPIED_FLAGS = new EnumMap<>(Map.of(
      MachineKind.SORTING_LINE, Map.of(
          "sortingLineActMotorConveyor", "conveyorRunning",
          "sortingLineActCompressorOn", "compressorRunning",
          "sortingLineActRedEjector", "actRedEjector"),
      MachineKind.VACUUM_GRIPPER, Map.of(
          "vacuumActVerticalUp", "actVerticalUp",
          "vacuumActVerticalDown", "actVerticalDown",
          "vacuumActRotRight", "actRotRight",
          "vacuumActRotLeft", "actRotLeft",
          "vacuumActArmOut", "actArmOut",
          "vacuumActArmIn", "actArmIn",
          "vacuumActCompressorOn", "compressorOn",
          "vacuumActValve", "valve"),
      MachineKind.CONVEYOR_BELT, Map.of(
          "conveyorActForward", "forward"),
      MachineKind.MULTI_PROCESSING, Map.of(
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
      MachineKind.HIGH_BAY, Map.of(
          "highbayActDown", "actDown",
          "highbayActUp", "actUp",
          "highbayActCantileverForward", "actCantileverForward",
          "highbayActCantileverBackward", "actCantileverBackward")));

  private SignalRules() {
  }

  /** @return whether the machine's state changed */
  static boolean apply(MachineSnapshot machine, SignalEvent event) {
    String signal = event.signal();
    SignalValue value = event.value();
    switch (signal) {
      case "isExecuting" -> {
        return applyIsExecuting(machine, value);
      }
      case "machine_feedback" -> {
        return value instanceof SignalValue.Feedback feedback && applyFeedback(machine, feedback.status());
      }
      default -> {
        if (value instanceof SignalValue.Flag flag) {
          applyFlag(machine, signal, flag.value());
        } else if (value instanceof SignalValue.IntegerValue counter) {
          applyCounter(machine, signal, counter.value());
        }
        return false;
      }
    }
  }

  private static boolean applyIsExecuting(MachineSnapshot machine, SignalValue value) {
    if (!(value instanceof SignalValue.Flag flag)) {
      // unreadable: only the state changes
      return machine.setState(MachineState.ERROR);
    }
    boolean executing = flag.value();
    if (machine.kind() == MachineKind.MULTI_PROCESSING) {
      machine.set("conveyorRunning", executing);
    } else if (!executing
        && (machine.kind() == MachineKind.SORTING_LINE || machine.kind() == MachineKind.CONVEYOR_BELT)) {
      machine.set("conveyorRunning", false);
    }
    return machine.setState(executing ? MachineState.RUNNING : MachineState.STOPPED);
  }

  private static boolean applyFeedback(MachineSnapshot machine, String status) {
    for (MachineState state : MachineState.values()) {
      if (state.name().equals(status)) {
        return !IGNORED_FEEDBACK.contains(state) && machine.setState(state);
      }
    }
    return false;
  }

  private static void applyFlag(MachineSnapshot machine, String signal, boolean value) {
    String attribute = COPIED_FLAGS.get(machine.kind()).get(signal);
    if (attribute != null) {
      machine.set(attribute, value);
    }
    if (machine.kind() == MachineKind.CONVEYOR_BELT) {
      if (signal.equals("conveyorActForward")) {
        machine.beltForwardActuator = value;
      } else if (signal.equals("conveyorActBackward")) {
        machine.beltBackwardActuator = value;
      } else {
        return;
      }
      machine.set("conveyorRunning", machine.beltForwardActuator || machine.beltBackwardActuator);
    }
  }

  private static void applyCounter(MachineSnapshot machine, String signal, long count) {
    if (machine.kind() != MachineKind.VACUUM_GRIPPER) {
      return;
    }
    switch (signal) {
      case "vacuumSensRotEncoderCounter" -> machine.set("rotation", rotation(count));
      case "vacuumSensVerticalEncoderCounter" -> machine.set("height", millimetres(count));
      case "vacuumSensArmEncoderCounter" -> machine.set("forward", millimetres(count));
      default -> {
        // no rule
      }
    }
  }

  /** (count / 61.2 * 360) mod 360, in [0, 360). */
  static double rotation(long count) {
    double degrees = (count / 61.2 * 360) % 360;
    if (degrees < 0) {
      degrees += 360;
    }
    // adding 360 to a tiny negative remainder can round to 360 itself
    return degrees >= 360 ? 0.0 : degrees + 0.0; // + 0.0 turns -0.0 into 0.0
  }

  /** round(count * 5 / 75), kept within the range of int. */
  static int millimetres(long count) {
    long rounded = Math.round(count * 5.0 / 75.0);
    return (int) Math.max(Integer.MIN_VALUE, Math.min(Integer.MAX_VALUE, rounded));
  }
}
