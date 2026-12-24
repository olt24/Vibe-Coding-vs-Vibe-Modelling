/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

/**
 * Hears what happens in a run. All calls come from the run's own thread, one at a time and in
 * the order of events; {@link #runEnded} is the last. A call must not block for long, as the
 * run waits for it: an observer that writes elsewhere should only note what changed. What it
 * throws is logged and otherwise ignored.
 */
@jsweet.lang.Erased
public interface RunObserver {

  /** A slot started, changed with an event, or ended. */
  default void slotChanged(SlotSnapshot slot) {
  }

  /** A line was added to a slot's action log, with its time. */
  default void logged(SlotKey slot, String line) {
  }

  default void runEnded(RunSummary summary) {
  }
}
