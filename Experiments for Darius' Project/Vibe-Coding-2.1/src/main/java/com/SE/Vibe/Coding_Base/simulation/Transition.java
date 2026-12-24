package com.SE.Vibe.Coding_Base.simulation;

/**
 * One step of a process (SRS Table 4.1).
 *
 * @param state      the state the slot enters when the step succeeds
 * @param durationMs plant time without extra time
 * @param effect     change of the machine's internal attributes, applied only when the step succeeds
 */
public record Transition(SlotState state, int durationMs, Runnable effect) {

	static Transition of(SlotState state, int durationMs) {
		return new Transition(state, durationMs, () -> { });
	}

	static Transition of(SlotState state, int durationMs, Runnable effect) {
		return new Transition(state, durationMs, effect);
	}
}
