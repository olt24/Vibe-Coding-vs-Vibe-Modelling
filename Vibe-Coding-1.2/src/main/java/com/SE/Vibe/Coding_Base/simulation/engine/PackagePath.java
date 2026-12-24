package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.twin.Machine.CONVEYOR_BELT_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.HIGH_BAY_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.MULTI_PROCESSING_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.SORTING_LINE_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.VACUUM_GRIPPER_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.VACUUM_GRIPPER_02;

import java.util.List;

import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * The seven places of the package path, in order (PLAN.md I-19). VacuumGripper01 is on it twice: before and
 * after MultiProcessing01.
 */
public final class PackagePath {

	public static final List<Machine> MACHINES = List.of(SORTING_LINE_01, VACUUM_GRIPPER_02, CONVEYOR_BELT_01,
			VACUUM_GRIPPER_01, MULTI_PROCESSING_01, VACUUM_GRIPPER_01, HIGH_BAY_01);

	private PackagePath() {
	}
}
