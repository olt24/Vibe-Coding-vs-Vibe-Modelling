package ftdt.ingest;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;
import ftdt.ingest.MachineCatalog.MachineType;
import java.time.LocalDateTime;

/**
 * Values of one machine: the union of all Table 3.1 attributes with their initial values.
 * Only the attributes of the machine's type are meaningful. Where two types use the same
 * attribute name with different types, the field names differ (see the comments).
 * Instances inside a {@link TwinState} are mutable; everything handed out is a copy.
 */
@jsweet.lang.Erased
public final class TwinValues {

  private final String machineName;
  private final MachineType type;

  // all machines
  MachineState state = MachineState.IDLE;
  LocalDateTime timestamp;
  /** Number of times {@code state} changed its value. */
  int stateTransitions;

  // SortingLine
  boolean conveyorRunning;
  Colour colorPresent = Colour.NONE;
  Branch ejectedToBranch = Branch.NONE;

  // VacuumGripper: rotation (degrees), height (mm) -> gripperHeight, forward (mm) -> armForward
  double rotation;
  int gripperHeight;
  int armForward;

  // ConveyorBelt: forward (boolean) -> beltForward; conveyorRunning is shared with SortingLine
  boolean beltForward;

  // MultiProcessing
  GripperPosition gripperPosition = GripperPosition.NONE;
  boolean turntablePosVacuum;
  boolean turntablePosBelt;
  boolean turntablePosSaw;
  boolean sensOven;
  boolean ovenLight;
  boolean compressorOn;

  // HighBay: height (encoder counts) -> bayHeight, horizontal -> bayHorizontal
  boolean cantileverForward;
  boolean cantileverBackward;
  boolean cantileverUp;
  boolean cantileverDown;
  boolean conveyorForward;
  boolean conveyorBackward;
  long bayHorizontal;
  long bayHeight;

  TwinValues(String machineName, MachineType type) {
    this.machineName = machineName;
    this.type = type;
  }

  /** An independent copy of all values. */
  public TwinValues copy() {
    TwinValues c = new TwinValues(machineName, type);
    c.state = state;
    c.timestamp = timestamp;
    c.stateTransitions = stateTransitions;
    c.conveyorRunning = conveyorRunning;
    c.colorPresent = colorPresent;
    c.ejectedToBranch = ejectedToBranch;
    c.rotation = rotation;
    c.gripperHeight = gripperHeight;
    c.armForward = armForward;
    c.beltForward = beltForward;
    c.gripperPosition = gripperPosition;
    c.turntablePosVacuum = turntablePosVacuum;
    c.turntablePosBelt = turntablePosBelt;
    c.turntablePosSaw = turntablePosSaw;
    c.sensOven = sensOven;
    c.ovenLight = ovenLight;
    c.compressorOn = compressorOn;
    c.cantileverForward = cantileverForward;
    c.cantileverBackward = cantileverBackward;
    c.cantileverUp = cantileverUp;
    c.cantileverDown = cantileverDown;
    c.conveyorForward = conveyorForward;
    c.conveyorBackward = conveyorBackward;
    c.bayHorizontal = bayHorizontal;
    c.bayHeight = bayHeight;
    return c;
  }

  /**
   * Whether all attribute values (and the state) equal those of the other values, ignoring
   * {@code timestamp} and the transition counter.
   */
  public boolean sameAttributes(TwinValues o) {
    return o != null
        && state == o.state
        && conveyorRunning == o.conveyorRunning
        && colorPresent == o.colorPresent
        && ejectedToBranch == o.ejectedToBranch
        && Double.compare(rotation, o.rotation) == 0
        && gripperHeight == o.gripperHeight
        && armForward == o.armForward
        && beltForward == o.beltForward
        && gripperPosition == o.gripperPosition
        && turntablePosVacuum == o.turntablePosVacuum
        && turntablePosBelt == o.turntablePosBelt
        && turntablePosSaw == o.turntablePosSaw
        && sensOven == o.sensOven
        && ovenLight == o.ovenLight
        && compressorOn == o.compressorOn
        && cantileverForward == o.cantileverForward
        && cantileverBackward == o.cantileverBackward
        && cantileverUp == o.cantileverUp
        && cantileverDown == o.cantileverDown
        && conveyorForward == o.conveyorForward
        && conveyorBackward == o.conveyorBackward
        && bayHorizontal == o.bayHorizontal
        && bayHeight == o.bayHeight;
  }

  public String machineName() {
    return machineName;
  }

  public MachineType type() {
    return type;
  }

  public MachineState state() {
    return state;
  }

  public LocalDateTime timestamp() {
    return timestamp;
  }

  public int stateTransitions() {
    return stateTransitions;
  }

  /** SortingLine and ConveyorBelt: conveyorRunning. */
  public boolean conveyorRunning() {
    return conveyorRunning;
  }

  public Colour colorPresent() {
    return colorPresent;
  }

  public Branch ejectedToBranch() {
    return ejectedToBranch;
  }

  /** VacuumGripper: rotation in degrees, in [0, 360). */
  public double rotation() {
    return rotation;
  }

  /** VacuumGripper: height in mm. */
  public int gripperHeight() {
    return gripperHeight;
  }

  /** VacuumGripper: forward in mm. */
  public int armForward() {
    return armForward;
  }

  /** ConveyorBelt: forward. */
  public boolean beltForward() {
    return beltForward;
  }

  public GripperPosition gripperPosition() {
    return gripperPosition;
  }

  public boolean turntablePosVacuum() {
    return turntablePosVacuum;
  }

  public boolean turntablePosBelt() {
    return turntablePosBelt;
  }

  public boolean turntablePosSaw() {
    return turntablePosSaw;
  }

  public boolean sensOven() {
    return sensOven;
  }

  public boolean ovenLight() {
    return ovenLight;
  }

  public boolean compressorOn() {
    return compressorOn;
  }

  public boolean cantileverForward() {
    return cantileverForward;
  }

  public boolean cantileverBackward() {
    return cantileverBackward;
  }

  public boolean cantileverUp() {
    return cantileverUp;
  }

  public boolean cantileverDown() {
    return cantileverDown;
  }

  public boolean conveyorForward() {
    return conveyorForward;
  }

  public boolean conveyorBackward() {
    return conveyorBackward;
  }

  /** HighBay: horizontal in encoder counts. */
  public long bayHorizontal() {
    return bayHorizontal;
  }

  /** HighBay: height in encoder counts. */
  public long bayHeight() {
    return bayHeight;
  }
}
