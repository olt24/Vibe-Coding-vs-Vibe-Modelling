/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

/**
 * The internal attributes of SRS Table 5.1, which transitions change and no view shows. A
 * slot only ever changes those of its own type; the others keep their initial values.
 */
@jsweet.lang.Erased
public record InternalState(boolean itemGrabbed, boolean ovenLight, boolean itemInOven,
                            boolean sawRunning, TurntablePosition turntablePosition,
                            boolean itemOnCantilever, CranePosition cranePosition, int storedItems) {

  @jsweet.lang.Erased
  public enum TurntablePosition {
    VACUUM,
    SAW,
    BELT
  }

  @jsweet.lang.Erased
  public enum CranePosition {
    HOME,
    CONVEYOR,
    RACK
  }

  /** The values at the start of a run. */
  public static final InternalState INITIAL = new InternalState(false, false, false, false,
      TurntablePosition.VACUUM, false, CranePosition.HOME, 0);
}
