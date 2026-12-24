package com.SE.Vibe.Coding_Base.optimization;

/** What is predicted for a candidate (SRS OPT-3 step 3). */
public record Predictions(double packagesPerHour, double energyPerHourWh, double energyPerPackageWh) {

	/** Energy per package follows from the other two, and is 0 without packages. */
	static Predictions of(double packagesPerHour, double energyPerHourWh) {
		return new Predictions(packagesPerHour, energyPerHourWh,
				packagesPerHour == 0 ? 0 : energyPerHourWh / packagesPerHour);
	}
}
