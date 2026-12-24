package com.SE.Vibe.Coding_Base.config;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.util.Map;

import org.junit.jupiter.api.Test;
import org.springframework.boot.WebApplicationType;
import org.springframework.boot.builder.SpringApplicationBuilder;
import org.springframework.boot.context.properties.bind.Binder;
import org.springframework.boot.context.properties.source.MapConfigurationPropertySource;
import org.springframework.context.ConfigurableApplicationContext;
import org.springframework.core.env.StandardEnvironment;
import org.springframework.core.env.SystemEnvironmentPropertySource;
import org.springframework.core.io.ClassPathResource;
import org.springframework.core.io.support.PropertiesLoaderUtils;

class MqttPropertiesTest {

	@Test
	void shippedDefaults() throws IOException {
		// The main file only: the test classpath adds config/application.properties on top.
		var shipped = PropertiesLoaderUtils.loadProperties(new ClassPathResource("application.properties"));
		MqttProperties properties = new Binder(new MapConfigurationPropertySource(shipped))
				.bind("ftdt.mqtt", MqttProperties.class).get();

		assertTrue(properties.isEnabled());
		assertEquals("tcp://localhost:1883", properties.getUrl());
		assertEquals("", properties.getUsername());
		assertEquals("", properties.getPassword());
	}

	@Test
	void environmentVariablesOverrideTheFiles() {
		StandardEnvironment environment = new StandardEnvironment();
		environment.getPropertySources().replace(StandardEnvironment.SYSTEM_ENVIRONMENT_PROPERTY_SOURCE_NAME,
				new SystemEnvironmentPropertySource(StandardEnvironment.SYSTEM_ENVIRONMENT_PROPERTY_SOURCE_NAME,
						Map.of("FTDT_MQTT_ENABLED", "true", "FTDT_MQTT_URL", "ssl://broker.example:8883",
								"FTDT_MQTT_USERNAME", "reader", "FTDT_MQTT_PASSWORD", "from-environment")));

		try (ConfigurableApplicationContext context = new SpringApplicationBuilder(MqttConfig.class)
				.web(WebApplicationType.NONE)
				.environment(environment)
				.run()) {
			MqttProperties properties = context.getBean(MqttProperties.class);

			assertTrue(properties.isEnabled());
			assertEquals("ssl://broker.example:8883", properties.getUrl());
			assertEquals("reader", properties.getUsername());
			assertEquals("from-environment", properties.getPassword());
		}
	}
}
