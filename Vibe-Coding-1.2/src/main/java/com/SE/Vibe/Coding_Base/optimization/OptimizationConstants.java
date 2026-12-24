package com.SE.Vibe.Coding_Base.optimization;

/** The constants of SRS OPT-3. */
public final class OptimizationConstants {

	/** How many candidate parameter sets a request tries (OPT-3 step 1). */
	public static final int PREDICTION_RANDOM_SAMPLES = 1000;

	/** How many of the nearest stored runs a prediction is made from (OPT-3 step 2). */
	public static final int K = 5;

	private OptimizationConstants() {
	}
}
