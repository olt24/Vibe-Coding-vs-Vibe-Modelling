package com.SE.Vibe.Coding_Base.simulation;

import java.util.function.Consumer;

/** One transition of a slot process: the state it enters, its plant duration and its effect on the attributes. */
public record Transition(String state, long durationMs, Consumer<SlotAttributes> effect) {

	public static Transition of(String state, long durationMs) {
		return new Transition(state, durationMs, a -> { });
	}

	public static Transition of(String state, long durationMs, Consumer<SlotAttributes> effect) {
		return new Transition(state, durationMs, effect);
	}
}
