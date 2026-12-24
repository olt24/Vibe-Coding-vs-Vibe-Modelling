package com.SE.Vibe.Coding_Base.ingestion;

import java.security.SecureRandom;
import java.util.HexFormat;

import com.SE.Vibe.Coding_Base.config.MqttProperties;

import org.eclipse.paho.client.mqttv3.MqttConnectOptions;

/** How FT-DT introduces itself to the broker. It sets no last-will message (CON-3). */
final class MqttOptions {

	static final String CLIENT_ID_PREFIX = "ftdt-";

	/** The longest pause between two automatic reconnect attempts; the library's default is 128 s. */
	private static final int MAX_RECONNECT_DELAY_MILLIS = 4_000;
	private static final int CONNECTION_TIMEOUT_SECONDS = 10;

	private static final SecureRandom RANDOM = new SecureRandom();

	private MqttOptions() {
	}

	/** Random, and 17 characters long: every MQTT 3.1.1 broker accepts up to 23. */
	static String newClientId() {
		byte[] bytes = new byte[6];
		RANDOM.nextBytes(bytes);
		return CLIENT_ID_PREFIX + HexFormat.of().formatHex(bytes);
	}

	static MqttConnectOptions connectOptions(MqttProperties properties) {
		MqttConnectOptions options = new MqttConnectOptions();
		options.setMqttVersion(MqttConnectOptions.MQTT_VERSION_3_1_1);
		options.setCleanSession(true);
		options.setAutomaticReconnect(true);
		options.setMaxReconnectDelay(MAX_RECONNECT_DELAY_MILLIS);
		options.setConnectionTimeout(CONNECTION_TIMEOUT_SECONDS);
		// MQTT 3.1.1 allows a password only together with a user name.
		if (!isEmpty(properties.getUsername())) {
			options.setUserName(properties.getUsername());
			if (!isEmpty(properties.getPassword())) {
				options.setPassword(properties.getPassword().toCharArray());
			}
		}
		return options;
	}

	static boolean isEmpty(String value) {
		return value == null || value.isEmpty();
	}
}
