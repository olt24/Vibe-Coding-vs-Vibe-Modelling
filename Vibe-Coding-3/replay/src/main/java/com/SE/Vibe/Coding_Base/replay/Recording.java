package com.SE.Vibe.Coding_Base.replay;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * A recording such as M-1: CSV without a header, one message per line with six fields (topic, payload,
 * QoS, retain flag, receive time in epoch seconds, seconds since the previous message). A quoted field
 * writes a quote as two quotes. No field spans lines.
 *
 * <p>QoS and retain flag of the recording are not used: the replay always publishes with QoS 1 and
 * without the retain flag.
 *
 * @param passGapNanos the pause before the recording is repeated: field 6 of the first line
 */
record Recording(List<Message> messages, long passGapNanos) {

	/**
	 * @param payload the recorded bytes without the CSV quoting; not to be modified
	 * @param offsetNanos receive time minus that of the first line
	 */
	record Message(String topic, byte[] payload, long offsetNanos) {
	}

	private static final int FIELDS = 6;

	Recording {
		messages = List.copyOf(messages);
	}

	/** From the first message to the last. */
	long durationNanos() {
		return messages.get(messages.size() - 1).offsetNanos();
	}

	static Recording read(Path file) throws IOException {
		// ISO-8859-1 maps every byte to one character and back, so no byte of a payload changes.
		List<String> lines = Files.readAllLines(file, StandardCharsets.ISO_8859_1);
		if (lines.isEmpty()) {
			throw new IOException("the recording is empty");
		}
		List<Message> messages = new ArrayList<>(lines.size());
		BigDecimal first = null;
		long previousOffset = 0;
		long passGap = 0;
		for (int number = 1; number <= lines.size(); number++) {
			try {
				List<String> fields = fields(lines.get(number - 1));
				if (fields.size() != FIELDS) {
					throw new IllegalArgumentException("expected " + FIELDS + " fields, found " + fields.size());
				}
				BigDecimal received = new BigDecimal(fields.get(4));
				if (first == null) {
					first = received;
					passGap = nanos(new BigDecimal(fields.get(5)));
					if (passGap < 0) {
						throw new IllegalArgumentException("field 6 is negative");
					}
				}
				long offset = nanos(received.subtract(first));
				if (offset < previousOffset) {
					throw new IllegalArgumentException("the receive time goes backwards");
				}
				previousOffset = offset;
				String topic = new String(fields.get(0).getBytes(StandardCharsets.ISO_8859_1), StandardCharsets.UTF_8);
				if (topic.isEmpty()) {
					throw new IllegalArgumentException("the topic is empty");
				}
				messages.add(new Message(topic, fields.get(1).getBytes(StandardCharsets.ISO_8859_1), offset));
			}
			catch (IllegalArgumentException | ArithmeticException ex) {
				throw new IOException("line " + number + " is malformed: " + ex.getMessage(), ex);
			}
		}
		return new Recording(messages, passGap);
	}

	private static long nanos(BigDecimal seconds) {
		return seconds.movePointRight(9).toBigInteger().longValueExact();
	}

	/** Splits a line at the commas outside quotes and removes the quoting. */
	static List<String> fields(String line) {
		List<String> fields = new ArrayList<>(FIELDS);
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
		if (quoted) {
			throw new IllegalArgumentException("a quote is not closed");
		}
		fields.add(field.toString());
		return fields;
	}
}
