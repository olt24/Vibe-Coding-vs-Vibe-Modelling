package com.SE.Vibe.Coding_Base.optimization;

/** What OPT-3 step 3 expects of a candidate. Energy in Wh. */
public record Prediction(double packagesPerHour, double energyPerHour, double energyPerPackage) {
}
