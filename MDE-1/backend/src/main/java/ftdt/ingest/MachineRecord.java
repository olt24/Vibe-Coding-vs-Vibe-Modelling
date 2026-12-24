/* (c) https://github.com/MontiCore/monticore */

package ftdt.ingest;

import ftdt.Branch;
import ftdt.Colour;
import ftdt.GripperPosition;
import ftdt.MachineState;
import java.time.LocalDateTime;
import java.util.Arrays;

/**
 * Current values of one machine: the common data plus the attributes of its type (SRS Table 3.1).
 * Only the attributes that belong to the type of the machine are used. Instances inside
 * {@link TwinState} are changed only under the lock of that class; consumers receive copies.
 */
@jsweet.lang.Erased
public final class MachineRecord {

  private final String machineName;
  private final MachineType type;

  MachineState state = MachineState.IDLE;
  LocalDateTime timestamp;

  // SortingLine
  boolean conveyorRunning;
  Colour colorPresent = Colour.NONE;
  Branch ejectedToBranch = Branch.NONE;

  // VacuumGripper (height is shared with HighBay)
  double rotation;
  long height;
  long forwardMm;

  // ConveyorBelt (conveyorRunning is shared with SortingLine)
  boolean beltForward;

  // MultiProcessing
  GripperPosition gripperPosition = GripperPosition.NONE;
  boolean turntablePosVacuum;
  boolean turntablePosBelt;
  boolean turntablePosSaw;
  boolean sensOven;
  boolean ovenLight;
  boolean compressorOn;

  // HighBay
  boolean cantileverForward;
  boolean cantileverBackward;
  boolean cantileverUp;
  boolean cantileverDown;
  boolean conveyorForward;
  boolean conveyorBackward;
  long horizontal;

  public MachineRecord(String machineName, MachineType type) {
    this.machineName = machineName;
    this.type = type;
  }

  /** Copies the state, the timestamp and all attribute values of another record into this one. */
  void assignFrom(MachineRecord other) {
    state = other.state;
    timestamp = other.timestamp;
    conveyorRunning = other.conveyorRunning;
    colorPresent = other.colorPresent;
    ejectedToBranch = other.ejectedToBranch;
    rotation = other.rotation;
    height = other.height;
    forwardMm = other.forwardMm;
    beltForward = other.beltForward;
    gripperPosition = other.gripperPosition;
    turntablePosVacuum = other.turntablePosVacuum;
    turntablePosBelt = other.turntablePosBelt;
    turntablePosSaw = other.turntablePosSaw;
    sensOven = other.sensOven;
    ovenLight = other.ovenLight;
    compressorOn = other.compressorOn;
    cantileverForward = other.cantileverForward;
    cantileverBackward = other.cantileverBackward;
    cantileverUp = other.cantileverUp;
    cantileverDown = other.cantileverDown;
    conveyorForward = other.conveyorForward;
    conveyorBackward = other.conveyorBackward;
    horizontal = other.horizontal;
  }

  /** A deep copy that no longer shares anything with this record. */
  public MachineRecord copy() {
    MachineRecord c = new MachineRecord(machineName, type);
    c.state = state;
    c.timestamp = timestamp;
    c.conveyorRunning = conveyorRunning;
    c.colorPresent = colorPresent;
    c.ejectedToBranch = ejectedToBranch;
    c.rotation = rotation;
    c.height = height;
    c.forwardMm = forwardMm;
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
    c.horizontal = horizontal;
    return c;
  }

  /**
   * True if the other record has the same machine and the same values in every attribute
   * including {@code state} but ignoring {@code timestamp}.
   */
  public boolean sameAttributesAs(MachineRecord other) {
    return other != null && machineName.equals(other.machineName)
        && Arrays.equals(values(), other.values());
  }

  private Object[] values() {
    return new Object[] {state, conveyorRunning, colorPresent, ejectedToBranch, rotation, height,
        forwardMm, beltForward, gripperPosition, turntablePosVacuum, turntablePosBelt,
        turntablePosSaw, sensOven, ovenLight, compressorOn, cantileverForward, cantileverBackward,
        cantileverUp, cantileverDown, conveyorForward, conveyorBackward, horizontal};
  }

  public String getMachineName() { return machineName; }
  public MachineType getType() { return type; }
  public MachineState getState() { return state; }
  public LocalDateTime getTimestamp() { return timestamp; }

  public boolean isConveyorRunning() { return conveyorRunning; }
  public Colour getColorPresent() { return colorPresent; }
  public Branch getEjectedToBranch() { return ejectedToBranch; }

  public double getRotation() { return rotation; }
  public long getHeight() { return height; }
  /** VacuumGripper forward in mm. */
  public long getForwardMm() { return forwardMm; }

  /** ConveyorBelt forward. */
  public boolean isBeltForward() { return beltForward; }

  public GripperPosition getGripperPosition() { return gripperPosition; }
  public boolean isTurntablePosVacuum() { return turntablePosVacuum; }
  public boolean isTurntablePosBelt() { return turntablePosBelt; }
  public boolean isTurntablePosSaw() { return turntablePosSaw; }
  public boolean isSensOven() { return sensOven; }
  public boolean isOvenLight() { return ovenLight; }
  public boolean isCompressorOn() { return compressorOn; }

  public boolean isCantileverForward() { return cantileverForward; }
  public boolean isCantileverBackward() { return cantileverBackward; }
  public boolean isCantileverUp() { return cantileverUp; }
  public boolean isCantileverDown() { return cantileverDown; }
  public boolean isConveyorForward() { return conveyorForward; }
  public boolean isConveyorBackward() { return conveyorBackward; }
  public long getHorizontal() { return horizontal; }

  // Setters for building a record from stored values (twins, snapshots). They change this copy
  // only; the records inside TwinState are never handed out.
  public void setState(MachineState value) { state = value; }
  public void setTimestamp(LocalDateTime value) { timestamp = value; }
  public void setConveyorRunning(boolean value) { conveyorRunning = value; }
  public void setColorPresent(Colour value) { colorPresent = value; }
  public void setEjectedToBranch(Branch value) { ejectedToBranch = value; }
  public void setRotation(double value) { rotation = value; }
  public void setHeight(long value) { height = value; }
  public void setForwardMm(long value) { forwardMm = value; }
  public void setBeltForward(boolean value) { beltForward = value; }
  public void setGripperPosition(GripperPosition value) { gripperPosition = value; }
  public void setTurntablePosVacuum(boolean value) { turntablePosVacuum = value; }
  public void setTurntablePosBelt(boolean value) { turntablePosBelt = value; }
  public void setTurntablePosSaw(boolean value) { turntablePosSaw = value; }
  public void setSensOven(boolean value) { sensOven = value; }
  public void setOvenLight(boolean value) { ovenLight = value; }
  public void setCompressorOn(boolean value) { compressorOn = value; }
  public void setCantileverForward(boolean value) { cantileverForward = value; }
  public void setCantileverBackward(boolean value) { cantileverBackward = value; }
  public void setCantileverUp(boolean value) { cantileverUp = value; }
  public void setCantileverDown(boolean value) { cantileverDown = value; }
  public void setConveyorForward(boolean value) { conveyorForward = value; }
  public void setConveyorBackward(boolean value) { conveyorBackward = value; }
  public void setHorizontal(long value) { horizontal = value; }
}
