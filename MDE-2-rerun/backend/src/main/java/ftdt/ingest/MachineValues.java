package ftdt.ingest;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;

import java.time.LocalDateTime;

/**
 * The values of one machine: the attributes of SRS Table 3.1 with their initial values. Only the
 * classes of this package change them; instances handed out by {@link TwinState} are copies. Other
 * packages build complete instances with the {@code of} methods.
 */
public abstract class MachineValues implements Cloneable {

  private final String machineName;
  MachineState state = MachineState.IDLE;
  /** Arrival time of the last accepted message, null before the first one. */
  LocalDateTime timestamp;

  private MachineValues(String machineName) {
    this.machineName = machineName;
  }

  public String getMachineName() {
    return machineName;
  }

  public MachineState getState() {
    return state;
  }

  public LocalDateTime getTimestamp() {
    return timestamp;
  }

  private void setBase(MachineState state, LocalDateTime timestamp) {
    this.state = state;
    this.timestamp = timestamp;
  }

  /** Whether {@code state} and all type-specific attributes are equal; {@code timestamp} is ignored. */
  public boolean sameAttributes(MachineValues other) {
    return other != null && getClass() == other.getClass() && state == other.state && sameTypeAttributes(other);
  }

  /** Compares the type-specific attributes with an instance of the same class. */
  abstract boolean sameTypeAttributes(MachineValues other);

  /** All attributes are primitives or immutable, so a shallow clone is a complete copy. */
  MachineValues copy() {
    try {
      return (MachineValues) super.clone();
    } catch (CloneNotSupportedException e) {
      throw new AssertionError(e);
    }
  }

  public static final class SortingLine extends MachineValues {
    boolean conveyorRunning;
    Colour colorPresent = Colour.NONE;
    Branch ejectedToBranch = Branch.NONE;

    SortingLine(String machineName) {
      super(machineName);
    }

    public static SortingLine of(String machineName,
        MachineState state,
        LocalDateTime timestamp,
        boolean conveyorRunning,
        Colour colorPresent,
        Branch ejectedToBranch) {
      SortingLine values = new SortingLine(machineName);
      ((MachineValues) values).setBase(state, timestamp);
      values.conveyorRunning = conveyorRunning;
      values.colorPresent = colorPresent;
      values.ejectedToBranch = ejectedToBranch;
      return values;
    }

    @Override
    boolean sameTypeAttributes(MachineValues other) {
      SortingLine o = (SortingLine) other;
      return conveyorRunning == o.conveyorRunning
          && colorPresent == o.colorPresent
          && ejectedToBranch == o.ejectedToBranch;
    }

    public boolean isConveyorRunning() {
      return conveyorRunning;
    }

    public Colour getColorPresent() {
      return colorPresent;
    }

    public Branch getEjectedToBranch() {
      return ejectedToBranch;
    }
  }

  public static final class VacuumGripper extends MachineValues {
    double rotation;
    int height;
    int forward;

    VacuumGripper(String machineName) {
      super(machineName);
    }

    public static VacuumGripper of(String machineName,
        MachineState state,
        LocalDateTime timestamp,
        double rotation,
        int height,
        int forward) {
      VacuumGripper values = new VacuumGripper(machineName);
      ((MachineValues) values).setBase(state, timestamp);
      values.rotation = rotation;
      values.height = height;
      values.forward = forward;
      return values;
    }

    @Override
    boolean sameTypeAttributes(MachineValues other) {
      VacuumGripper o = (VacuumGripper) other;
      return Double.compare(rotation, o.rotation) == 0
          && height == o.height
          && forward == o.forward;
    }

    public double getRotation() {
      return rotation;
    }

    public int getHeight() {
      return height;
    }

    public int getForward() {
      return forward;
    }
  }

  public static final class ConveyorBelt extends MachineValues {
    boolean forward;
    boolean conveyorRunning;

    ConveyorBelt(String machineName) {
      super(machineName);
    }

    public static ConveyorBelt of(String machineName,
        MachineState state,
        LocalDateTime timestamp,
        boolean forward,
        boolean conveyorRunning) {
      ConveyorBelt values = new ConveyorBelt(machineName);
      ((MachineValues) values).setBase(state, timestamp);
      values.forward = forward;
      values.conveyorRunning = conveyorRunning;
      return values;
    }

    @Override
    boolean sameTypeAttributes(MachineValues other) {
      ConveyorBelt o = (ConveyorBelt) other;
      return forward == o.forward
          && conveyorRunning == o.conveyorRunning;
    }

    public boolean isForward() {
      return forward;
    }

    public boolean isConveyorRunning() {
      return conveyorRunning;
    }
  }

  public static final class MultiProcessing extends MachineValues {
    GripperPosition gripperPosition = GripperPosition.NONE;
    boolean turntablePosVacuum;
    boolean turntablePosBelt;
    boolean turntablePosSaw;
    boolean sensOven;
    boolean ovenLight;
    boolean compressorOn;

    MultiProcessing(String machineName) {
      super(machineName);
    }

    public static MultiProcessing of(String machineName,
        MachineState state,
        LocalDateTime timestamp,
        GripperPosition gripperPosition,
        boolean turntablePosVacuum,
        boolean turntablePosBelt,
        boolean turntablePosSaw,
        boolean sensOven,
        boolean ovenLight,
        boolean compressorOn) {
      MultiProcessing values = new MultiProcessing(machineName);
      ((MachineValues) values).setBase(state, timestamp);
      values.gripperPosition = gripperPosition;
      values.turntablePosVacuum = turntablePosVacuum;
      values.turntablePosBelt = turntablePosBelt;
      values.turntablePosSaw = turntablePosSaw;
      values.sensOven = sensOven;
      values.ovenLight = ovenLight;
      values.compressorOn = compressorOn;
      return values;
    }

    @Override
    boolean sameTypeAttributes(MachineValues other) {
      MultiProcessing o = (MultiProcessing) other;
      return gripperPosition == o.gripperPosition
          && turntablePosVacuum == o.turntablePosVacuum
          && turntablePosBelt == o.turntablePosBelt
          && turntablePosSaw == o.turntablePosSaw
          && sensOven == o.sensOven
          && ovenLight == o.ovenLight
          && compressorOn == o.compressorOn;
    }

    public GripperPosition getGripperPosition() {
      return gripperPosition;
    }

    public boolean isTurntablePosVacuum() {
      return turntablePosVacuum;
    }

    public boolean isTurntablePosBelt() {
      return turntablePosBelt;
    }

    public boolean isTurntablePosSaw() {
      return turntablePosSaw;
    }

    public boolean isSensOven() {
      return sensOven;
    }

    public boolean isOvenLight() {
      return ovenLight;
    }

    public boolean isCompressorOn() {
      return compressorOn;
    }
  }

  public static final class HighBay extends MachineValues {
    boolean cantileverForward;
    boolean cantileverBackward;
    boolean cantileverUp;
    boolean cantileverDown;
    boolean conveyorForward;
    boolean conveyorBackward;
    long horizontal;
    long height;

    HighBay(String machineName) {
      super(machineName);
    }

    public static HighBay of(String machineName,
        MachineState state,
        LocalDateTime timestamp,
        boolean cantileverForward,
        boolean cantileverBackward,
        boolean cantileverUp,
        boolean cantileverDown,
        boolean conveyorForward,
        boolean conveyorBackward,
        long horizontal,
        long height) {
      HighBay values = new HighBay(machineName);
      ((MachineValues) values).setBase(state, timestamp);
      values.cantileverForward = cantileverForward;
      values.cantileverBackward = cantileverBackward;
      values.cantileverUp = cantileverUp;
      values.cantileverDown = cantileverDown;
      values.conveyorForward = conveyorForward;
      values.conveyorBackward = conveyorBackward;
      values.horizontal = horizontal;
      values.height = height;
      return values;
    }

    @Override
    boolean sameTypeAttributes(MachineValues other) {
      HighBay o = (HighBay) other;
      return cantileverForward == o.cantileverForward
          && cantileverBackward == o.cantileverBackward
          && cantileverUp == o.cantileverUp
          && cantileverDown == o.cantileverDown
          && conveyorForward == o.conveyorForward
          && conveyorBackward == o.conveyorBackward
          && horizontal == o.horizontal
          && height == o.height;
    }

    public boolean isCantileverForward() {
      return cantileverForward;
    }

    public boolean isCantileverBackward() {
      return cantileverBackward;
    }

    public boolean isCantileverUp() {
      return cantileverUp;
    }

    public boolean isCantileverDown() {
      return cantileverDown;
    }

    public boolean isConveyorForward() {
      return conveyorForward;
    }

    public boolean isConveyorBackward() {
      return conveyorBackward;
    }

    public long getHorizontal() {
      return horizontal;
    }

    public long getHeight() {
      return height;
    }
  }
}
