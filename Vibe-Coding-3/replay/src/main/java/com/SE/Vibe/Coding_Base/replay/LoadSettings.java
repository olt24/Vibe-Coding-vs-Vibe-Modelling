package com.SE.Vibe.Coding_Base.replay;

import java.nio.file.InvalidPathException;
import java.nio.file.Path;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * The load generator's settings, given as arguments of the form {@code name=value}; a setting that is
 * not given has its default.
 *
 * @param rate messages per second
 * @param seconds how long to publish at that rate
 */
record LoadSettings(String brokerUrl, int rate, int seconds, Path file) {

	static final String BROKER_URL = "brokerUrl";
	static final String RATE = "rate";
	static final String SECONDS = "seconds";
	static final String FILE = "file";

	private static final List<String> NAMES = List.of(BROKER_URL, RATE, SECONDS, FILE);

	/** How many messages a run publishes. */
	long messages() {
		return (long) rate * seconds;
	}

	/** @throws IllegalArgumentException with a message that names the setting */
	static LoadSettings from(String... arguments) {
		Map<String, String> values = new HashMap<>(Map.of(BROKER_URL, "tcp://localhost:1883", RATE, "500",
				SECONDS, "600", FILE, "material/simple_process.csv"));
		for (String argument : arguments) {
			int equals = argument.indexOf('=');
			String name = equals < 0 ? argument : argument.substring(0, equals);
			if (equals < 0 || !NAMES.contains(name)) {
				throw new IllegalArgumentException("Unknown argument '" + argument + "'; expected name=value with "
						+ "one of " + String.join(", ", NAMES));
			}
			values.put(name, argument.substring(equals + 1).trim());
		}
		try {
			return new LoadSettings(values.get(BROKER_URL), positive(values, RATE), positive(values, SECONDS),
					Path.of(values.get(FILE)));
		}
		catch (InvalidPathException ex) {
			throw new IllegalArgumentException(FILE + " is not a file path: '" + values.get(FILE) + "'", ex);
		}
	}

	private static int positive(Map<String, String> values, String name) {
		int number;
		try {
			number = Integer.parseInt(values.get(name));
		}
		catch (NumberFormatException ex) {
			number = 0;
		}
		if (number < 1) {
			throw new IllegalArgumentException(name + " must be a whole number from 1 to " + Integer.MAX_VALUE
					+ ", not '" + values.get(name) + "'");
		}
		return number;
	}
}
