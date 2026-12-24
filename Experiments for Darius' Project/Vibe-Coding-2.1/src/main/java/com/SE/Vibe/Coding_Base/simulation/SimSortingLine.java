package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;

/** Detects the colour of a workpiece and sorts it; it swaps its tool when the colour changes. */
public class SimSortingLine extends SimMachine {

	static final int TOOL_SWAP_MS = 500;

	/** The colour the tool is set up for; none before the first workpiece. */
	private Colour toolColour;

	private final List<Transition> process = List.of(
			Transition.of(SlotState.INIT, 500),
			Transition.of(SlotState.DETECT_COLOR, 1_000),
			Transition.of(SlotState.SORT_ITEM, 2_000),
			Transition.of(SlotState.FINALIZING, 500));

	SimSortingLine() {
		super(SlotType.SORTING_LINE);
	}

	@Override
	public List<Transition> process() {
		return process;
	}

	/** The swap belongs to the first step and is due until it has succeeded once for the new colour. */
	@Override
	int extraTimeMs(int step, Workpiece workpiece) {
		return step == 0 && toolColour != workpiece.colour() ? TOOL_SWAP_MS : 0;
	}

	@Override
	String succeeded(int step, Workpiece workpiece) {
		if (extraTimeMs(step, workpiece) == 0) {
			return null;
		}
		toolColour = workpiece.colour();
		return "Tool swap to " + SlotProcessor.colour(workpiece) + " for workpiece " + workpiece.number() + " (+"
				+ TOOL_SWAP_MS + " ms)";
	}
}
