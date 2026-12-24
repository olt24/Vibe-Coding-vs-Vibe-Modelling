package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;

/** The fixed process of one slot (Table 4.1). */
public record SlotDefinition(String key, String processName, String machineName, int lineIndex,
		List<Transition> transitions) {

	/** Sum of the durations of the transitions, in ms. */
	public long cycleMs() {
		return transitions.stream().mapToLong(Transition::durationMs).sum();
	}

	public int transitionCount() {
		return transitions.size();
	}
}
