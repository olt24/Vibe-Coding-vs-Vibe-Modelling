package ftdt.ingest;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;
import ftdt.ingest.MachineCatalog.MachineType;
import java.time.LocalDateTime;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Applies MQTT messages to an in-memory {@link TwinState} (SRS ING-2 to ING-5, Table 3.1).
 * Pure Java: no broker, no database. {@link #process} never throws.
 */
@jsweet.lang.Erased
public final class MessageProcessor {

  private static final Logger LOG = Logger.getLogger(MessageProcessor.class.getName());
  private static final ObjectMapper JSON = new ObjectMapper();

  /** Number of "/" separated segments a topic needs (machine is 4, signal is 7). */
  private static final int MIN_SEGMENTS = 7;

  private final TwinState twinState;

  /** Causes already logged at WARNING; repeats are logged at FINE (M-1 repeats them thousands of times). */
  private final Set<String> warnedCauses = ConcurrentHashMap.newKeySet();

  public MessageProcessor() {
    this(new TwinState());
  }

  public MessageProcessor(TwinState twinState) {
    this.twinState = twinState;
  }

  public TwinState state() {
    return twinState;
  }

  /**
   * Processes one message. Never throws: every error is logged and the message is dropped, so
   * the next message is unaffected (REL-1).
   */
  public Outcome process(String topic, String payload, LocalDateTime arrival) {
    try {
      if (topic == null || payload == null || arrival == null) {
        LOG.log(Level.FINE, "Message ignored: missing topic, payload or arrival time");
        return Outcome.IGNORED;
      }
      String[] seg = topic.split("/", -1);
      if (seg.length < MIN_SEGMENTS) {
        LOG.log(Level.FINE, "Message ignored: fewer than 7 topic segments: {0}", topic);
        return Outcome.IGNORED;
      }
      String machine = seg[3];
      String signal = seg[6];

      JsonNode value = parseValue(payload);
      if (value == null) {
        LOG.log(Level.FINE, "Message ignored: payload is no JSON object with a usable value: {0}",
            topic);
        return Outcome.IGNORED;
      }
      if (!MachineCatalog.typeOf(machine).isPresent()) {
        logIgnored("machine:" + machine, "Message ignored: unknown machine " + machine
            + " (topic " + topic + ")");
        return Outcome.IGNORED;
      }
      if (!MachineCatalog.isAllowedSignal(machine, signal)) {
        logIgnored("signal:" + machine + "/" + signal,
            "Message ignored: signal " + signal + " is not in Table 3.1 for " + machine);
        return Outcome.IGNORED;
      }
      synchronized (twinState) {
        TwinValues tv = twinState.live(machine);
        boolean ok = apply(tv, machine, signal, value);
        if (!ok) {
          return Outcome.IGNORED;
        }
        tv.timestamp = arrival;
        twinState.markChanged(machine);
        return Outcome.APPLIED;
      }
    } catch (Exception e) {
      LOG.log(Level.WARNING, "Message processing failed for topic " + topic, e);
      return Outcome.FAILED;
    }
  }

  /** The {@code value} of a JSON object payload if it is a boolean, number or string. */
  private static JsonNode parseValue(String payload) {
    JsonNode root;
    try {
      root = JSON.readTree(payload);
    } catch (JsonProcessingException e) {
      return null;
    }
    if (root == null || !root.isObject()) {
      return null;
    }
    JsonNode v = root.get("value");
    if (v == null || !(v.isBoolean() || v.isNumber() || v.isTextual())) {
      return null;
    }
    return v;
  }

  /** Applies a signal; returns false if the message changes nothing (and was ignored). */
  private boolean apply(TwinValues tv, String machine, String signal, JsonNode v) {
    if ("isExecuting".equals(signal)) {
      if (!requireBoolean(machine, signal, v)) {
        return false;
      }
      twinState.setState(tv, v.booleanValue() ? MachineState.RUNNING : MachineState.IDLE);
      if (tv.type() == MachineType.CONVEYOR_BELT) {
        tv.conveyorRunning = v.booleanValue();
      }
      return true;
    }
    switch (tv.type()) {
      case SORTING_LINE:
        return applySortingLine(tv, machine, signal, v);
      case VACUUM_GRIPPER:
        return applyVacuumGripper(tv, machine, signal, v);
      case CONVEYOR_BELT:
        return applyConveyorBelt(tv, machine, signal, v);
      case MULTI_PROCESSING:
        return applyMultiProcessing(tv, machine, signal, v);
      default:
        return applyHighBay(tv, machine, signal, v);
    }
  }

  private boolean applySortingLine(TwinValues tv, String machine, String signal, JsonNode v) {
    switch (signal) {
      case "sortingLineActMotorConveyor":
        if (!requireBoolean(machine, signal, v)) {
          return false;
        }
        tv.conveyorRunning = v.booleanValue();
        return true;
      case "command":
        if (!requireText(machine, signal, v)) {
          return false;
        }
        String cmd = v.textValue();
        if (cmd.contains("<Color.RED:")) {
          tv.colorPresent = Colour.RED;
        } else if (cmd.contains("<Color.BLUE:")) {
          tv.colorPresent = Colour.BLUE;
        } else if (cmd.contains("<Color.WHITE:")) {
          tv.colorPresent = Colour.WHITE;
        }
        return true;
      case "sortingLineActRedEjector":
      case "sortingLineActBlueEjector":
      case "sortingLineActWhiteEjector":
        if (!requireBoolean(machine, signal, v)) {
          return false;
        }
        if (!v.booleanValue()) {
          return true; // value false leaves the branch unchanged
        }
        if (tv.colorPresent == Colour.NONE) {
          LOG.log(Level.FINE, "Ejector ignored while no colour is present on {0}", machine);
          return false;
        }
        tv.ejectedToBranch = branchOf(tv.colorPresent);
        return true;
      default:
        return false;
    }
  }

  private static Branch branchOf(Colour colour) {
    switch (colour) {
      case BLUE:
        return Branch.LEFT;
      case RED:
        return Branch.MIDDLE;
      default:
        return Branch.RIGHT;
    }
  }

  private boolean applyVacuumGripper(TwinValues tv, String machine, String signal, JsonNode v) {
    if (!requireNumber(machine, signal, v)) {
      return false;
    }
    double c = v.doubleValue();
    switch (signal) {
      case "vacuumSensRotEncoderCounter":
        tv.rotation = ((c / 61.2 * 360) % 360 + 360) % 360;
        return true;
      case "vacuumSensVerticalEncoderCounter":
        tv.gripperHeight = (int) Math.round(c * 5 / 75);
        return true;
      case "vacuumSensArmEncoderCounter":
        tv.armForward = (int) Math.round(c * 5 / 75);
        return true;
      default:
        return false;
    }
  }

  private boolean applyConveyorBelt(TwinValues tv, String machine, String signal, JsonNode v) {
    if ("conveyorActForward".equals(signal)) {
      if (!requireBoolean(machine, signal, v)) {
        return false;
      }
      tv.beltForward = v.booleanValue();
      return true;
    }
    return false;
  }

  private boolean applyMultiProcessing(TwinValues tv, String machine, String signal, JsonNode v) {
    if (!requireBoolean(machine, signal, v)) {
      return false;
    }
    boolean b = v.booleanValue();
    switch (signal) {
      case "multiProcessingSensVacuumGripperAtOven":
        if (b) {
          tv.gripperPosition = GripperPosition.OVEN;
        }
        return true;
      case "multiProcessingSensVacuumGripperAtTurntable":
        if (b) {
          tv.gripperPosition = GripperPosition.TURNTABLE;
        }
        return true;
      case "multiProcessingActGripperToOven":
      case "multiProcessingActGripperToTurntable":
        if (b) {
          tv.gripperPosition = GripperPosition.MOVING;
        }
        return true;
      case "multiProcessingSensTurntablePosVacuum":
        tv.turntablePosVacuum = b;
        return true;
      case "multiProcessingSensTurntablePosBelt":
        tv.turntablePosBelt = b;
        return true;
      case "multiProcessingSensTurntablePosSaw":
        tv.turntablePosSaw = b;
        return true;
      case "multiProcessingSensOven":
        tv.sensOven = b;
        return true;
      case "multiProcessingOvenLight":
        tv.ovenLight = b;
        return true;
      case "multiProcessingCompressor":
        tv.compressorOn = b;
        return true;
      default:
        return false;
    }
  }

  private boolean applyHighBay(TwinValues tv, String machine, String signal, JsonNode v) {
    if ("highbaySensHorizontalEncoderCounter".equals(signal)) {
      if (!requireNumber(machine, signal, v)) {
        return false;
      }
      tv.bayHorizontal = Math.round(v.doubleValue());
      return true;
    }
    if ("highbaySensVerticalEncoderCounter".equals(signal)) {
      if (!requireNumber(machine, signal, v)) {
        return false;
      }
      tv.bayHeight = Math.round(v.doubleValue());
      return true;
    }
    if (!requireBoolean(machine, signal, v)) {
      return false;
    }
    boolean b = v.booleanValue();
    switch (signal) {
      case "highbayActCantileverForward":
        tv.cantileverForward = b;
        return true;
      case "highbayActCantileverBackward":
        tv.cantileverBackward = b;
        return true;
      case "highbayActUp":
        tv.cantileverUp = b;
        return true;
      case "highbayActDown":
        tv.cantileverDown = b;
        return true;
      case "highbayActConveyorForward":
        tv.conveyorForward = b;
        return true;
      case "highbayActConveyorBackward":
        tv.conveyorBackward = b;
        return true;
      default:
        return false;
    }
  }

  private boolean requireBoolean(String machine, String signal, JsonNode v) {
    return require(v.isBoolean(), "boolean", machine, signal, v);
  }

  private boolean requireNumber(String machine, String signal, JsonNode v) {
    return require(v.isNumber(), "number", machine, signal, v);
  }

  private boolean requireText(String machine, String signal, JsonNode v) {
    return require(v.isTextual(), "string", machine, signal, v);
  }

  private boolean require(boolean ok, String expected, String machine, String signal,
      JsonNode v) {
    if (!ok) {
      logIgnored("type:" + machine + "/" + signal + "/" + expected,
          "Message ignored: signal " + signal + " of " + machine + " needs a " + expected
              + " value, got " + v.getNodeType());
    }
    return ok;
  }

  /**
   * Logs an ignored message: the first occurrence of each distinct cause at WARNING, repeats at
   * FINE, so that a stream with many unsupported signals does not flood the log (the ignored
   * counter still counts every message).
   */
  private void logIgnored(String cause, String message) {
    if (warnedCauses.add(cause)) {
      LOG.log(Level.WARNING, message + " (further messages with this cause are logged at FINE)");
    } else {
      LOG.log(Level.FINE, message);
    }
  }
}
