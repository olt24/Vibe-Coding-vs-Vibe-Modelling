package com.SE.Vibe.Coding_Base.replay;

import java.nio.file.InvalidPathException;
import java.nio.file.Path;
import java.util.Map;

/** The replay's settings from the environment; an unset or empty variable means the default. */
record Settings(String brokerUrl, Path file, int repetitions) {

	static final String BROKER_URL = "REPLAY_BROKER_URL";
	static final String FILE = "REPLAY_FILE";
	static final String REPETITIONS = "REPLAY_REPETITIONS";

	private static final int DEFAULT_REPETITIONS = 1_000_000;

	/** @throws IllegalArgumentException with a message that names the variable */
	static Settings from(Map<String, String> environment) {
		String url = value(environment, BROKER_URL, "tcp://localhost:1883");
		String file = value(environment, FILE, "material/simple_process.csv");
		String repetitions = value(environment, REPETITIONS, Integer.toString(DEFAULT_REPETITIONS));
		int count;
		try {
			count = Integer.parseInt(repetitions.trim());
		}
		catch (NumberFormatException ex) {
			count = 0;
		}
		if (count < 1) {
			throw new IllegalArgumentException(REPETITIONS + " must be a whole number from 1 to "
					+ Integer.MAX_VALUE + ", not '" + repetitions + "'");
		}
		try {
			return new Settings(url, Path.of(file), count);
		}
		catch (InvalidPathException ex) {
			throw new IllegalArgumentException(FILE + " is not a file path: '" + file + "'", ex);
		}
	}

	private static String value(Map<String, String> environment, String name, String fallback) {
		String value = environment.get(name);
		return value == null || value.isBlank() ? fallback : value;
	}
}
