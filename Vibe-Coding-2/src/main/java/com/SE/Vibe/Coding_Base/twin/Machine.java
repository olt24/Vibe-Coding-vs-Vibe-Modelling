package com.SE.Vibe.Coding_Base.twin;

import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;

/**
 * The six machines of Island 1. They are declared in process order, which is the
 * order of {@link #values()} and of every list of machines.
 */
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

	/** The name used in topics and in the API; it carries no island prefix. */
	public String machineName() {
		return machineName;
	}

	public MachineType type() {
		return type;
	}

	public static Optional<Machine> byName(String machineName) {
		return Arrays.stream(values())
				.filter(machine -> machine.machineName.equals(machineName))
				.findFirst();
	}

	/**
	 * The attributes of this machine's twin with their initial values, in the order
	 * of SRS Table 3.1. Unset enumerations are null.
	 */
	public Map<String, Object> initialAttributes() {
		Map<String, Object> attributes = new LinkedHashMap<>();
		switch (type) {
			case SORTING_LINE -> {
				attributes.put("conveyorRunning", false);
				attributes.put("colorPresent", null);
				attributes.put("ejectedToBranch", null);
			}
			case VACUUM_GRIPPER -> {
				attributes.put("rotation", 0.0);
				attributes.put("height", 0L);
				attributes.put("forward", 0L);
			}
			case CONVEYOR_BELT -> {
				attributes.put("forward", false);
				attributes.put("conveyorRunning", false);
			}
			case MULTI_PROCESSING -> {
				attributes.put("gripperPosition", null);
				putFalse(attributes, "turntablePosVacuum", "turntablePosBelt", "turntablePosSaw", "sensOven",
						"ovenLight", "compressorOn");
			}
			case HIGH_BAY -> {
				putFalse(attributes, "cantileverForward", "cantileverBackward", "cantileverUp", "cantileverDown",
						"conveyorForward", "conveyorBackward");
				attributes.put("horizontal", 0L);
				attributes.put("height", 0L);
			}
		}
		return attributes;
	}

	private static void putFalse(Map<String, Object> attributes, String... names) {
		for (String name : names) {
			attributes.put(name, false);
		}
	}
}
