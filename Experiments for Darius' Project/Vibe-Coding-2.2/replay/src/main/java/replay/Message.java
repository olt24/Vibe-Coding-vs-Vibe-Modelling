package replay;

import java.math.BigDecimal;

/** One recorded MQTT message (one record of M-1). */
public record Message(String topic, String payload, int qos, boolean retained,
		BigDecimal receiveTime, BigDecimal secondsSincePrevious) {

	/** Builds a message from the six fields of a record. */
	public static Message fromFields(String[] f) {
		if (f.length != 6) {
			throw new IllegalArgumentException("Expected 6 fields but got " + f.length);
		}
		return new Message(f[0], f[1], Integer.parseInt(f[2].trim()), parseBool(f[3]),
				new BigDecimal(f[4].trim()), new BigDecimal(f[5].trim()));
	}

	private static boolean parseBool(String s) {
		return switch (s.trim()) {
			case "True" -> true;
			case "False" -> false;
			default -> throw new IllegalArgumentException("Not True/False: " + s);
		};
	}
}
