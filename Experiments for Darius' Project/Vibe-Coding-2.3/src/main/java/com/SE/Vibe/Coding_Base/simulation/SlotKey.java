package com.SE.Vibe.Coding_Base.simulation;

/** The six slots in line order, with their slot machine names and process names (SRS Tables 1.2 and 4.1). */
public enum SlotKey {
	SORTING_LINE("sortingLine", "sortingLine", "sortItem"),
	VACUUM_GRIPPER_1("vacuumGripper-1", "vacuumGripper", "takeItemOffSortingLine"),
	CONVEYOR_BELT("conveyorBelt", "conveyorBelt", "transportItem"),
	VACUUM_GRIPPER_2("vacuumGripper-2", "vacuumGripper", "takeItemOffConveyorBelt"),
	MULTI_PROCESSING("multiProcessing", "multiProcessing", "handleItem"),
	HIGH_BAY("highBay", "highBay", "insertItem");

	private final String key;
	private final String machineName;
	private final String processName;

	SlotKey(String key, String machineName, String processName) {
		this.key = key;
		this.machineName = machineName;
		this.processName = processName;
	}

	/** The slot key as used in run configurations, for example vacuumGripper-1. */
	public String key() {
		return key;
	}

	/** The slot machine name used in failure reasons; both grippers are vacuumGripper. */
	public String machineName() {
		return machineName;
	}

	public String processName() {
		return processName;
	}

	/** Position in line order, 0 to 5. */
	public int lineIndex() {
		return ordinal();
	}

	public static SlotKey fromKey(String key) {
		for (SlotKey k : values()) {
			if (k.key.equals(key)) {
				return k;
			}
		}
		throw new IllegalArgumentException("Unknown slot key " + key);
	}
}
