package com.SE.Vibe.Coding_Base.config;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

import java.io.IOException;
import java.util.Map;

import org.junit.jupiter.api.Test;
import org.springframework.boot.context.properties.bind.Binder;
import org.springframework.boot.context.properties.source.ConfigurationPropertySources;
import org.springframework.core.env.StandardEnvironment;
import org.springframework.core.env.SystemEnvironmentPropertySource;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.support.ResourcePropertySource;

class DatabasePropertiesTest {

	@Test
	void theShippedDefaultIsAFileDatabaseUnderData() throws IOException {
		assertEquals(new DatabaseProperties("jdbc:h2:file:./data/ftdt;DB_CLOSE_ON_EXIT=FALSE", "sa", ""),
				bindShippedProperties(Map.of()));
	}

	@Test
	void environmentVariablesOverrideEveryKey() throws IOException {
		assertEquals(new DatabaseProperties("jdbc:h2:file:/data/ftdt", "ftdt", "s3cret"),
				bindShippedProperties(Map.of("FTDT_DB_URL", "jdbc:h2:file:/data/ftdt", "FTDT_DB_USERNAME", "ftdt",
						"FTDT_DB_PASSWORD", "s3cret")));
	}

	@Test
	void toStringShowsNeitherThePasswordNorSettingsInTheAddress() {
		String text = new DatabaseProperties("jdbc:h2:file:/x;PASSWORD_HASH=hidden1", "sa", "hidden2").toString();

		assertFalse(text.contains("hidden1"), text);
		assertFalse(text.contains("hidden2"), text);
	}

	private static DatabaseProperties bindShippedProperties(Map<String, Object> variables) throws IOException {
		StandardEnvironment environment = new StandardEnvironment();
		environment.getPropertySources().replace(StandardEnvironment.SYSTEM_ENVIRONMENT_PROPERTY_SOURCE_NAME,
				new SystemEnvironmentPropertySource(StandardEnvironment.SYSTEM_ENVIRONMENT_PROPERTY_SOURCE_NAME,
						variables));
		environment.getPropertySources().addLast(
				new ResourcePropertySource(new FileSystemResource("src/main/resources/application.properties")));
		ConfigurationPropertySources.attach(environment);
		return Binder.get(environment).bind("ftdt.db", DatabaseProperties.class).get();
	}
}
