package com.SE.Vibe.Coding_Base.optimization;

/** The goals of SRS OPT-1, in the order their suggestions are given. */
public enum Goal {

	MAX_PACKAGES_PER_HOUR {
		@Override
		boolean better(Predictions one, Predictions other) {
			return one.packagesPerHour() > other.packagesPerHour();
		}
	},
	MIN_ENERGY_PER_HOUR {
		@Override
		boolean better(Predictions one, Predictions other) {
			return one.energyPerHourWh() < other.energyPerHourWh();
		}
	},
	MIN_ENERGY_PER_PACKAGE {
		@Override
		boolean better(Predictions one, Predictions other) {
			return one.energyPerPackageWh() < other.energyPerPackageWh();
		}
	};

	/** Whether the first is strictly better for this goal than the second. */
	abstract boolean better(Predictions one, Predictions other);
}
