package com.SE.Vibe.Coding_Base.monitoring;

import java.util.List;

/** The order of the six machines on the production line (SRS Table 1.2). */
public final class LineOrder {

	public static final List<String> MACHINE_IDS = List.of("SortingLine01", "VacuumGripper01", "ConveyorBelt01",
			"VacuumGripper02", "MultiProcessing01", "HighBay01");

	private LineOrder() {
	}
}
