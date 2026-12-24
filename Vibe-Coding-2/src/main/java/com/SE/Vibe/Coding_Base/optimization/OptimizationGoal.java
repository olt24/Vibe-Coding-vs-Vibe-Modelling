package com.SE.Vibe.Coding_Base.optimization;

/** What suggestions can be asked for (SRS OPT-1), in the order in which they are given. */
public enum OptimizationGoal {

	MAX_PACKAGES_PER_HOUR,
	MIN_ENERGY_PER_HOUR,
	MIN_ENERGY_PER_PACKAGE;

	/** @return whether a prediction is strictly better than another for this goal */
	boolean better(Prediction prediction, Prediction than) {
		return switch (this) {
			case MAX_PACKAGES_PER_HOUR -> prediction.packagesPerHour() > than.packagesPerHour();
			case MIN_ENERGY_PER_HOUR -> prediction.energyPerHourWh() < than.energyPerHourWh();
			case MIN_ENERGY_PER_PACKAGE -> prediction.energyPerPackageWh() < than.energyPerPackageWh();
		};
	}
}
