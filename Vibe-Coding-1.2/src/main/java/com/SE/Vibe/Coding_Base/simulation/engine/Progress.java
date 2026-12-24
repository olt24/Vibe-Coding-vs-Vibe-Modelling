package com.SE.Vibe.Coding_Base.simulation.engine;

/**
 * How far a run has come.
 *
 * @param timeMicros the simulated time reached
 * @param overheatingEvents the overheatings of all machines together
 */
public record Progress(long timeMicros, boolean ended, long expectedPackages, int generatedPackages,
		int completedPackages, int overheatingEvents) {
}
