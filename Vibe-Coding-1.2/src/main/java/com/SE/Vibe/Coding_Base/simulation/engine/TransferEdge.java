package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.MachineState.*;

import java.util.Collections;
import java.util.EnumSet;
import java.util.Set;

import com.SE.Vibe.Coding_Base.twin.Machine;

/** The transfer edges of SRS Table 4.1: from which states of a machine to which state of the next. */
public enum TransferEdge {

	E1(EnumSet.of(SORTING_WAITING_OUTGOING_RED, SORTING_WAITING_OUTGOING_BLUE, SORTING_WAITING_OUTGOING_WHITE),
			GRIPPER_2_P2),
	E2(EnumSet.of(GRIPPER_2_P3), CONVEYOR_WAITING_INCOMING),
	E3(EnumSet.of(CONVEYOR_WAITING_OUTGOING), GRIPPER_1_CONVEYOR),
	E4(EnumSet.of(GRIPPER_1_MULTI_INCOMING), MULTI_WAITING_INCOMING),
	E5(EnumSet.of(MULTI_WAITING_OUTGOING), GRIPPER_1_MULTI_OUTGOING),
	E6(EnumSet.of(GRIPPER_1_HIGHBAY), HIGH_BAY_WAITING_FOR_GRIPPER_TO_LOAD);

	private final Set<MachineState> sourceStates;
	private final MachineState targetState;

	TransferEdge(EnumSet<MachineState> sourceStates, MachineState targetState) {
		this.sourceStates = Collections.unmodifiableSet(sourceStates);
		this.targetState = targetState;
	}

	public Machine source() {
		return sourceStates.iterator().next().machine();
	}

	/** The source has to be in one of these, holding a package. */
	public Set<MachineState> sourceStates() {
		return sourceStates;
	}

	public Machine target() {
		return targetState.machine();
	}

	/** The target has to be in this state, holding nothing. */
	public MachineState targetState() {
		return targetState;
	}
}
