package ftdt.ingest;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.ObjectReader;
import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;
import ftdt.ingest.MachineCatalog.MachineType;

import java.time.LocalDateTime;
import java.util.Objects;
import java.util.Optional;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Applies MQTT messages of the line to a {@link TwinState} (ING-2 to ING-5, Table 3.1). Invalid
 * messages are ignored; {@link #process} never throws (REL-1).
 */
public final class MessageProcessor {

  /** What happened to a message. */
  public enum Result {
    ACCEPTED,
    IGNORED
  }

  private static final Logger LOG = Logger.getLogger(MessageProcessor.class.getName());

  private static final int TOPIC_SEGMENTS = 7;
  private static final int MACHINE_SEGMENT = 3;
  private static final int SIGNAL_SEGMENT = 6;

  /** Upper bound of remembered unknown names, so that arbitrary topics cannot exhaust memory. */
  private static final int MAX_REMEMBERED_NAMES = 1000;

  private final ObjectReader json =
      new ObjectMapper().reader().with(DeserializationFeature.FAIL_ON_TRAILING_TOKENS);
  private final Set<String> reportedNames = ConcurrentHashMap.newKeySet();
  private final TwinState state;

  public MessageProcessor(TwinState state) {
    this.state = Objects.requireNonNull(state);
  }

  public TwinState state() {
    return state;
  }

  /** Applies one message that arrived at the given time. */
  public Result process(String topic, String payload, LocalDateTime arrival) {
    try {
      return apply(topic, payload, Objects.requireNonNull(arrival, "arrival"));
    } catch (Exception e) {
      LOG.log(Level.WARNING, "Could not process the message on topic " + topic, e);
      return Result.IGNORED;
    }
  }

  private Result apply(String topic, String payload, LocalDateTime arrival) {
    String[] segments = topic.split("/", -1);
    if (segments.length < TOPIC_SEGMENTS) {
      LOG.fine(() -> "Ignored short topic " + topic);
      return Result.IGNORED;
    }
    String machineName = segments[MACHINE_SEGMENT];
    String signal = segments[SIGNAL_SEGMENT];

    Optional<MachineType> type = MachineCatalog.typeOf(machineName);
    if (type.isEmpty()) {
      reportUnknown(machineName, "Ignoring unknown machine " + machineName);
      return Result.IGNORED;
    }
    if (!MachineCatalog.signalsOf(type.get()).contains(signal)) {
      reportUnknown(machineName + "/" + signal, "Ignoring unknown signal " + signal + " of " + machineName);
      return Result.IGNORED;
    }

    JsonNode value = valueOf(payload);
    if (value == null) {
      LOG.fine(() -> "Ignored payload without usable value on topic " + topic);
      return Result.IGNORED;
    }
    if (!hasExpectedType(signal, value)) {
      LOG.warning("Ignoring value of wrong type for " + signal + " of " + machineName + ": " + value);
      return Result.IGNORED;
    }

    boolean accepted = state.update(machineName, arrival, machine -> applySignal(machine, signal, value));
    return accepted ? Result.ACCEPTED : Result.IGNORED;
  }

  /** The first occurrence of a name is logged visibly, later ones only at debug level. */
  private void reportUnknown(String name, String message) {
    boolean first = reportedNames.size() < MAX_REMEMBERED_NAMES && reportedNames.add(name);
    LOG.log(first ? Level.INFO : Level.FINE, message);
  }

  /** The field {@code value} of a JSON object, or null if there is no boolean, number or string. */
  private JsonNode valueOf(String payload) {
    if (payload == null) {
      return null;
    }
    try {
      JsonNode root = json.readTree(payload);
      if (root == null || !root.isObject()) {
        return null;
      }
      JsonNode value = root.get("value");
      if (value == null || !(value.isBoolean() || value.isNumber() || value.isTextual())) {
        return null;
      }
      return value;
    } catch (JsonProcessingException e) {
      return null;
    }
  }

  private static boolean hasExpectedType(String signal, JsonNode value) {
    if (signal.equals("command")) {
      return value.isTextual();
    }
    if (signal.endsWith("EncoderCounter")) {
      return value.isNumber() && Double.isFinite(value.doubleValue());
    }
    return value.isBoolean();
  }

  private static boolean applySignal(MachineValues machine, String signal, JsonNode value) {
    if (signal.equals("isExecuting")) {
      machine.state = value.booleanValue() ? MachineState.RUNNING : MachineState.IDLE;
      if (machine instanceof MachineValues.ConveyorBelt belt) {
        belt.conveyorRunning = value.booleanValue();
      }
      return true;
    }
    if (machine instanceof MachineValues.SortingLine sorting) {
      return applySortingLine(sorting, signal, value);
    }
    if (machine instanceof MachineValues.VacuumGripper gripper) {
      applyVacuumGripper(gripper, signal, value.doubleValue());
    } else if (machine instanceof MachineValues.ConveyorBelt belt) {
      belt.forward = value.booleanValue();
    } else if (machine instanceof MachineValues.MultiProcessing processing) {
      applyMultiProcessing(processing, signal, value.booleanValue());
    } else if (machine instanceof MachineValues.HighBay highBay) {
      applyHighBay(highBay, signal, value);
    }
    return true;
  }

  private static boolean applySortingLine(MachineValues.SortingLine sorting, String signal, JsonNode value) {
    switch (signal) {
      case "sortingLineActMotorConveyor" -> sorting.conveyorRunning = value.booleanValue();
      case "command" -> {
        String command = value.textValue();
        for (Colour colour : new Colour[] {Colour.RED, Colour.BLUE, Colour.WHITE}) {
          if (command.contains("<Color." + colour.name() + ":")) {
            sorting.colorPresent = colour;
          }
        }
      }
      case "sortingLineActRedEjector", "sortingLineActBlueEjector", "sortingLineActWhiteEjector" -> {
        if (value.booleanValue()) {
          if (sorting.colorPresent == Colour.NONE) {
            LOG.fine(() -> "Ignored " + signal + " while no colour is present");
            return false;
          }
          sorting.ejectedToBranch = branchOf(sorting.colorPresent);
        }
      }
      default -> throw new IllegalStateException("No rule for signal " + signal);
    }
    return true;
  }

  private static Branch branchOf(Colour colour) {
    return switch (colour) {
      case BLUE -> Branch.LEFT;
      case RED -> Branch.MIDDLE;
      case WHITE -> Branch.RIGHT;
      case NONE -> Branch.NONE;
    };
  }

  private static void applyVacuumGripper(MachineValues.VacuumGripper gripper, String signal, double count) {
    switch (signal) {
      case "vacuumSensRotEncoderCounter" -> gripper.rotation = degrees(count);
      case "vacuumSensVerticalEncoderCounter" -> gripper.height = millimetres(count);
      case "vacuumSensArmEncoderCounter" -> gripper.forward = millimetres(count);
      default -> throw new IllegalStateException("No rule for signal " + signal);
    }
  }

  /** (c / 61.2 * 360) mod 360, in [0, 360). */
  private static double degrees(double count) {
    double degrees = (count / 61.2 * 360) % 360;
    if (!Double.isFinite(degrees)) {
      throw new ArithmeticException("Rotation count out of range: " + count);
    }
    if (degrees < 0) {
      degrees += 360;
    }
    return degrees >= 360 ? 0 : degrees;
  }

  /** round(c * 5 / 75) mm. */
  private static int millimetres(double count) {
    return Math.toIntExact(Math.round(count * 5 / 75));
  }

  private static void applyMultiProcessing(MachineValues.MultiProcessing processing, String signal, boolean value) {
    switch (signal) {
      case "multiProcessingSensVacuumGripperAtOven" -> moveGripper(processing, value, GripperPosition.OVEN);
      case "multiProcessingSensVacuumGripperAtTurntable" ->
          moveGripper(processing, value, GripperPosition.TURNTABLE);
      case "multiProcessingActGripperToOven", "multiProcessingActGripperToTurntable" ->
          moveGripper(processing, value, GripperPosition.MOVING);
      case "multiProcessingSensTurntablePosVacuum" -> processing.turntablePosVacuum = value;
      case "multiProcessingSensTurntablePosBelt" -> processing.turntablePosBelt = value;
      case "multiProcessingSensTurntablePosSaw" -> processing.turntablePosSaw = value;
      case "multiProcessingSensOven" -> processing.sensOven = value;
      case "multiProcessingOvenLight" -> processing.ovenLight = value;
      case "multiProcessingCompressor" -> processing.compressorOn = value;
      default -> throw new IllegalStateException("No rule for signal " + signal);
    }
  }

  /** The position signals only count when their value is true. */
  private static void moveGripper(MachineValues.MultiProcessing processing, boolean value, GripperPosition position) {
    if (value) {
      processing.gripperPosition = position;
    }
  }

  private static void applyHighBay(MachineValues.HighBay highBay, String signal, JsonNode value) {
    switch (signal) {
      case "highbayActCantileverForward" -> highBay.cantileverForward = value.booleanValue();
      case "highbayActCantileverBackward" -> highBay.cantileverBackward = value.booleanValue();
      case "highbayActUp" -> highBay.cantileverUp = value.booleanValue();
      case "highbayActDown" -> highBay.cantileverDown = value.booleanValue();
      case "highbayActConveyorForward" -> highBay.conveyorForward = value.booleanValue();
      case "highbayActConveyorBackward" -> highBay.conveyorBackward = value.booleanValue();
      case "highbaySensHorizontalEncoderCounter" -> highBay.horizontal = encoderCounts(value);
      case "highbaySensVerticalEncoderCounter" -> highBay.height = encoderCounts(value);
      default -> throw new IllegalStateException("No rule for signal " + signal);
    }
  }

  private static long encoderCounts(JsonNode value) {
    boolean tooLarge = value.isIntegralNumber()
        ? !value.canConvertToLong()
        : Math.abs(value.doubleValue()) >= Long.MAX_VALUE;
    if (tooLarge) {
      throw new ArithmeticException("Encoder count out of range: " + value);
    }
    return value.isIntegralNumber() ? value.longValue() : Math.round(value.doubleValue());
  }
}
