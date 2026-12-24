package com.SE.Vibe.Coding_Base.ingestion;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

/**
 * Test helper for recording M-1: CSV without a header and with six fields per
 * line: topic, payload, QoS, retain flag, receive time and gap. A field in quotes
 * may contain commas, and a quote inside it is doubled.
 */
final class M1Recording {

	private static final Path FILE = Path.of("material", "simple_process.csv");
	private static final int FIELDS = 6;

	record Message(String topic, byte[] payload, Instant receivedAt) {
	}

	private M1Recording() {
	}

	static List<Message> read() {
		try {
			List<Message> messages = new ArrayList<>();
			for (String line : Files.readAllLines(FILE, StandardCharsets.UTF_8)) {
				List<String> fields = split(line);
				if (fields.size() != FIELDS) {
					throw new IllegalStateException(
							"Line " + (messages.size() + 1) + " has " + fields.size() + " fields");
				}
				messages.add(new Message(fields.get(0), fields.get(1).getBytes(StandardCharsets.UTF_8),
						instant(fields.get(4))));
			}
			return messages;
		} catch (IOException failure) {
			throw new UncheckedIOException(failure);
		}
	}

	/** Feeds one complete pass to the processor in file order. */
	static void feed(MessageProcessor processor) {
		read().forEach(message -> processor.process(message.topic(), message.payload(), message.receivedAt()));
	}

	static List<String> split(String line) {
		List<String> fields = new ArrayList<>();
		StringBuilder field = new StringBuilder();
		boolean quoted = false;
		for (int i = 0; i < line.length(); i++) {
			char c = line.charAt(i);
			if (quoted && c == '"' && i + 1 < line.length() && line.charAt(i + 1) == '"') {
				field.append('"');
				i++;
			} else if (c == '"') {
				quoted = !quoted;
			} else if (c == ',' && !quoted) {
				fields.add(field.toString());
				field.setLength(0);
			} else {
				field.append(c);
			}
		}
		if (quoted) {
			throw new IllegalStateException("Unterminated quoted field");
		}
		fields.add(field.toString());
		return fields;
	}

	/** @param seconds seconds since the epoch with a fraction */
	private static Instant instant(String seconds) {
		BigDecimal value = new BigDecimal(seconds);
		long whole = value.longValue();
		return Instant.ofEpochSecond(whole, value.subtract(BigDecimal.valueOf(whole)).movePointRight(9).longValue());
	}
}
