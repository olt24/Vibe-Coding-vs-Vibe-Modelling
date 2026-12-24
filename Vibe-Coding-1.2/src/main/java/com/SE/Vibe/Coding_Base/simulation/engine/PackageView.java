package com.SE.Vibe.Coding_Base.simulation.engine;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;

/**
 * A package as it is at one moment.
 *
 * @param id counted from 0 in the order of creation
 * @param createdAtMicros simulated time of its creation
 * @param completedAtMicros simulated time at which it was stored, or null while it is not completed
 * @param pathPosition how far along the package path it is (PLAN.md I-19): 0 SortingLine01,
 * 1 VacuumGripper02, 2 ConveyorBelt01, 3 VacuumGripper01 the first time, 4 MultiProcessing01,
 * 5 VacuumGripper01 the second time, 6 HighBay01, where a completed package stays
 */
public record PackageView(int id, PackageColor colour, long createdAtMicros, Long completedAtMicros,
		int pathPosition) {

	public boolean isCompleted() {
		return completedAtMicros != null;
	}

	/** The machine holding it, or null once it is completed. */
	public Machine currentMachine() {
		return isCompleted() ? null : PackagePath.MACHINES.get(pathPosition);
	}

	/** Its progress along the path (PLAN.md I-19): its place, 0 to 6, out of 7, and 100 once completed. */
	public double progressPercent() {
		return isCompleted() ? 100 : pathPosition * 100.0 / PackagePath.MACHINES.size();
	}
}
