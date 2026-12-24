package com.SE.Vibe.Coding_Base.replay;

import java.nio.file.Path;
import java.util.Map;

/** The settings of the replay, all from the environment. */
record Settings(String brokerUrl, Path file, int repetitions) {

	static final String BROKER_URL = "REPLAY_BROKER_URL";
	static final String FILE = "REPLAY_FILE";
	static final String REPETITIONS = "REPLAY_REPETITIONS";

	static Settings from(Map<String, String> environment) {
		return new Settings(
				value(environment, BROKER_URL, "tcp://localhost:1883"),
				Path.of(value(environment, FILE, "material/simple_process.csv")),
				positiveNumber(value(environment, REPETITIONS, "1000000")));
	}

	/** A variable that is set but blank counts as not set. */
	private static String value(Map<String, String> environment, String name, String fallback) {
		String value = environment.get(name);
		return value == null || value.isBlank() ? fallback : value.strip();
	}

	private static int positiveNumber(String text) {
		try {
			int number = Integer.parseInt(text);
			if (number > 0) {
				return number;
			}
		} catch (NumberFormatException notANumber) {
			// Reported below like a number that is not positive.
		}
		throw new IllegalArgumentException(REPETITIONS + " must be a whole number of at least 1, not: " + text);
	}
}
