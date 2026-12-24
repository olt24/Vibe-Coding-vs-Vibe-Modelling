package com.SE.Vibe.Coding_Base.scheduling;

import java.util.Arrays;
import java.util.Optional;

import com.fasterxml.jackson.annotation.JsonValue;

/** The machines a schedule can name, by their schedule keys (SRS Table 1.2), in line order. */
public enum ScheduleMachine {
	SORTING_LINE("sortingLine", "SortingLine01"),
	VACUUM_GRIPPER_1("vacuumGripper1", "VacuumGripper01"),
	CONVEYOR_BELT("conveyorBelt", "ConveyorBelt01"),
	VACUUM_GRIPPER_2("vacuumGripper2", "VacuumGripper02"),
	MULTI_PROCESSING("multiProcessing", "MultiProcessing01"),
	HIGH_BAY("highBay", "HighBay01");

	private final String key;
	private final String machineId;

	ScheduleMachine(String key, String machineId) {
		this.key = key;
		this.machineId = machineId;
	}

	@JsonValue
	public String key() {
		return key;
	}

	/** The ID of the monitored machine the key names. */
	public String machineId() {
		return machineId;
	}

	public static Optional<ScheduleMachine> byKey(String key) {
		return Arrays.stream(values()).filter(machine -> machine.key.equals(key)).findFirst();
	}
}
