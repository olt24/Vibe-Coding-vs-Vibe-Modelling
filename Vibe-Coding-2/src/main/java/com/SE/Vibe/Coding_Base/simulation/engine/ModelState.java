package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.Arrays;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * Every state of every machine, as in SRS Table 4.2. A state with a duration is
 * an activity; one without is a wait state. The durations are simulated seconds
 * at a speed multiplier of 1 (AS-2).
 */
public enum ModelState {

	SORTING_LINE_WAITING_INCOMING(Machine.SORTING_LINE_01, "WaitingIncoming"),
	SORTING_LINE_RUNNING(Machine.SORTING_LINE_01, "Running", 5_280),
	SORTING_LINE_WAITING_OUTGOING_RED(Machine.SORTING_LINE_01, "WaitingOutgoingRed"),
	SORTING_LINE_WAITING_OUTGOING_BLUE(Machine.SORTING_LINE_01, "WaitingOutgoingBlue"),
	SORTING_LINE_WAITING_OUTGOING_WHITE(Machine.SORTING_LINE_01, "WaitingOutgoingWhite"),

	GRIPPER_2_P1(Machine.VACUUM_GRIPPER_02, "P1"),
	GRIPPER_2_P1_TO_P2(Machine.VACUUM_GRIPPER_02, "P1toP2", 12_000),
	GRIPPER_2_P2(Machine.VACUUM_GRIPPER_02, "P2"),
	GRIPPER_2_P2_TO_P3(Machine.VACUUM_GRIPPER_02, "P2toP3", 16_000),
	GRIPPER_2_P3(Machine.VACUUM_GRIPPER_02, "P3"),
	GRIPPER_2_P3_TO_P4(Machine.VACUUM_GRIPPER_02, "P3toP4", 2_000),
	GRIPPER_2_P4(Machine.VACUUM_GRIPPER_02, "P4"),
	GRIPPER_2_P4_TO_P2(Machine.VACUUM_GRIPPER_02, "P4toP2", 3_000),

	CONVEYOR_WAITING_INCOMING(Machine.CONVEYOR_BELT_01, "WaitingIncoming"),
	CONVEYOR_WAITING_GRIPPER(Machine.CONVEYOR_BELT_01, "WaitingGripper"),
	CONVEYOR_RUNNING(Machine.CONVEYOR_BELT_01, "Running", 3_680),
	CONVEYOR_WAITING_OUTGOING(Machine.CONVEYOR_BELT_01, "WaitingOutgoing"),

	GRIPPER_1_IDLE(Machine.VACUUM_GRIPPER_01, "Idle"),
	GRIPPER_1_IDLE_TO_CONVEYOR(Machine.VACUUM_GRIPPER_01, "IdleToConveyor", 7_000),
	GRIPPER_1_CONVEYOR(Machine.VACUUM_GRIPPER_01, "Conveyor"),
	GRIPPER_1_CONVEYOR_TO_MULTI_INCOMING(Machine.VACUUM_GRIPPER_01, "ConveyorToMultiIncoming", 5_000),
	GRIPPER_1_MULTI_INCOMING(Machine.VACUUM_GRIPPER_01, "MultiIncoming"),
	GRIPPER_1_MULTI_INCOMING_TO_IDLE_2(Machine.VACUUM_GRIPPER_01, "MultiIncomingToIdle2", 5_000),
	GRIPPER_1_IDLE_2(Machine.VACUUM_GRIPPER_01, "Idle2"),
	GRIPPER_1_IDLE_2_TO_IDLE_3(Machine.VACUUM_GRIPPER_01, "Idle2ToIdle3", 3_000),
	GRIPPER_1_IDLE_3(Machine.VACUUM_GRIPPER_01, "Idle3"),
	GRIPPER_1_IDLE_3_TO_MULTI_OUTGOING(Machine.VACUUM_GRIPPER_01, "Idle3ToMultiOutgoing", 15_000),
	GRIPPER_1_MULTI_OUTGOING(Machine.VACUUM_GRIPPER_01, "MultiOutgoing"),
	GRIPPER_1_MULTI_OUTGOING_TO_HIGHBAY(Machine.VACUUM_GRIPPER_01, "MultiOutgoingToHighbay", 6_000),
	GRIPPER_1_HIGHBAY(Machine.VACUUM_GRIPPER_01, "Highbay"),
	GRIPPER_1_HIGHBAY_TO_IDLE_3(Machine.VACUUM_GRIPPER_01, "HighbayToIdle3", 3_000),
	GRIPPER_1_IDLE_3_TO_CONVEYOR(Machine.VACUUM_GRIPPER_01, "Idle3ToConveyor", 2_000),

	PROCESSING_WAITING_INCOMING(Machine.MULTI_PROCESSING_01, "WaitingIncoming"),
	PROCESSING_WAITING_GRIPPER(Machine.MULTI_PROCESSING_01, "WaitingGripper"),
	PROCESSING_RUNNING(Machine.MULTI_PROCESSING_01, "Running", 33_000),
	PROCESSING_WAITING_OUTGOING(Machine.MULTI_PROCESSING_01, "WaitingOutgoing"),

	HIGH_BAY_NOT_READY_TO_RECEIVE(Machine.HIGH_BAY_01, "NotReadyToReceive"),
	HIGH_BAY_GETTING_READY_TO_RECEIVE(Machine.HIGH_BAY_01, "GettingReadyToReceive", 32_000),
	HIGH_BAY_WAITING_FOR_GRIPPER_TO_LOAD(Machine.HIGH_BAY_01, "WaitingForGripperToLoad"),
	HIGH_BAY_STORING_PACKET(Machine.HIGH_BAY_01, "StoringPacket", 32_000);

	private final Machine machine;
	private final String stateName;
	private final long baseMicros;

	ModelState(Machine machine, String stateName) {
		this(machine, stateName, 0);
	}

	ModelState(Machine machine, String stateName, long baseMillis) {
		this.machine = machine;
		this.stateName = stateName;
		this.baseMicros = baseMillis * 1_000;
	}

	public Machine machine() {
		return machine;
	}

	/** @return the name in SRS Table 4.2; several machines share some names */
	public String stateName() {
		return stateName;
	}

	public boolean isActivity() {
		return baseMicros > 0;
	}

	/** @return the duration at a speed multiplier of 1, or 0 for a wait state */
	public long baseMicros() {
		return baseMicros;
	}

	/**
	 * How long an activity lasts for a speed multiplier given in tenths: its base
	 * duration divided by the multiplier (MOD-4), to the nearest microsecond.
	 */
	public long durationMicros(int multiplierTenths) {
		if (!isActivity()) {
			throw new IllegalStateException(stateName + " is a wait state and has no duration");
		}
		return divided(baseMicros, multiplierTenths);
	}

	/** @return a duration divided by a speed multiplier in tenths, to the nearest microsecond */
	static long divided(long micros, int multiplierTenths) {
		return (micros * 10 + multiplierTenths / 2) / multiplierTenths;
	}

	/** @return the state in which a machine starts every run */
	public static ModelState initial(Machine machine) {
		// Each machine's initial state is the first listed for it.
		return Arrays.stream(values()).filter(state -> state.machine == machine).findFirst().orElseThrow();
	}
}
