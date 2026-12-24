package com.SE.Vibe.Coding_Base;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.lang.reflect.Field;
import java.sql.Connection;
import javax.sql.DataSource;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

/**
 * H2 must not answer from an earlier result of the same query: it can be stale after another thread's commit,
 * which left finished simulation runs reading as RUNNING. H2 does not list this setting in its metadata, so it
 * is read from the database object (the driver is a runtime dependency, hence reflection).
 */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:settings")
class DatabaseSettingsTest {

	@Autowired
	DataSource dataSource;

	@Test
	void resultReuseIsSwitchedOff() throws Exception {
		try (Connection connection = dataSource.getConnection()) {
			Class<?> h2 = Class.forName("org.h2.jdbc.JdbcConnection");
			Object session = h2.getMethod("getSession").invoke(connection.unwrap(h2));
			Object database = session.getClass().getMethod("getDatabase").invoke(session);
			Field reuse = database.getClass().getDeclaredField("optimizeReuseResults");
			reuse.setAccessible(true);
			assertEquals(false, reuse.get(database));
		}
	}
}
