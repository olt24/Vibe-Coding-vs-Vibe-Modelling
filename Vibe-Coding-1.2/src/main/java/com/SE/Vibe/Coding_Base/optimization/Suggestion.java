package com.SE.Vibe.Coding_Base.optimization;

import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;

/**
 * The best candidate for a goal.
 *
 * @param parameters all of them, in the form a run is started with
 * @param predictedEnergyPerHour in Wh, as the energy per package
 */
public record Suggestion(RunParameters parameters, double predictedPackagesPerHour, double predictedEnergyPerHour,
		double predictedEnergyPerPackage) {
}
