package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.Set;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * The transfer edges of SRS Table 4.1, in its order. A package that moves along an edge is then at the
 * edge's number on the path (PLAN.md I-19).
 */
enum TransferEdge {

	E1(Set.of(ModelState.SL_WAITING_OUTGOING_RED, ModelState.SL_WAITING_OUTGOING_BLUE,
			ModelState.SL_WAITING_OUTGOING_WHITE), ModelState.VG2_P2),
	E2(Set.of(ModelState.VG2_P3), ModelState.CB_WAITING_INCOMING),
	E3(Set.of(ModelState.CB_WAITING_OUTGOING), ModelState.VG1_CONVEYOR),
	E4(Set.of(ModelState.VG1_MULTI_INCOMING), ModelState.MP_WAITING_INCOMING),
	E5(Set.of(ModelState.MP_WAITING_OUTGOING), ModelState.VG1_MULTI_OUTGOING),
	E6(Set.of(ModelState.VG1_HIGHBAY), ModelState.HB_WAITING_FOR_GRIPPER_TO_LOAD);

	private final Set<ModelState> sourceStates;
	private final ModelState targetState;
	private final Machine source;

	TransferEdge(Set<ModelState> sourceStates, ModelState targetState) {
		this.sourceStates = sourceStates;
		this.targetState = targetState;
		this.source = sourceStates.iterator().next().machine();
	}

	Machine source() {
		return source;
	}

	Set<ModelState> sourceStates() {
		return sourceStates;
	}

	Machine target() {
		return targetState.machine();
	}

	ModelState targetState() {
		return targetState;
	}

	int pathPosition() {
		return ordinal() + 1;
	}
}
