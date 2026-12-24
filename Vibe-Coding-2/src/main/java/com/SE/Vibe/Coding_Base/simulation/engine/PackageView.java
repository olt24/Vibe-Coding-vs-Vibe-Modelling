package com.SE.Vibe.Coding_Base.simulation.engine;

import java.util.List;
import java.util.Optional;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;

/**
 * A package as it is at one moment.
 *
 * @param id              from 0, in the order of creation
 * @param createdMicros   the simulated time of creation
 * @param completedMicros the simulated time of completion, or null while it is in the line
 * @param position        the index in {@link #PATH} of where it is, or was last
 */
public record PackageView(int id, PackageColor colour, long createdMicros, Long completedMicros, int position) {

	/** The path of every package (PLAN.md I-19); it passes VacuumGripper01 twice. */
	public static final List<Machine> PATH = List.of(Machine.SORTING_LINE_01, Machine.VACUUM_GRIPPER_02,
			Machine.CONVEYOR_BELT_01, Machine.VACUUM_GRIPPER_01, Machine.MULTI_PROCESSING_01,
			Machine.VACUUM_GRIPPER_01, Machine.HIGH_BAY_01);

	public boolean completed() {
		return completedMicros != null;
	}

	/** @return the machine that holds the package; none once it is completed */
	public Optional<Machine> machine() {
		return completed() ? Optional.empty() : Optional.of(PATH.get(position));
	}
}
