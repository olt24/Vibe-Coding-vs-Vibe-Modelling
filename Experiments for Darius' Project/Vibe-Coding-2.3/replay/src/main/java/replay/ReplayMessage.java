package replay;

import java.nio.charset.StandardCharsets;

/** One recorded MQTT message (one record of the replay file). */
public record ReplayMessage(String topic, String payload, int qos, boolean retain,
		double receiveTime, double gapSeconds) {

	public byte[] payloadBytes() {
		return payload.getBytes(StandardCharsets.UTF_8);
	}

	/** Builds a message from the six fields of a record. */
	public static ReplayMessage fromFields(String[] f) {
		if (f.length != 6) {
			throw new IllegalArgumentException("Expected 6 fields but found " + f.length);
		}
		int qos = Integer.parseInt(f[2].trim());
		if (qos < 0 || qos > 2) {
			throw new IllegalArgumentException("Invalid QoS: " + f[2]);
		}
		String retain = f[3].trim();
		boolean retained;
		if (retain.equalsIgnoreCase("True")) {
			retained = true;
		} else if (retain.equalsIgnoreCase("False")) {
			retained = false;
		} else {
			throw new IllegalArgumentException("Invalid retain flag: " + f[3]);
		}
		return new ReplayMessage(f[0], f[1], qos, retained,
				Double.parseDouble(f[4].trim()), Double.parseDouble(f[5].trim()));
	}
}
