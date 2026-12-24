package com.SE.Vibe.Coding_Base.optimization;

/** What a parameter set is predicted to do (SRS OPT-3, step 3). */
public record Prediction(double packagesPerHour, double energyPerHourWh, double energyPerPackageWh) {

	/** @return the prediction, with the energy per package that follows from the other two */
	static Prediction of(double packagesPerHour, double energyPerHourWh) {
		return new Prediction(packagesPerHour, energyPerHourWh,
				packagesPerHour == 0 ? 0 : energyPerHourWh / packagesPerHour);
	}
}
