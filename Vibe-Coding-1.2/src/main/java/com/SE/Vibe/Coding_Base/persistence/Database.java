package com.SE.Vibe.Coding_Base.persistence;

import java.io.IOException;
import java.io.InputStreamReader;
import java.io.Reader;
import java.nio.charset.StandardCharsets;
import java.sql.Connection;
import java.sql.SQLException;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;

import org.h2.jdbcx.JdbcConnectionPool;
import org.h2.tools.RunScript;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.DisposableBean;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

/**
 * The database. Creating this object creates or updates the schema, so whoever depends on it finds the
 * schema in place. Spring destroys it after everything that depends on it, which closes the database.
 */
@Component
public class Database implements DisposableBean, AutoCloseable {

	private static final String SCHEMA = "schema.sql";

	private static final Logger log = LoggerFactory.getLogger(Database.class);

	private final JdbcConnectionPool pool;

	public Database(DatabaseProperties properties) {
		pool = JdbcConnectionPool.create(properties.url(), properties.username(), properties.password());
		try {
			updateSchema();
		}
		catch (RuntimeException | SQLException | IOException e) {
			pool.dispose();
			throw new IllegalStateException("Cannot open the database configured by ftdt.db.url", e);
		}
		log.info("The database is open and its schema is up to date");
	}

	/** A pooled connection. Closing it returns it to the pool. */
	public Connection connection() throws SQLException {
		return pool.getConnection();
	}

	/** Runs the schema script. It only adds what is missing, so it is safe on a database with data. */
	void updateSchema() throws SQLException, IOException {
		try (Connection connection = connection();
				Reader script = new InputStreamReader(new ClassPathResource(SCHEMA).getInputStream(),
						StandardCharsets.UTF_8)) {
			RunScript.execute(connection, script);
		}
	}

	@Override
	public void close() {
		// With no connection left, H2 closes the database in order.
		pool.dispose();
	}

	@Override
	public void destroy() {
		close();
	}
}
