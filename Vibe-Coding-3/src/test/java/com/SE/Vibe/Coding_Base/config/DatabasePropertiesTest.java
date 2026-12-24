package com.SE.Vibe.Coding_Base.config;

import static org.junit.jupiter.api.Assertions.assertEquals;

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

class DatabasePropertiesTest {

	@Test
	void shippedDefaults() throws IOException {
		// The main file only: the test classpath adds config/application.properties on top.
		var shipped = PropertiesLoaderUtils.loadProperties(new ClassPathResource("application.properties"));
		DatabaseProperties properties = new Binder(new MapConfigurationPropertySource(shipped))
				.bind("ftdt.db", DatabaseProperties.class).get();

		assertEquals("jdbc:h2:file:./data/ftdt;DB_CLOSE_ON_EXIT=FALSE", properties.getUrl());
		assertEquals("sa", properties.getUsername());
		assertEquals("", properties.getPassword());
	}

	@Test
	void environmentVariablesOverrideTheFiles() {
		StandardEnvironment environment = new StandardEnvironment();
		environment.getPropertySources().replace(StandardEnvironment.SYSTEM_ENVIRONMENT_PROPERTY_SOURCE_NAME,
				new SystemEnvironmentPropertySource(StandardEnvironment.SYSTEM_ENVIRONMENT_PROPERTY_SOURCE_NAME,
						Map.of("FTDT_DB_URL", "jdbc:h2:file:/data/ftdt", "FTDT_DB_USERNAME", "twin",
								"FTDT_DB_PASSWORD", "from-environment")));

		try (ConfigurableApplicationContext context = new SpringApplicationBuilder(DatabaseConfig.class)
				.web(WebApplicationType.NONE)
				.environment(environment)
				.run()) {
			DatabaseProperties properties = context.getBean(DatabaseProperties.class);

			assertEquals("jdbc:h2:file:/data/ftdt", properties.getUrl());
			assertEquals("twin", properties.getUsername());
			assertEquals("from-environment", properties.getPassword());
		}
	}
}
