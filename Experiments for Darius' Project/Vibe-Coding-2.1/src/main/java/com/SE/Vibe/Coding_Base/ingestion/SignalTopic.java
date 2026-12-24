package com.SE.Vibe.Coding_Base.ingestion;

import java.util.Arrays;
import java.util.Optional;

/**
 * A topic that names a signal of a machine (SRS ING-4).
 *
 * @param machineTopic segments 1 to 4, which identify the machine
 * @param signal       the last segment
 */
record SignalTopic(String machineTopic, String signal) {

	static Optional<SignalTopic> parse(String topic) {
		String[] segments = topic.split("/", -1);
		if (segments.length < 5 || segments[2].equals("events")
				|| !(segments[4].equals("events") || segments[4].equals("measurements"))) {
			return Optional.empty();
		}
		return Optional.of(new SignalTopic(String.join("/", Arrays.copyOf(segments, 4)), segments[segments.length - 1]));
	}
}
