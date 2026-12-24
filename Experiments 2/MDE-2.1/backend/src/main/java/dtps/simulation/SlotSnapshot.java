/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

/**
 * A slot at one moment. A slot that has not started is in INIT, not running, and has no
 * result. The real durations are those of Table 4.3: {@code realDurationMs} up to the moment
 * of the snapshot, and {@code duration} in whole seconds, set when the slot finishes or fails
 * permanently (at least 1 then) and 0 otherwise, also after a stop.
 */
@jsweet.lang.Erased
public record SlotSnapshot(SlotKey slot, SlotState currentState, boolean running, InternalState internals,
                           SlotResult result, long realDurationMs, long duration) {

  static SlotSnapshot waiting(SlotKey slot) {
    return new SlotSnapshot(slot, SlotState.INIT, false, InternalState.INITIAL, null, 0, 0);
  }

  public boolean started() {
    return result != null;
  }
}
