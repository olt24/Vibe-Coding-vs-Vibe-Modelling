/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

/** One step of a slot's process: the state it enters, its plant time and its effect. */
@jsweet.lang.Erased
public record Transition(SlotState state, long durationMs, Effect effect) {
}
