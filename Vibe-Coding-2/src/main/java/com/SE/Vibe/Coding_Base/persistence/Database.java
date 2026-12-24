package com.SE.Vibe.Coding_Base.persistence;

import java.io.IOException;
import java.io.InputStreamReader;
import java.io.Reader;
import java.io.UncheckedIOException;
import java.nio.charset.StandardCharsets;
import java.sql.Connection;
import java.sql.SQLException;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import org.h2.jdbcx.JdbcConnectionPool;
import org.h2.tools.RunScript;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

/**
 * The database and the only way to it. Its schema is created or updated while
 * this object is created, so nothing can use the database before that.
 */
@Component
@EnableConfigurationProperties(DatabaseProperties.class)
public class Database implements AutoCloseable {

	private static final String SCHEMA = "schema.sql";

	private final JdbcConnectionPool pool;

	public Database(DatabaseProperties properties) {
		pool = JdbcConnectionPool.create(properties.getUrl(), properties.getUsername(), properties.getPassword());
		try {
			applySchema();
		} catch (SQLException failure) {
			pool.dispose();
			throw new IllegalStateException("The database could not be opened or its schema applied", failure);
		}
	}

	/** @return a connection from the pool; closing it gives it back */
	Connection connect() throws SQLException {
		return pool.getConnection();
	}

	/** Safe to repeat: the script creates only what is missing and removes nothing. */
	void applySchema() throws SQLException {
		try (Connection connection = connect();
				Reader script = new InputStreamReader(new ClassPathResource(SCHEMA).getInputStream(),
						StandardCharsets.UTF_8)) {
			RunScript.execute(connection, script);
		} catch (IOException failure) {
			throw new UncheckedIOException(failure);
		}
	}

	/** Closing the last connection closes the database. */
	@Override
	public void close() {
		pool.dispose();
	}
}
