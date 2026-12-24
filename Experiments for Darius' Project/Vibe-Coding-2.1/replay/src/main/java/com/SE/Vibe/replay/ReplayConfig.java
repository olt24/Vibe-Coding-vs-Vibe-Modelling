package com.SE.Vibe.replay;

import java.nio.file.Path;
import java.util.Map;

/**
 * Settings of the replay, taken from environment variables.
 *
 * @param brokerUrl {@code BROKER_URL}
 * @param file      {@code REPLAY_FILE}
 * @param passes    {@code REPLAY_PASSES}; 0 repeats endlessly
 */
record ReplayConfig(String brokerUrl, Path file, int passes) {

	static final String DEFAULT_BROKER_URL = "tcp://broker:1883";
	static final String DEFAULT_FILE = "/data/simple_process.csv";

	static ReplayConfig from(Map<String, String> environment) {
		return new ReplayConfig(
				value(environment, "BROKER_URL", DEFAULT_BROKER_URL),
				Path.of(value(environment, "REPLAY_FILE", DEFAULT_FILE)),
				passes(value(environment, "REPLAY_PASSES", "0")));
	}

	private static String value(Map<String, String> environment, String name, String fallback) {
		String value = environment.get(name);
		return value == null || value.isBlank() ? fallback : value.trim();
	}

	private static int passes(String text) {
		try {
			int passes = Integer.parseInt(text);
			if (passes >= 0) {
				return passes;
			}
		} catch (NumberFormatException notANumber) {
			// Reported below.
		}
		throw new IllegalArgumentException("REPLAY_PASSES must be 0 or a positive integer, not " + text);
	}
}
