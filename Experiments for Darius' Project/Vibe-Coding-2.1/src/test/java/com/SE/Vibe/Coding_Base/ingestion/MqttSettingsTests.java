package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.util.Map;
import java.util.Properties;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.properties.bind.Binder;
import org.springframework.boot.context.properties.source.MapConfigurationPropertySource;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.ApplicationContext;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.support.PropertiesLoaderUtils;

@SpringBootTest
class MqttSettingsTests {

	private static final MqttSettings DEFAULTS = new MqttSettings(true, "tcp://127.0.0.1:1883",
			"digitaltwin-monitoring", "PLC/#", 5000, 5);

	@Autowired
	private ApplicationContext context;

	private static MqttSettings bind(Map<?, ?> properties) {
		return new Binder(new MapConfigurationPropertySource(properties)).bindOrCreate("dtps.mqtt", MqttSettings.class);
	}

	@Test
	void hasTheDefaultsOfTheSpecificationInCodeAndInTheDeliveredFile() throws IOException {
		Properties delivered = PropertiesLoaderUtils
				.loadProperties(new FileSystemResource("src/main/resources/application.properties"));

		assertEquals(DEFAULTS, bind(Map.of()));
		assertEquals(DEFAULTS, bind(delivered));
	}

	@Test
	void takesConfiguredValues() {
		MqttSettings settings = bind(Map.of("dtps.mqtt.broker-url", "tcp://line:1884", "dtps.mqtt.client-id", "other",
				"dtps.mqtt.topic-filter", "X/#", "dtps.mqtt.reconnect-interval-ms", "10",
				"dtps.mqtt.max-reconnect-attempts", "2", "dtps.mqtt.enabled", "false"));

		assertEquals(new MqttSettings(false, "tcp://line:1884", "other", "X/#", 10, 2), settings);
	}

	@Test
	void makesNoConnectionInTests() {
		assertFalse(context.getBean(MqttSettings.class).enabled());
		assertTrue(context.getBeansOfType(MqttIngestion.class).isEmpty());
		assertTrue(context.getBean(IngestService.class).isRunning());
	}
}
