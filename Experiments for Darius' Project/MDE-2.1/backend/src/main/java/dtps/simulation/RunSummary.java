/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import java.util.List;

/**
 * A run at one moment, with the run results of SRS Table 4.3. {@code failureReason} is empty
 * unless the run failed. {@code countMachines} is the number of the run's slots while it runs
 * and of those that started once it has ended. {@code duration} is in whole real seconds, at
 * least 1 once it has ended. {@code slots} holds every slot of the run in line order.
 */
@jsweet.lang.Erased
public record RunSummary(RunState state, String failureReason, long totalConsumption, int countMachines,
                         long avgConsumption, long duration, List<SlotSnapshot> slots) {

  /** The slot of this key; the run must have it. */
  public SlotSnapshot slot(SlotKey key) {
    for (SlotSnapshot slot : slots) {
      if (slot.slot() == key) {
        return slot;
      }
    }
    throw new IllegalArgumentException("the run has no slot " + key.key());
  }
}
