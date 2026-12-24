package com.SE.Vibe.Coding_Base.optimization;

/**
 * What a prediction takes from a stored run.
 *
 * @param vector g and the six m in tenths, in the order of OPT-3 step 2
 * @param generatedPackages 0, like the energy, for a run without results (PLAN.md I-14)
 * @param totalEnergy in Wh
 * @param durationMinutes T as it was configured, however long the run went on
 */
public record PastRun(long id, int[] vector, long generatedPackages, double totalEnergy, int durationMinutes) {
}
