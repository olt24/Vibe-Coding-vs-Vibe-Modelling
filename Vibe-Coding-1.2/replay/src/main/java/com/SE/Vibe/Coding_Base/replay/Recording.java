package com.SE.Vibe.Coding_Base.replay;

import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * Recording M-1 in memory. Each line of the file has six comma-separated fields and there is no header:
 * topic, payload (quoted, with quotes doubled), QoS, retain flag, receive time in Unix seconds, and
 * seconds since the previous message.
 *
 * @param passGapNanos pause before the file is repeated: the sixth field of the first line
 */
public record Recording(List<Message> messages, long passGapNanos) {

	/**
	 * @param payload the recorded payload without the CSV quoting; must not be modified
	 * @param offsetNanos receive time since the first message of the file
	 */
	public record Message(String topic, byte[] payload, long offsetNanos) {
	}

	// The possessive quantifiers keep the regex engine from recursing over long payloads.
	private static final Pattern LINE = Pattern.compile("([^,\"]++),\"((?:[^\"]++|\"\")*+)\",[0-2],(?:True|False),"
			+ "([0-9]++(?:\\.[0-9]++)?+),([0-9]++(?:\\.[0-9]++)?+(?:[eE][+-]?+[0-9]++)?+)");

	/** Reads the whole file, so that a bad line is found before anything is published. */
	public static Recording read(Path file) throws IOException {
		List<String> lines = Files.readAllLines(file, StandardCharsets.UTF_8);
		if (lines.isEmpty()) {
			throw new IllegalArgumentException(file + " is empty");
		}
		List<Message> messages = new ArrayList<>(lines.size());
		// Decimal arithmetic: a double cannot hold today's Unix time to the microsecond reliably.
		BigDecimal firstReceived = null;
		long passGapNanos = 0;
		for (int i = 0; i < lines.size(); i++) {
			Matcher line = LINE.matcher(lines.get(i));
			if (!line.matches()) {
				throw new IllegalArgumentException(
						"Line " + (i + 1) + " of " + file + " does not have the six fields of the recording");
			}
			BigDecimal received = new BigDecimal(line.group(3));
			if (firstReceived == null) {
				firstReceived = received;
				passGapNanos = nanos(new BigDecimal(line.group(4)));
			}
			byte[] payload = line.group(2).replace("\"\"", "\"").getBytes(StandardCharsets.UTF_8);
			messages.add(new Message(line.group(1), payload, nanos(received.subtract(firstReceived))));
		}
		return new Recording(List.copyOf(messages), passGapNanos);
	}

	/** Time from the due time of a pass's first message to that of the next pass. */
	public long passPeriodNanos() {
		return messages.get(messages.size() - 1).offsetNanos() + passGapNanos;
	}

	private static long nanos(BigDecimal seconds) {
		return seconds.movePointRight(9).setScale(0, RoundingMode.HALF_UP).longValueExact();
	}
}
