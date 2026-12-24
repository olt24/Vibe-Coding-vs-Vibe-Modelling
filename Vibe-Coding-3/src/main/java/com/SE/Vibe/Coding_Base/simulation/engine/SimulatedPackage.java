package com.SE.Vibe.Coding_Base.simulation.engine;

/**
 * A simulated package at one moment.
 *
 * @param id counted from 0 in the order of creation
 * @param completedAtMicros null while it is not completed
 * @param pathPosition where it is on the path, or was last: 0 at {@code SortingLine01}, 1 to 6 after the
 * edges E1 to E6, so {@code VacuumGripper01} is at 3 and at 5 and {@code HighBay01} at 6
 */
public record SimulatedPackage(int id, PackageColor colour, long createdAtMicros, Long completedAtMicros,
		int pathPosition) {

	/** The number of positions on the path. */
	public static final int PATH_POSITIONS = 7;

	public boolean completed() {
		return completedAtMicros != null;
	}

	/** Progress along the path in percent (PLAN.md I-19). */
	public double progressPercent() {
		return completed() ? 100 : 100.0 * pathPosition / PATH_POSITIONS;
	}
}
