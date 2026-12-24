package com.SE.Vibe.Coding_Base.ingestion;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Test helper for recording M-1. Each line has six comma-separated fields and there is no header:
 * topic, payload (quoted, with quotes doubled), QoS, retain flag, receive time in Unix seconds, and
 * seconds since the previous message.
 */
final class M1Recording {

	/** Relative to the project directory, in which Gradle runs the tests. */
	private static final Path FILE = Path.of("material", "simple_process.csv");

	// The possessive quantifiers keep the regex engine from recursing over long payloads.
	private static final Pattern LINE = Pattern.compile(
			"([^,\"]*+),\"((?:[^\"]++|\"\")*+)\",[0-2],(?:True|False),([0-9]++\\.[0-9]++),[0-9.eE+-]++");

	record Message(String topic, byte[] payload, Instant receiveTime) {
	}

	private M1Recording() {
	}

	/** All messages in file order. Fails on any line that does not have the expected form. */
	static List<Message> read() throws IOException {
		List<String> lines = Files.readAllLines(FILE, StandardCharsets.UTF_8);
		List<Message> messages = new ArrayList<>(lines.size());
		for (int i = 0; i < lines.size(); i++) {
			Matcher line = LINE.matcher(lines.get(i));
			if (!line.matches()) {
				throw new IllegalStateException("Unexpected form of line " + (i + 1) + " in " + FILE.toAbsolutePath());
			}
			String payload = line.group(2).replace("\"\"", "\"");
			messages.add(new Message(line.group(1), payload.getBytes(StandardCharsets.UTF_8),
					instant(line.group(3))));
		}
		return messages;
	}

	private static Instant instant(String unixSeconds) {
		BigDecimal seconds = new BigDecimal(unixSeconds);
		return Instant.ofEpochSecond(seconds.longValue(),
				seconds.remainder(BigDecimal.ONE).movePointRight(9).longValue());
	}
}
