package com.SE.Vibe.replay;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;

/**
 * A recorded message sequence. Each record has the fields topic, payload, QoS, retain flag
 * ({@code True} or {@code False}), receive time in Unix seconds and seconds since the previous message.
 *
 * @param messages  the messages in recorded order
 * @param passGapNanos wait between two passes: the sixth field of the first record
 */
record Recording(List<RecordedMessage> messages, long passGapNanos) {

	static Recording load(Path file) throws IOException {
		return parse(Files.readString(file, StandardCharsets.UTF_8));
	}

	static Recording parse(String text) {
		List<List<String>> records = CsvReader.read(text);
		if (records.isEmpty()) {
			throw new IllegalArgumentException("The recording holds no messages");
		}
		List<RecordedMessage> messages = new ArrayList<>(records.size());
		BigDecimal firstReceiveTime = null;
		long passGapNanos = 0;
		for (int index = 0; index < records.size(); index++) {
			List<String> fields = records.get(index);
			try {
				require(fields.size() == 6, "expected 6 fields, found " + fields.size());
				require(!fields.get(0).isEmpty(), "the topic is empty");
				int qos = Integer.parseInt(fields.get(2));
				require(qos >= 0 && qos <= 2, "the QoS must be 0, 1 or 2");
				String retain = fields.get(3);
				require(retain.equals("True") || retain.equals("False"), "the retain flag must be True or False");
				BigDecimal receiveTime = new BigDecimal(fields.get(4));
				BigDecimal sincePrevious = new BigDecimal(fields.get(5));
				if (index == 0) {
					require(sincePrevious.signum() >= 0, "the sixth field is negative");
					firstReceiveTime = receiveTime;
					passGapNanos = Schedule.nanos(sincePrevious);
				}
				messages.add(new RecordedMessage(fields.get(0), fields.get(1), qos, retain.equals("True"),
						Schedule.nanos(receiveTime.subtract(firstReceiveTime))));
			} catch (IllegalArgumentException | ArithmeticException problem) {
				throw new IllegalArgumentException("Record " + (index + 1) + ": " + problem.getMessage(), problem);
			}
		}
		return new Recording(List.copyOf(messages), passGapNanos);
	}

	private static void require(boolean condition, String reason) {
		if (!condition) {
			throw new IllegalArgumentException(reason);
		}
	}
}
