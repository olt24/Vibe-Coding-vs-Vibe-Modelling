package com.SE.Vibe.Coding_Base.monitoring;

import java.util.Arrays;
import java.util.Optional;
import java.util.function.Supplier;

/** The machine types DTPS knows, by their names in the configuration file (SRS Table 3.2). */
public enum MachineType {
	CONVEYOR_BELT("ConveyorBelt", MonitoringConveyorBelt::new),
	HIGH_BAY("HighBay", MonitoringHighBay::new),
	MULTI_PROCESSING("MultiProcessingwithOven", MonitoringMultiProcessing::new),
	SORTING_LINE("SortingLine", MonitoringSortingLine::new),
	VACUUM_GRIPPER("VacuumGripper", MonitoringVacuumGripper::new);

	private final String typeName;
	private final Supplier<MonitoringMachine> factory;

	MachineType(String typeName, Supplier<MonitoringMachine> factory) {
		this.typeName = typeName;
		this.factory = factory;
	}

	public String typeName() {
		return typeName;
	}

	/** A machine of this type with the initial values of its attributes. */
	public MonitoringMachine newMachine() {
		MonitoringMachine machine = factory.get();
		machine.setName(typeName);
		return machine;
	}

	public static Optional<MachineType> byName(String typeName) {
		return Arrays.stream(values()).filter(type -> type.typeName.equals(typeName)).findFirst();
	}
}
