package com.SE.Vibe.Coding_Base.monitoring;

/** Maps the configured type name to the machine subtype of SRS Table 5.1. */
public final class MachineTypes {

	private MachineTypes() {
	}

	public static boolean isKnown(String type) {
		return switch (type) {
			case "ConveyorBelt", "HighBay", "MultiProcessingwithOven", "SortingLine", "VacuumGripper" -> true;
			default -> false;
		};
	}

	public static MonitoringMachine create(String type) {
		return switch (type) {
			case "ConveyorBelt" -> new MonitoringConveyorBelt();
			case "HighBay" -> new MonitoringHighBay();
			case "MultiProcessingwithOven" -> new MonitoringMultiProcessing();
			case "SortingLine" -> new MonitoringSortingLine();
			case "VacuumGripper" -> new MonitoringVacuumGripper();
			default -> throw new IllegalArgumentException("Unknown machine type " + type);
		};
	}
}
