/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.machines.LineMachine;

/**
 * What a run reports. All calls come from the thread of the run and should only record what they are
 * given: a slow observer slows the run down.
 */
@jsweet.lang.Erased
public interface RunObserver {

  /** The state, the internal attributes or the results of a slot changed. */
  default void slotChanged(SlotSnapshot slot) {
  }

  /** A line, with its time stamp, was added to the log of a slot. */
  default void logged(LineMachine slot, String line) {
  }

  /** A slot finished, failed or was stopped. */
  default void slotEnded(SlotSnapshot slot) {
  }

  /** The run is FINISHED or FAILED; nothing follows. */
  default void runEnded(RunSnapshot run) {
  }
}
