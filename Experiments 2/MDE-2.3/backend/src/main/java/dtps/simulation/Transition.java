package dtps.simulation;

import java.util.function.Consumer;

/**
 * One step of a slot's process: after the duration in plant ms the slot enters the state, and the effect
 * is applied to its internal attributes.
 */
public record Transition(ProcessState state, long durationMs, Consumer<SlotInternals> effect) {
}
