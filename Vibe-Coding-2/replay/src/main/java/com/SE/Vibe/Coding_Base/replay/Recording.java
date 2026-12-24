package com.SE.Vibe.Coding_Base.replay;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * A recording in the format of M-1: CSV without a header and with six fields per
 * line: topic, payload, QoS, retain flag, receive time in seconds and the gap to
 * the previous line. A field in quotes may contain commas, and a quote inside it
 * is doubled.
 *
 * @param messages      the lines in file order
 * @param firstGapNanos the gap field of the first line; a repeated pass starts
 *                      this long after the last message of the previous one
 */
record Recording(List<Recording.Message> messages, long firstGapNanos) {

	/**
	 * @param payload     the bytes as recorded, without the CSV quoting
	 * @param offsetNanos receive time minus the receive time of the first line
	 */
	record Message(String topic, byte[] payload, long offsetNanos) {
	}

	private static final int FIELDS = 6;
	private static final int TOPIC = 0;
	private static final int PAYLOAD = 1;
	private static final int RECEIVE_TIME = 4;
	private static final int GAP = 5;

	static Recording read(Path file) throws IOException {
		// ISO-8859-1 maps every byte to one char and back, so no payload byte can change.
		return parse(new String(Files.readAllBytes(file), StandardCharsets.ISO_8859_1));
	}

	private static Recording parse(String text) {
		String[] lines = text.split("\n", -1);
		// The file ends with a line break, which leaves one empty element.
		int count = lines[lines.length - 1].isEmpty() ? lines.length - 1 : lines.length;
		if (count == 0) {
			throw new IllegalArgumentException("The recording is empty");
		}
		List<Message> messages = new ArrayList<>(count);
		BigDecimal firstTime = null;
		long firstGapNanos = 0;
		for (int i = 0; i < count; i++) {
			// A checkout may have turned the line ends into CR LF.
			String line = lines[i].endsWith("\r") ? lines[i].substring(0, lines[i].length() - 1) : lines[i];
			try {
				List<String> fields = split(line);
				if (fields.size() != FIELDS) {
					throw new IllegalArgumentException("it has " + fields.size() + " fields, not " + FIELDS);
				}
				// A double cannot hold these times to the microsecond.
				BigDecimal time = new BigDecimal(fields.get(RECEIVE_TIME));
				if (firstTime == null) {
					firstTime = time;
					firstGapNanos = nanos(new BigDecimal(fields.get(GAP)));
				}
				String topic = new String(fields.get(TOPIC).getBytes(StandardCharsets.ISO_8859_1),
						StandardCharsets.UTF_8);
				messages.add(new Message(topic, fields.get(PAYLOAD).getBytes(StandardCharsets.ISO_8859_1),
						nanos(time.subtract(firstTime))));
			} catch (IllegalArgumentException | ArithmeticException bad) {
				// NumberFormatException is an IllegalArgumentException.
				throw new IllegalArgumentException("Line " + (i + 1) + " of the recording is unusable: "
						+ bad.getMessage());
			}
		}
		return new Recording(List.copyOf(messages), firstGapNanos);
	}

	private static long nanos(BigDecimal seconds) {
		if (seconds.signum() < 0) {
			throw new IllegalArgumentException("a time runs backwards");
		}
		return seconds.movePointRight(9).longValue();
	}

	private static List<String> split(String line) {
		List<String> fields = new ArrayList<>(FIELDS);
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
			throw new IllegalArgumentException("a quoted field does not end");
		}
		fields.add(field.toString());
		return fields;
	}
}
