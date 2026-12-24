package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.engine.ModelConstants.MAX_PACKETS;
import static com.SE.Vibe.Coding_Base.twin.Machine.CONVEYOR_BELT_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.HIGH_BAY_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.MULTI_PROCESSING_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.SORTING_LINE_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.VACUUM_GRIPPER_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.VACUUM_GRIPPER_02;

import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.simulation.engine.PackageColor;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulatedPackage;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;
import com.SE.Vibe.Coding_Base.twin.Machine;

/**
 * The packages of a run at one moment (SRS SIM-8): the latest ones one by one, and statistics over all
 * of them, as SRS Table 4.3 defines them.
 *
 * @param packages the latest packages, at most {@code MAX_PACKETS}, in the order of creation
 * @param packagesPerColour all packages of the run by colour
 * @param averageLeadTimeSeconds simulated, over all completed packages; null if there is none
 * @param realThroughput packages created per hour of the configured duration
 */
public record RunTracking(
		long runId,
		List<TrackedPackage> packages,
		Map<PackageColor, Integer> packagesPerColour,
		Double averageLeadTimeSeconds,
		double realThroughput) {

	/** The machine of a completed package, which has left the line. */
	static final String COMPLETED = "completed";

	/** The machines at the positions of the path of PLAN.md I-19; {@code VacuumGripper01} comes twice. */
	private static final List<Machine> PATH = List.of(SORTING_LINE_01, VACUUM_GRIPPER_02, CONVEYOR_BELT_01,
			VACUUM_GRIPPER_01, MULTI_PROCESSING_01, VACUUM_GRIPPER_01, HIGH_BAY_01);

	/**
	 * @param machine the name of the machine holding it, or {@code completed}
	 * @param progressPercent along the path: its position of 0 to 6, divided by 7; 100 once completed
	 */
	public record TrackedPackage(int id, PackageColor colour, String machine, double progressPercent) {

		static TrackedPackage of(SimulatedPackage one) {
			return new TrackedPackage(one.id(), one.colour(),
					one.completed() ? COMPLETED : PATH.get(one.pathPosition()).machineName(), one.progressPercent());
		}
	}

	/** @param results the results of the engine as it is now */
	static RunTracking of(long runId, SimulationEngine engine, RunResults results) {
		return new RunTracking(runId, engine.latestPackages(MAX_PACKETS).stream().map(TrackedPackage::of).toList(),
				results.packagesPerColour(),
				results.averageLeadTimeSeconds().isPresent() ? results.averageLeadTimeSeconds().getAsDouble() : null,
				results.realThroughput());
	}
}
