package com.SE.Vibe.Coding_Base.monitoring;

import java.util.random.RandomGenerator;

/** The invented values a machine gets once, at registration (SRS MON-7). */
final class InventedValues {

	private InventedValues() {
	}

	/** Uniform from 43 to 65 °C, rounded to two decimals. */
	static double temperature(RandomGenerator random) {
		return Math.round(random.nextDouble(43.0, 65.0) * 100) / 100.0;
	}

	/** Uniform from the integers 100 to 140. */
	static int rpm(RandomGenerator random) {
		return random.nextInt(100, 141);
	}
}
