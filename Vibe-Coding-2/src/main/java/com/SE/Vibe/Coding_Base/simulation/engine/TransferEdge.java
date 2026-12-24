package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.EnumSet;
import java.util.Set;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * The transfer edges of SRS Table 4.1, in the order the model tries them. A
 * package moves along one as soon as the source is in one of the source states
 * holding a package, and the target is in the target state holding none (MOD-3).
 */
public enum TransferEdge {

	E1(EnumSet.of(ModelState.SORTING_LINE_WAITING_OUTGOING_RED, ModelState.SORTING_LINE_WAITING_OUTGOING_BLUE,
			ModelState.SORTING_LINE_WAITING_OUTGOING_WHITE), ModelState.GRIPPER_2_P2),
	E2(EnumSet.of(ModelState.GRIPPER_2_P3), ModelState.CONVEYOR_WAITING_INCOMING),
	E3(EnumSet.of(ModelState.CONVEYOR_WAITING_OUTGOING), ModelState.GRIPPER_1_CONVEYOR),
	E4(EnumSet.of(ModelState.GRIPPER_1_MULTI_INCOMING), ModelState.PROCESSING_WAITING_INCOMING),
	E5(EnumSet.of(ModelState.PROCESSING_WAITING_OUTGOING), ModelState.GRIPPER_1_MULTI_OUTGOING),
	E6(EnumSet.of(ModelState.GRIPPER_1_HIGHBAY), ModelState.HIGH_BAY_WAITING_FOR_GRIPPER_TO_LOAD);

	private final Set<ModelState> sourceStates;
	private final ModelState targetState;

	TransferEdge(Set<ModelState> sourceStates, ModelState targetState) {
		this.sourceStates = sourceStates;
		this.targetState = targetState;
	}

	public Machine source() {
		return sourceStates.iterator().next().machine();
	}

	public Machine target() {
		return targetState.machine();
	}

	/** @return whether the source, in this state, may hand a package on along this edge */
	public boolean leaves(ModelState state) {
		return sourceStates.contains(state);
	}

	/** @return whether the target, in this state, may take a package along this edge */
	public boolean arrives(ModelState state) {
		return state == targetState;
	}
}
