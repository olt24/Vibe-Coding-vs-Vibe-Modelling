package com.SE.Vibe.Coding_Base.config;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

import java.io.IOException;
import java.util.Map;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.springframework.boot.context.properties.bind.Binder;
import org.springframework.boot.context.properties.source.ConfigurationPropertySources;
import org.springframework.core.env.StandardEnvironment;
import org.springframework.core.env.SystemEnvironmentPropertySource;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.support.ResourcePropertySource;

class MqttPropertiesTest {

	@Test
	void theShippedDefaultsConnectToALocalBrokerWithoutCredentials() throws IOException {
		MqttProperties properties = bindShippedProperties(Map.of());

		assertEquals(new MqttProperties(true, "tcp://localhost:1883", "", ""), properties);
	}

	@Test
	void environmentVariablesOverrideEveryKey() throws IOException {
		MqttProperties properties = bindShippedProperties(Map.of(
				"FTDT_MQTT_ENABLED", "false",
				"FTDT_MQTT_URL", "ssl://line.example:8883",
				"FTDT_MQTT_USERNAME", "reader",
				"FTDT_MQTT_PASSWORD", "s3cret"));

		assertEquals(new MqttProperties(false, "ssl://line.example:8883", "reader", "s3cret"), properties);
	}

	@Test
	void toStringShowsNeitherCredentialsNorThoseInTheAddress() {
		String text = new MqttProperties(true, "tcp://user:urlsecret@host:1883", "reader", "s3cret").toString();

		assertFalse(text.contains("s3cret"), text);
		assertFalse(text.contains("urlsecret"), text);
		assertFalse(text.contains("reader"), text);
	}

	@ParameterizedTest
	@CsvSource({
			"tcp://localhost:1883, tcp://localhost:1883",
			"tcp://user:secret@host:1883, tcp://***@host:1883",
			"tcp://user:p@ss@host:1883, tcp://***@host:1883",
			"user:secret@host, ***@host",
			"ws://host/mqtt?token=secret, ws://host/mqtt?***",
			"wss://u:p?w@host/mqtt?token=secret, wss://***@host/mqtt?***"
	})
	void theUrlIsLoggedWithoutCredentials(String url, String logged) {
		assertEquals(logged, new MqttProperties(true, url, "", "").urlForLog());
	}

	/** Binds the main application.properties file below the given environment variables. */
	private static MqttProperties bindShippedProperties(Map<String, Object> environmentVariables) throws IOException {
		StandardEnvironment environment = new StandardEnvironment();
		environment.getPropertySources().replace(StandardEnvironment.SYSTEM_ENVIRONMENT_PROPERTY_SOURCE_NAME,
				new SystemEnvironmentPropertySource(StandardEnvironment.SYSTEM_ENVIRONMENT_PROPERTY_SOURCE_NAME,
						environmentVariables));
		environment.getPropertySources().addLast(
				new ResourcePropertySource(new FileSystemResource("src/main/resources/application.properties")));
		ConfigurationPropertySources.attach(environment);
		return Binder.get(environment).bind("ftdt.mqtt", MqttProperties.class).get();
	}
}
