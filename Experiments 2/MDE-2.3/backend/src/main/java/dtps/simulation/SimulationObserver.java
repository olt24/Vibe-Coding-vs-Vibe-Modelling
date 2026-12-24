package dtps.simulation;

/**
 * What a run reports. All methods are called on the thread of the run and should return quickly, since the
 * run waits for them.
 */
public interface SimulationObserver {

  default void slotStarted(SlotType slot, SlotResult result) {
  }

  /** The slot has entered a state; the internal attributes are a copy. */
  default void stateEntered(SlotType slot, ProcessState state, SlotInternals internals) {
  }

  default void logged(SlotType slot, String line, ActionLog log) {
  }

  default void resultChanged(SlotType slot, SlotResult result) {
  }

  default void slotEnded(SlotType slot, SlotResult result) {
  }

  default void runEnded(RunResult result) {
  }
}
