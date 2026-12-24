package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;

/** Carries workpieces to the end of the belt. */
public class SimConveyorBelt extends SimMachine {

	private final List<Transition> process = List.of(
			Transition.of(SlotState.INIT, 500),
			Transition.of(SlotState.TRANSPORT_ITEM, 3_000),
			Transition.of(SlotState.FINALIZING, 500));

	SimConveyorBelt() {
		super(SlotType.CONVEYOR_BELT);
	}

	@Override
	public List<Transition> process() {
		return process;
	}
}
