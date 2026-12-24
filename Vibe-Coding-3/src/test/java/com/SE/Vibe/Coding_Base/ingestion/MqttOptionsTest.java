package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.HashSet;
import java.util.Set;

import com.SE.Vibe.Coding_Base.config.MqttProperties;

import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.junit.jupiter.api.Test;

class MqttOptionsTest {

	@Test
	void usesMqtt311WithCleanSessionAutomaticReconnectAndNoWill() {
		MqttConnectOptions options = MqttOptions.connectOptions(new MqttProperties());

		assertEquals(MqttConnectOptions.MQTT_VERSION_3_1_1, options.getMqttVersion());
		assertTrue(options.isCleanSession());
		assertTrue(options.isAutomaticReconnect());
		assertEquals(4_000, options.getMaxReconnectDelay());
		assertNull(options.getWillDestination());
		assertNull(options.getWillMessage());
	}

	@Test
	void sendsNoCredentialsByDefault() {
		MqttConnectOptions options = MqttOptions.connectOptions(new MqttProperties());

		assertNull(options.getUserName());
		assertNull(options.getPassword());
	}

	@Test
	void takesCredentialsFromTheSettings() {
		MqttConnectOptions options = MqttOptions.connectOptions(properties("reader", "from-settings"));

		assertEquals("reader", options.getUserName());
		assertArrayEquals("from-settings".toCharArray(), options.getPassword());
	}

	@Test
	void sendsAUserNameWithoutPasswordButNeverAPasswordWithoutUserName() {
		MqttConnectOptions nameOnly = MqttOptions.connectOptions(properties("reader", ""));
		MqttConnectOptions passwordOnly = MqttOptions.connectOptions(properties("", "from-settings"));

		assertEquals("reader", nameOnly.getUserName());
		assertNull(nameOnly.getPassword());
		assertNull(passwordOnly.getUserName());
		assertNull(passwordOnly.getPassword());
	}

	@Test
	void clientIdsAreRandomShortAndPrefixed() {
		Set<String> ids = new HashSet<>();
		for (int i = 0; i < 1_000; i++) {
			String id = MqttOptions.newClientId();
			assertTrue(id.matches("ftdt-[0-9a-f]{12}"), id);
			ids.add(id);
		}

		assertEquals(1_000, ids.size());
	}

	private static MqttProperties properties(String username, String password) {
		MqttProperties properties = new MqttProperties();
		properties.setUsername(username);
		properties.setPassword(password);
		return properties;
	}
}
