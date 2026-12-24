/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.machines.LineMachine;

/** A slot at one moment. {@code result} is null until the slot has started. */
@jsweet.lang.Erased
public record SlotSnapshot(LineMachine slot, String machineName, String processName, SimState state,
                           boolean running, SlotInternals internals, SlotResult result) {
}
