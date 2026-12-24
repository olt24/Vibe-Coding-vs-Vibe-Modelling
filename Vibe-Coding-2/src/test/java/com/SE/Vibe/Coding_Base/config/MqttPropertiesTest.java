package com.SE.Vibe.Coding_Base.config;

import static org.assertj.core.api.Assertions.assertThat;

import java.io.IOException;
import java.io.UncheckedIOException;
import java.nio.file.Path;
import java.util.Map;
import java.util.function.Consumer;

import org.junit.jupiter.api.Test;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.boot.test.context.runner.ApplicationContextRunner;
import org.springframework.context.annotation.AnnotationConfigApplicationContext;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.env.MapPropertySource;
import org.springframework.core.env.MutablePropertySources;
import org.springframework.core.env.StandardEnvironment;
import org.springframework.core.env.SystemEnvironmentPropertySource;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.support.PropertiesLoaderUtils;

/** Reads the application's own defaults, not the ones the tests override them with. */
class MqttPropertiesTest {

	@Configuration
	@EnableConfigurationProperties(MqttProperties.class)
	static class Binding {
	}

	@Test
	void hasTheDefaultsOfThePlan() {
		run(Map.of(), properties -> {
			assertThat(properties.isEnabled()).isTrue();
			assertThat(properties.getUrl()).isEqualTo("tcp://localhost:1883");
			assertThat(properties.getUsername()).isEmpty();
			assertThat(properties.getPassword()).isEmpty();
		});
	}

	@Test
	void everyKeyCanBeSetByItsEnvironmentVariable() {
		Map<String, Object> environment = Map.of("FTDT_MQTT_URL", "tcp://broker.example:1884",
				"FTDT_MQTT_USERNAME", "line", "FTDT_MQTT_PASSWORD", "secret", "FTDT_MQTT_ENABLED", "false");

		run(environment, properties -> {
			assertThat(properties.isEnabled()).isFalse();
			assertThat(properties.getUrl()).isEqualTo("tcp://broker.example:1884");
			assertThat(properties.getUsername()).isEqualTo("line");
			assertThat(properties.getPassword()).isEqualTo("secret");
		});
	}

	private static void run(Map<String, Object> environmentVariables, Consumer<MqttProperties> assertions) {
		new ApplicationContextRunner(() -> {
			AnnotationConfigApplicationContext context = new AnnotationConfigApplicationContext();
			context.setEnvironment(environment(environmentVariables));
			return context;
		}).withUserConfiguration(Binding.class)
				.run(context -> assertions.accept(context.getBean(MqttProperties.class)));
	}

	/** An environment with only the given environment variables and the main application.properties. */
	private static StandardEnvironment environment(Map<String, Object> environmentVariables) {
		return new StandardEnvironment() {
			@Override
			protected void customizePropertySources(MutablePropertySources sources) {
				sources.addLast(new SystemEnvironmentPropertySource(SYSTEM_ENVIRONMENT_PROPERTY_SOURCE_NAME,
						environmentVariables));
				sources.addLast(new MapPropertySource("application", mainDefaults()));
			}
		};
	}

	@SuppressWarnings({ "unchecked", "rawtypes" })
	private static Map<String, Object> mainDefaults() {
		try {
			return (Map) PropertiesLoaderUtils.loadProperties(
					new FileSystemResource(Path.of("src/main/resources/application.properties")));
		} catch (IOException failure) {
			throw new UncheckedIOException(failure);
		}
	}
}
