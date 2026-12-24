/* (c) https://github.com/MontiCore/monticore */

package ftdt.ingest;

import com.fasterxml.jackson.databind.JsonNode;
import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;

/**
 * The rules of SRS Table 3.1: which value type each signal carries and how a signal value changes
 * the record of a machine. The caller has already checked that the signal belongs to the machine
 * type and that the value has the expected kind.
 */
@jsweet.lang.Erased
final class Table31Rules {

  /** Kind of the JSON value a signal carries. */
  enum Kind {
    BOOLEAN,
    NUMBER,
    STRING
  }

  private Table31Rules() {
  }

  /** The kind of value the signal carries. */
  static Kind kindOf(String signal) {
    if ("command".equals(signal)) {
      return Kind.STRING;
    }
    if (signal.endsWith("EncoderCounter")) {
      return Kind.NUMBER;
    }
    return Kind.BOOLEAN;
  }

  /** True if the JSON value has the given kind; numbers must be finite. */
  static boolean matches(Kind kind, JsonNode value) {
    switch (kind) {
      case BOOLEAN:
        return value.isBoolean();
      case NUMBER:
        return value.isNumber() && Double.isFinite(value.asDouble());
      case STRING:
        return value.isTextual();
      default:
        return false;
    }
  }

  /** Applies a validated signal value to the record of its machine. */
  static void apply(MachineRecord r, String signal, JsonNode value) {
    switch (signal) {
      case "isExecuting":
        r.state = value.booleanValue() ? MachineState.RUNNING : MachineState.IDLE;
        if (r.getType() == MachineType.CONVEYOR_BELT) {
          r.conveyorRunning = value.booleanValue();
        }
        break;

      // SortingLine
      case "sortingLineActMotorConveyor":
        r.conveyorRunning = value.booleanValue();
        break;
      case "command":
        applyColourFromCommand(r, value.textValue());
        break;
      case "sortingLineActRedEjector":
        eject(r, value.booleanValue());
        break;
      case "sortingLineActBlueEjector":
        eject(r, value.booleanValue());
        break;
      case "sortingLineActWhiteEjector":
        eject(r, value.booleanValue());
        break;

      // VacuumGripper
      case "vacuumSensRotEncoderCounter":
        r.rotation = degrees(value.asDouble());
        break;
      case "vacuumSensVerticalEncoderCounter":
        r.height = Math.round(value.asDouble() * 5 / 75);
        break;
      case "vacuumSensArmEncoderCounter":
        r.forwardMm = Math.round(value.asDouble() * 5 / 75);
        break;

      // ConveyorBelt
      case "conveyorActForward":
        r.beltForward = value.booleanValue();
        break;

      // MultiProcessing
      case "multiProcessingSensVacuumGripperAtOven":
        setGripper(r, value.booleanValue(), GripperPosition.OVEN);
        break;
      case "multiProcessingSensVacuumGripperAtTurntable":
        setGripper(r, value.booleanValue(), GripperPosition.TURNTABLE);
        break;
      case "multiProcessingActGripperToOven":
      case "multiProcessingActGripperToTurntable":
        setGripper(r, value.booleanValue(), GripperPosition.MOVING);
        break;
      case "multiProcessingSensTurntablePosVacuum":
        r.turntablePosVacuum = value.booleanValue();
        break;
      case "multiProcessingSensTurntablePosBelt":
        r.turntablePosBelt = value.booleanValue();
        break;
      case "multiProcessingSensTurntablePosSaw":
        r.turntablePosSaw = value.booleanValue();
        break;
      case "multiProcessingSensOven":
        r.sensOven = value.booleanValue();
        break;
      case "multiProcessingOvenLight":
        r.ovenLight = value.booleanValue();
        break;
      case "multiProcessingCompressor":
        r.compressorOn = value.booleanValue();
        break;

      // HighBay
      case "highbayActCantileverForward":
        r.cantileverForward = value.booleanValue();
        break;
      case "highbayActCantileverBackward":
        r.cantileverBackward = value.booleanValue();
        break;
      case "highbayActUp":
        r.cantileverUp = value.booleanValue();
        break;
      case "highbayActDown":
        r.cantileverDown = value.booleanValue();
        break;
      case "highbayActConveyorForward":
        r.conveyorForward = value.booleanValue();
        break;
      case "highbayActConveyorBackward":
        r.conveyorBackward = value.booleanValue();
        break;
      case "highbaySensHorizontalEncoderCounter":
        r.horizontal = Math.round(value.asDouble());
        break;
      case "highbaySensVerticalEncoderCounter":
        r.height = Math.round(value.asDouble());
        break;

      default:
        // The catalog only lets listed signals through; nothing to do for anything else.
        break;
    }
  }

  /** (count / 61.2 x 360) mod 360, kept in [0, 360). */
  private static double degrees(double count) {
    double d = (count / 61.2 * 360) % 360;
    return d < 0 ? d + 360 : d;
  }

  private static void applyColourFromCommand(MachineRecord r, String command) {
    if (command.contains("<Color.RED:")) {
      r.colorPresent = Colour.RED;
    } else if (command.contains("<Color.BLUE:")) {
      r.colorPresent = Colour.BLUE;
    } else if (command.contains("<Color.WHITE:")) {
      r.colorPresent = Colour.WHITE;
    }
  }

  /** A true ejector value sets the branch from the colour present; ignored while there is none. */
  private static void eject(MachineRecord r, boolean active) {
    if (!active) {
      return;
    }
    switch (r.colorPresent) {
      case BLUE:
        r.ejectedToBranch = Branch.LEFT;
        break;
      case RED:
        r.ejectedToBranch = Branch.MIDDLE;
        break;
      case WHITE:
        r.ejectedToBranch = Branch.RIGHT;
        break;
      default:
        break;
    }
  }

  private static void setGripper(MachineRecord r, boolean active, GripperPosition position) {
    if (active) {
      r.gripperPosition = position;
    }
  }
}
