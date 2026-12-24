package com.SE.Vibe.Coding_Base.replay;

import java.net.URI;
import java.net.URISyntaxException;
import java.nio.file.Path;
import java.util.Map;

/**
 * Settings of the replay, from environment variables.
 *
 * @param brokerUrl {@code REPLAY_BROKER_URL}
 * @param file {@code REPLAY_FILE}, the recording
 * @param repetitions {@code REPLAY_REPETITIONS}, how often the whole file is published
 */
public record ReplaySettings(String brokerUrl, Path file, long repetitions) {

	static final String DEFAULT_BROKER_URL = "tcp://localhost:1883";
	static final String DEFAULT_FILE = "material/simple_process.csv";
	static final long DEFAULT_REPETITIONS = 1_000_000;

	/** An unset or empty variable means its default. */
	public static ReplaySettings fromEnvironment(Map<String, String> environment) {
		String brokerUrl = value(environment, "REPLAY_BROKER_URL", DEFAULT_BROKER_URL);
		requireHost("REPLAY_BROKER_URL", brokerUrl);
		Path file = Path.of(value(environment, "REPLAY_FILE", DEFAULT_FILE));
		return new ReplaySettings(brokerUrl, file, repetitions(environment));
	}

	private static String value(Map<String, String> environment, String name, String fallback) {
		String value = environment.getOrDefault(name, "").trim();
		return value.isEmpty() ? fallback : value;
	}

	private static long repetitions(Map<String, String> environment) {
		String text = value(environment, "REPLAY_REPETITIONS", Long.toString(DEFAULT_REPETITIONS));
		try {
			long repetitions = Long.parseLong(text);
			if (repetitions > 0) {
				return repetitions;
			}
		}
		catch (NumberFormatException e) {
			// Reported below.
		}
		throw new IllegalArgumentException("REPLAY_REPETITIONS must be a positive whole number, not '" + text + "'");
	}

	// Paho 1.2.5 fails on JDK 17+ for an address from which Java reads no host, on every attempt.
	static void requireHost(String setting, String brokerUrl) {
		try {
			if (new URI(brokerUrl).getHost() != null) {
				return;
			}
		}
		catch (URISyntaxException e) {
			// Reported below.
		}
		// The address is not repeated: it may contain credentials.
		throw new IllegalArgumentException(
				setting + " is not a usable broker address; expected, for example, tcp://host:1883");
	}
}
