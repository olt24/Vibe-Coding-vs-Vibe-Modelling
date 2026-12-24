package dtps.simulation;

/**
 * The internal attributes of a slot's machine (SRS Table 5.1). Transitions change them (Table 4.1); no
 * result depends on them. A slot of a type without an attribute leaves it at its initial value.
 */
public final class SlotInternals {

  public enum Turntable {
    VACUUM, SAW, BELT
  }

  public enum Crane {
    HOME, CONVEYOR, RACK
  }

  boolean itemGrabbed;
  boolean ovenLight;
  boolean itemInOven;
  boolean sawRunning;
  Turntable turntablePosition = Turntable.VACUUM;
  boolean itemOnCantilever;
  Crane cranePosition = Crane.HOME;
  int storedItems;

  public boolean itemGrabbed() {
    return itemGrabbed;
  }

  public boolean ovenLight() {
    return ovenLight;
  }

  public boolean itemInOven() {
    return itemInOven;
  }

  public boolean sawRunning() {
    return sawRunning;
  }

  public Turntable turntablePosition() {
    return turntablePosition;
  }

  public boolean itemOnCantilever() {
    return itemOnCantilever;
  }

  public Crane cranePosition() {
    return cranePosition;
  }

  public int storedItems() {
    return storedItems;
  }

  SlotInternals copy() {
    SlotInternals copy = new SlotInternals();
    copy.itemGrabbed = itemGrabbed;
    copy.ovenLight = ovenLight;
    copy.itemInOven = itemInOven;
    copy.sawRunning = sawRunning;
    copy.turntablePosition = turntablePosition;
    copy.itemOnCantilever = itemOnCantilever;
    copy.cranePosition = cranePosition;
    copy.storedItems = storedItems;
    return copy;
  }
}
