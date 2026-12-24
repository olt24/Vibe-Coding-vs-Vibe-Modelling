package com.SE.Vibe.Coding_Base.ingestion;

import java.util.Optional;

/** Splits a topic as ING-4 describes. */
public final class TopicParser {

	/** machinePrefix is segments 1 to 4 joined with "/", signal is the last segment. */
	public record ParsedTopic(String machinePrefix, String signal) {
	}

	private TopicParser() {
	}

	/** Empty if the topic must be ignored. */
	public static Optional<ParsedTopic> parse(String topic) {
		if (topic == null) {
			return Optional.empty();
		}
		String[] parts = topic.split("/", -1);
		if (parts.length < 5) {
			return Optional.empty();
		}
		if (parts[2].equals("events")) {
			return Optional.empty();
		}
		if (!parts[4].equals("events") && !parts[4].equals("measurements")) {
			return Optional.empty();
		}
		String prefix = String.join("/", parts[0], parts[1], parts[2], parts[3]);
		return Optional.of(new ParsedTopic(prefix, parts[parts.length - 1]));
	}
}
