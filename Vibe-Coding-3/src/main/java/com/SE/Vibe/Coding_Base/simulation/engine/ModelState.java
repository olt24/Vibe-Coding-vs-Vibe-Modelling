package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.twin.Machine.CONVEYOR_BELT_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.HIGH_BAY_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.MULTI_PROCESSING_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.SORTING_LINE_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.VACUUM_GRIPPER_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.VACUUM_GRIPPER_02;

import java.util.Arrays;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * The states of SRS Table 4.2, one constant per row and in its order: machine, exact name and duration
 * at multiplier 1 (AS-2). A state with a duration is an activity, one without a wait state. The first
 * state of each machine is its initial one. The exits of the table are in {@link SimulationEngine}.
 */
enum ModelState {

	SL_WAITING_INCOMING(SORTING_LINE_01, "WaitingIncoming"),
	SL_RUNNING(SORTING_LINE_01, "Running", 5_280),
	SL_WAITING_OUTGOING_RED(SORTING_LINE_01, "WaitingOutgoingRed"),
	SL_WAITING_OUTGOING_BLUE(SORTING_LINE_01, "WaitingOutgoingBlue"),
	SL_WAITING_OUTGOING_WHITE(SORTING_LINE_01, "WaitingOutgoingWhite"),

	VG2_P1(VACUUM_GRIPPER_02, "P1"),
	VG2_P1_TO_P2(VACUUM_GRIPPER_02, "P1toP2", 12_000),
	VG2_P2(VACUUM_GRIPPER_02, "P2"),
	VG2_P2_TO_P3(VACUUM_GRIPPER_02, "P2toP3", 16_000),
	VG2_P3(VACUUM_GRIPPER_02, "P3"),
	VG2_P3_TO_P4(VACUUM_GRIPPER_02, "P3toP4", 2_000),
	VG2_P4(VACUUM_GRIPPER_02, "P4"),
	VG2_P4_TO_P2(VACUUM_GRIPPER_02, "P4toP2", 3_000),

	CB_WAITING_INCOMING(CONVEYOR_BELT_01, "WaitingIncoming"),
	CB_WAITING_GRIPPER(CONVEYOR_BELT_01, "WaitingGripper"),
	CB_RUNNING(CONVEYOR_BELT_01, "Running", 3_680),
	CB_WAITING_OUTGOING(CONVEYOR_BELT_01, "WaitingOutgoing"),

	VG1_IDLE(VACUUM_GRIPPER_01, "Idle"),
	VG1_IDLE_TO_CONVEYOR(VACUUM_GRIPPER_01, "IdleToConveyor", 7_000),
	VG1_CONVEYOR(VACUUM_GRIPPER_01, "Conveyor"),
	VG1_CONVEYOR_TO_MULTI_INCOMING(VACUUM_GRIPPER_01, "ConveyorToMultiIncoming", 5_000),
	VG1_MULTI_INCOMING(VACUUM_GRIPPER_01, "MultiIncoming"),
	VG1_MULTI_INCOMING_TO_IDLE2(VACUUM_GRIPPER_01, "MultiIncomingToIdle2", 5_000),
	VG1_IDLE2(VACUUM_GRIPPER_01, "Idle2"),
	VG1_IDLE2_TO_IDLE3(VACUUM_GRIPPER_01, "Idle2ToIdle3", 3_000),
	VG1_IDLE3(VACUUM_GRIPPER_01, "Idle3"),
	VG1_IDLE3_TO_MULTI_OUTGOING(VACUUM_GRIPPER_01, "Idle3ToMultiOutgoing", 15_000),
	VG1_MULTI_OUTGOING(VACUUM_GRIPPER_01, "MultiOutgoing"),
	VG1_MULTI_OUTGOING_TO_HIGHBAY(VACUUM_GRIPPER_01, "MultiOutgoingToHighbay", 6_000),
	VG1_HIGHBAY(VACUUM_GRIPPER_01, "Highbay"),
	VG1_HIGHBAY_TO_IDLE3(VACUUM_GRIPPER_01, "HighbayToIdle3", 3_000),
	VG1_IDLE3_TO_CONVEYOR(VACUUM_GRIPPER_01, "Idle3ToConveyor", 2_000),

	MP_WAITING_INCOMING(MULTI_PROCESSING_01, "WaitingIncoming"),
	MP_WAITING_GRIPPER(MULTI_PROCESSING_01, "WaitingGripper"),
	MP_RUNNING(MULTI_PROCESSING_01, "Running", 33_000),
	MP_WAITING_OUTGOING(MULTI_PROCESSING_01, "WaitingOutgoing"),

	HB_NOT_READY_TO_RECEIVE(HIGH_BAY_01, "NotReadyToReceive"),
	HB_GETTING_READY_TO_RECEIVE(HIGH_BAY_01, "GettingReadyToReceive", 32_000),
	HB_WAITING_FOR_GRIPPER_TO_LOAD(HIGH_BAY_01, "WaitingForGripperToLoad"),
	HB_STORING_PACKET(HIGH_BAY_01, "StoringPacket", 32_000);

	private final Machine machine;
	private final String tableName;
	private final int durationMillis;

	ModelState(Machine machine, String tableName) {
		this(machine, tableName, 0);
	}

	ModelState(Machine machine, String tableName, int durationMillis) {
		this.machine = machine;
		this.tableName = tableName;
		this.durationMillis = durationMillis;
	}

	Machine machine() {
		return machine;
	}

	/** The name in Table 4.2. */
	String tableName() {
		return tableName;
	}

	/** At multiplier 1; 0 for a wait state. */
	int durationMillis() {
		return durationMillis;
	}

	boolean isActivity() {
		return durationMillis > 0;
	}

	boolean isSortingLineWaitingOutgoing() {
		return this == SL_WAITING_OUTGOING_RED || this == SL_WAITING_OUTGOING_BLUE
				|| this == SL_WAITING_OUTGOING_WHITE;
	}

	static ModelState initial(Machine machine) {
		return Arrays.stream(values()).filter(state -> state.machine == machine).findFirst().orElseThrow();
	}
}
