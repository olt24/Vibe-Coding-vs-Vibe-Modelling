package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.twin.Machine.CONVEYOR_BELT_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.HIGH_BAY_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.MULTI_PROCESSING_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.SORTING_LINE_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.VACUUM_GRIPPER_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.VACUUM_GRIPPER_02;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinState;

/**
 * The states of SRS Table 4.2, under their exact names and in its order. A state with a duration is an
 * activity, one without is a wait state. Which state follows which is in {@link SimulationEngine}.
 */
public enum MachineState {

	SORTING_WAITING_INCOMING(SORTING_LINE_01, "WaitingIncoming"),
	SORTING_RUNNING(SORTING_LINE_01, "Running", 5_280),
	SORTING_WAITING_OUTGOING_RED(SORTING_LINE_01, "WaitingOutgoingRed"),
	SORTING_WAITING_OUTGOING_BLUE(SORTING_LINE_01, "WaitingOutgoingBlue"),
	SORTING_WAITING_OUTGOING_WHITE(SORTING_LINE_01, "WaitingOutgoingWhite"),

	GRIPPER_2_P1(VACUUM_GRIPPER_02, "P1"),
	GRIPPER_2_P1_TO_P2(VACUUM_GRIPPER_02, "P1toP2", 12_000),
	GRIPPER_2_P2(VACUUM_GRIPPER_02, "P2"),
	GRIPPER_2_P2_TO_P3(VACUUM_GRIPPER_02, "P2toP3", 16_000),
	GRIPPER_2_P3(VACUUM_GRIPPER_02, "P3"),
	GRIPPER_2_P3_TO_P4(VACUUM_GRIPPER_02, "P3toP4", 2_000),
	GRIPPER_2_P4(VACUUM_GRIPPER_02, "P4"),
	GRIPPER_2_P4_TO_P2(VACUUM_GRIPPER_02, "P4toP2", 3_000),

	CONVEYOR_WAITING_INCOMING(CONVEYOR_BELT_01, "WaitingIncoming"),
	CONVEYOR_WAITING_GRIPPER(CONVEYOR_BELT_01, "WaitingGripper"),
	CONVEYOR_RUNNING(CONVEYOR_BELT_01, "Running", 3_680),
	CONVEYOR_WAITING_OUTGOING(CONVEYOR_BELT_01, "WaitingOutgoing"),

	GRIPPER_1_IDLE(VACUUM_GRIPPER_01, "Idle"),
	GRIPPER_1_IDLE_TO_CONVEYOR(VACUUM_GRIPPER_01, "IdleToConveyor", 7_000),
	GRIPPER_1_CONVEYOR(VACUUM_GRIPPER_01, "Conveyor"),
	GRIPPER_1_CONVEYOR_TO_MULTI_INCOMING(VACUUM_GRIPPER_01, "ConveyorToMultiIncoming", 5_000),
	GRIPPER_1_MULTI_INCOMING(VACUUM_GRIPPER_01, "MultiIncoming"),
	GRIPPER_1_MULTI_INCOMING_TO_IDLE_2(VACUUM_GRIPPER_01, "MultiIncomingToIdle2", 5_000),
	GRIPPER_1_IDLE_2(VACUUM_GRIPPER_01, "Idle2"),
	GRIPPER_1_IDLE_2_TO_IDLE_3(VACUUM_GRIPPER_01, "Idle2ToIdle3", 3_000),
	GRIPPER_1_IDLE_3(VACUUM_GRIPPER_01, "Idle3"),
	GRIPPER_1_IDLE_3_TO_MULTI_OUTGOING(VACUUM_GRIPPER_01, "Idle3ToMultiOutgoing", 15_000),
	GRIPPER_1_MULTI_OUTGOING(VACUUM_GRIPPER_01, "MultiOutgoing"),
	GRIPPER_1_MULTI_OUTGOING_TO_HIGHBAY(VACUUM_GRIPPER_01, "MultiOutgoingToHighbay", 6_000),
	GRIPPER_1_HIGHBAY(VACUUM_GRIPPER_01, "Highbay"),
	GRIPPER_1_HIGHBAY_TO_IDLE_3(VACUUM_GRIPPER_01, "HighbayToIdle3", 3_000),
	GRIPPER_1_IDLE_3_TO_CONVEYOR(VACUUM_GRIPPER_01, "Idle3ToConveyor", 2_000),

	MULTI_WAITING_INCOMING(MULTI_PROCESSING_01, "WaitingIncoming"),
	MULTI_WAITING_GRIPPER(MULTI_PROCESSING_01, "WaitingGripper"),
	MULTI_RUNNING(MULTI_PROCESSING_01, "Running", 33_000),
	MULTI_WAITING_OUTGOING(MULTI_PROCESSING_01, "WaitingOutgoing"),

	HIGH_BAY_NOT_READY_TO_RECEIVE(HIGH_BAY_01, "NotReadyToReceive"),
	HIGH_BAY_GETTING_READY_TO_RECEIVE(HIGH_BAY_01, "GettingReadyToReceive", 32_000),
	HIGH_BAY_WAITING_FOR_GRIPPER_TO_LOAD(HIGH_BAY_01, "WaitingForGripperToLoad"),
	HIGH_BAY_STORING_PACKET(HIGH_BAY_01, "StoringPacket", 32_000);

	private final Machine machine;
	private final String stateName;
	private final long durationMicros;

	MachineState(Machine machine, String stateName) {
		this(machine, stateName, 0);
	}

	MachineState(Machine machine, String stateName, int durationMillis) {
		this.machine = machine;
		this.stateName = stateName;
		this.durationMicros = durationMillis * 1_000L;
	}

	public Machine machine() {
		return machine;
	}

	/** The name Table 4.2 gives the state. Different machines have states of the same name. */
	public String stateName() {
		return stateName;
	}

	/** How long the activity takes at m = 1, in simulated microseconds; 0 for a wait state. */
	public long durationMicros() {
		return durationMicros;
	}

	public boolean isActivity() {
		return durationMicros > 0;
	}

	/** The state of the simulated twin in this state while the machine is not overheated (MOD-9). */
	public TwinState twinState() {
		return isActivity() ? TwinState.RUNNING : TwinState.IDLE;
	}
}
