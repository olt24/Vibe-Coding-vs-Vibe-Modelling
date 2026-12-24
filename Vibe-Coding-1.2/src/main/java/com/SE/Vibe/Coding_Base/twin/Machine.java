package com.SE.Vibe.Coding_Base.twin;

import java.util.Optional;

/** The six machines of the line. The declaration order is the process order, used in every list. */
public enum Machine {

	SORTING_LINE_01("SortingLine01", MachineType.SORTING_LINE),
	VACUUM_GRIPPER_02("VacuumGripper02", MachineType.VACUUM_GRIPPER),
	CONVEYOR_BELT_01("ConveyorBelt01", MachineType.CONVEYOR_BELT),
	VACUUM_GRIPPER_01("VacuumGripper01", MachineType.VACUUM_GRIPPER),
	MULTI_PROCESSING_01("MultiProcessing01", MachineType.MULTI_PROCESSING),
	HIGH_BAY_01("HighBay01", MachineType.HIGH_BAY);

	private final String machineName;
	private final MachineType type;

	Machine(String machineName, MachineType type) {
		this.machineName = machineName;
		this.type = type;
	}

	public String machineName() {
		return machineName;
	}

	public MachineType type() {
		return type;
	}

	/** The machine with exactly this name, if it is one of the six. */
	public static Optional<Machine> byName(String machineName) {
		for (Machine machine : values()) {
			if (machine.machineName.equals(machineName)) {
				return Optional.of(machine);
			}
		}
		return Optional.empty();
	}
}
