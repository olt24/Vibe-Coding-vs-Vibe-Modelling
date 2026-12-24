/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

/** The internal attributes of Table 5.1 that transitions change; they affect no result. */
@jsweet.lang.Erased
public record SlotInternals(boolean itemGrabbed, boolean ovenLight, boolean itemInOven, boolean sawRunning,
                            TurntablePosition turntablePosition, boolean itemOnCantilever,
                            CranePosition cranePosition, int storedItems) {

  /** The values at the start of a run. */
  public static final SlotInternals INITIAL = new SlotInternals(false, false, false, false,
      TurntablePosition.VACUUM, false, CranePosition.HOME, 0);

  SlotInternals withItemGrabbed(boolean grabbed) {
    return new SlotInternals(grabbed, ovenLight, itemInOven, sawRunning, turntablePosition, itemOnCantilever,
        cranePosition, storedItems);
  }

  SlotInternals withOven(boolean light, boolean item) {
    return new SlotInternals(itemGrabbed, light, item, sawRunning, turntablePosition, itemOnCantilever,
        cranePosition, storedItems);
  }

  SlotInternals withTurntable(TurntablePosition position, boolean saw) {
    return new SlotInternals(itemGrabbed, ovenLight, itemInOven, saw, position, itemOnCantilever,
        cranePosition, storedItems);
  }

  SlotInternals withItemOnCantilever(boolean item) {
    return new SlotInternals(itemGrabbed, ovenLight, itemInOven, sawRunning, turntablePosition, item,
        cranePosition, storedItems);
  }

  SlotInternals withCrane(CranePosition position) {
    return new SlotInternals(itemGrabbed, ovenLight, itemInOven, sawRunning, turntablePosition, itemOnCantilever,
        position, storedItems);
  }

  /** The item left the cantilever for the rack. */
  SlotInternals withItemStored() {
    return new SlotInternals(itemGrabbed, ovenLight, itemInOven, sawRunning, turntablePosition, false,
        cranePosition, storedItems + 1);
  }
}
