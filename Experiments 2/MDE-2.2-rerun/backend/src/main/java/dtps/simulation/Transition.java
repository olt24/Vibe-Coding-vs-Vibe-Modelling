/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import java.util.function.UnaryOperator;

/** One step of a process: the state, its plant duration and what it changes when it succeeds. */
@jsweet.lang.Erased
public record Transition(SimState state, int durationMs, UnaryOperator<SlotInternals> effect) {
}
