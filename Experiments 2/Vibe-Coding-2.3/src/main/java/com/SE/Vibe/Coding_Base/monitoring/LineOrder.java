package com.SE.Vibe.Coding_Base.monitoring;

import java.util.List;

/** The fixed line order of the six machines (SRS Table 1.2). */
public final class LineOrder {

	public static final List<String> MACHINE_IDS = List.of("SortingLine01", "VacuumGripper01", "ConveyorBelt01",
			"VacuumGripper02", "MultiProcessing01", "HighBay01");

	private LineOrder() {
	}

	/** Line index of a known machine ID, or -1 for a machine outside the six. */
	public static int indexOf(String machineId) {
		return MACHINE_IDS.indexOf(machineId);
	}
}
