/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.machines.LineMachine;

import java.util.List;

/** A run at one moment, with its slots in line order. {@code failureReason} is empty unless failed. */
@jsweet.lang.Erased
public record RunSnapshot(RunState state, String failureReason, int durationSeconds, int totalConsumption,
                          int avgConsumption, int countMachines, List<SlotSnapshot> slots) {

  /** The snapshot of a slot of this run. */
  public SlotSnapshot slot(LineMachine machine) {
    for (SlotSnapshot snapshot : slots) {
      if (snapshot.slot() == machine) {
        return snapshot;
      }
    }
    throw new IllegalArgumentException("the run has no slot " + machine);
  }
}
