package com.SE.Vibe.Coding_Base.persistence;

import java.io.IOException;
import java.io.InputStreamReader;
import java.io.Reader;
import java.nio.charset.StandardCharsets;
import java.sql.Connection;
import java.sql.SQLException;

import javax.annotation.PreDestroy;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.config.SafeAddress;

import org.h2.jdbcx.JdbcConnectionPool;
import org.h2.tools.RunScript;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

/**
 * The relational database. Creating it creates or updates the schema, so whoever has a
 * {@code Database} can rely on the schema (DAT-3).
 */
@Component
public class Database implements AutoCloseable {

	static final String SCHEMA = "schema.sql";

	private final JdbcConnectionPool pool;

	public Database(DatabaseProperties properties) {
		pool = JdbcConnectionPool.create(properties.getUrl(), properties.getUsername(), properties.getPassword());
		try (Connection connection = pool.getConnection()) {
			updateSchema(connection);
		}
		catch (SQLException | IOException | RuntimeException ex) {
			pool.dispose();
			// Neither the password nor credentials written into the URL are part of a message. The
			// database's own words may quote the URL, so with credentials in it only their kind is told.
			String url = properties.getUrl();
			boolean hide = SafeAddress.hasSecrets(url);
			throw new IllegalStateException(
					"Cannot open the database (ftdt.db.url, FTDT_DB_URL: '" + SafeAddress.of(url) + "'): "
							+ (hide ? ex.getClass().getSimpleName() : ex.getMessage()),
					hide ? null : ex);
		}
	}

	static void updateSchema(Connection connection) throws SQLException, IOException {
		try (Reader script = new InputStreamReader(new ClassPathResource(SCHEMA).getInputStream(),
				StandardCharsets.UTF_8)) {
			RunScript.execute(connection, script);
		}
	}

	/** A pooled connection; closing it returns it to the pool. */
	public Connection getConnection() throws SQLException {
		return pool.getConnection();
	}

	/** Closing the last connection closes the database; nothing else does with DB_CLOSE_ON_EXIT=FALSE. */
	@Override
	@PreDestroy
	public void close() {
		pool.dispose();
	}
}
