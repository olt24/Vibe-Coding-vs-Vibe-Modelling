package com.SE.Vibe.Coding_Base.simulation;

import java.util.Arrays;
import java.util.Optional;
import java.util.function.Supplier;

/** The six slots of a run, in line order (SRS Tables 1.2 and 4.1). */
public enum SlotType {
	SORTING_LINE("sortingLine", "sortItem", "sortingLine", SimSortingLine::new),
	VACUUM_GRIPPER_1("vacuumGripper-1", "takeItemOffSortingLine", "vacuumGripper", SimVacuumGripper::first),
	CONVEYOR_BELT("conveyorBelt", "transportItem", "conveyorBelt", SimConveyorBelt::new),
	VACUUM_GRIPPER_2("vacuumGripper-2", "takeItemOffConveyorBelt", "vacuumGripper", SimVacuumGripper::second),
	MULTI_PROCESSING("multiProcessing", "handleItem", "multiProcessing", SimMultiProcessing::new),
	HIGH_BAY("highBay", "insertItem", "highBay", SimHighBay::new);

	private final String key;
	private final String processName;
	private final String machineName;
	private final Supplier<SimMachine> factory;

	SlotType(String key, String processName, String machineName, Supplier<SimMachine> factory) {
		this.key = key;
		this.processName = processName;
		this.machineName = machineName;
		this.factory = factory;
	}

	/** The slot key used in run configurations. */
	public String key() {
		return key;
	}

	public String processName() {
		return processName;
	}

	/** The name that failure reasons use; both grippers share one. */
	public String machineName() {
		return machineName;
	}

	/** Position on the line, from 0. */
	public int lineIndex() {
		return ordinal();
	}

	/** A machine for this slot with the initial values of its attributes, as every run needs. */
	public SimMachine newMachine() {
		return factory.get();
	}

	public static Optional<SlotType> byKey(String key) {
		return Arrays.stream(values()).filter(type -> type.key.equals(key)).findFirst();
	}
}
