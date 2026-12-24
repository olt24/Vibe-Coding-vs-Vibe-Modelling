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
 * The recording M-1: CSV without a header, one message per line with six fields (topic, payload, QoS,
 * retain flag, receive time in epoch seconds, seconds since the previous message). A quoted field
 * writes a quote as two quotes. No field spans lines.
 */
final class M1Recording {

	private static final Path FILE = Path.of("material", "simple_process.csv");

	private M1Recording() {
	}

	/** The fields of every line, in file order. */
	static List<List<String>> lines() {
		try {
			return Files.readAllLines(FILE, StandardCharsets.UTF_8).stream().map(M1Recording::fields).toList();
		}
		catch (IOException ex) {
			throw new UncheckedIOException(ex);
		}
	}

	/** Passes every message to the processor in file order, with its recorded receive time. */
	static void feed(MessageProcessor processor) {
		for (List<String> line : lines()) {
			processor.process(line.get(0), line.get(1).getBytes(StandardCharsets.UTF_8), receiveTime(line.get(4)));
		}
	}

	static List<String> fields(String line) {
		List<String> fields = new ArrayList<>();
		StringBuilder field = new StringBuilder();
		boolean quoted = false;
		for (int i = 0; i < line.length(); i++) {
			char c = line.charAt(i);
			if (quoted) {
				if (c != '"') {
					field.append(c);
				}
				else if (i + 1 < line.length() && line.charAt(i + 1) == '"') {
					field.append('"');
					i++;
				}
				else {
					quoted = false;
				}
			}
			else if (c == '"') {
				quoted = true;
			}
			else if (c == ',') {
				fields.add(field.toString());
				field.setLength(0);
			}
			else {
				field.append(c);
			}
		}
		fields.add(field.toString());
		return fields;
	}

	private static Instant receiveTime(String epochSeconds) {
		BigDecimal seconds = new BigDecimal(epochSeconds);
		return Instant.ofEpochSecond(seconds.longValue(),
				seconds.remainder(BigDecimal.ONE).movePointRight(9).longValue());
	}
}
