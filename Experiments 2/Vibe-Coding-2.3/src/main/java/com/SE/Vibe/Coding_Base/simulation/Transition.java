package com.SE.Vibe.Coding_Base.simulation;

import java.util.function.Consumer;

/** One transition of a machine process (SRS Table 4.1): the state entered, its plant duration and effect. */
public record Transition(String state, int durationMs, Consumer<InternalState> effect) {

	static Transition of(String state, int durationMs) {
		return new Transition(state, durationMs, null);
	}

	static Transition of(String state, int durationMs, Consumer<InternalState> effect) {
		return new Transition(state, durationMs, effect);
	}

	void applyEffect(InternalState s) {
		if (effect != null) {
			effect.accept(s);
		}
	}
}
