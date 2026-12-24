package com.SE.Vibe.Coding_Base.persistence;

import java.nio.file.Path;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;

/** Databases for tests and a way to look into them. */
final class TestDatabases {

	private TestDatabases() {
	}

	static String memoryUrl() {
		return "jdbc:h2:mem:" + UUID.randomUUID() + ";DB_CLOSE_DELAY=-1";
	}

	/** A file database as the application uses it. */
	static String fileUrl(Path directory) {
		return "jdbc:h2:file:" + directory.toAbsolutePath().toString().replace('\\', '/') + "/ftdt"
				+ ";DB_CLOSE_ON_EXIT=FALSE";
	}

	static Database open(String url) {
		DatabaseProperties properties = new DatabaseProperties();
		properties.setUrl(url);
		properties.setUsername("sa");
		return new Database(properties);
	}

	/** @return each row of a query with its columns joined by {@code |} */
	static List<String> rows(Database database, String sql, String... parameters) throws SQLException {
		try (Connection connection = database.connect();
				PreparedStatement query = connection.prepareStatement(sql)) {
			for (int i = 0; i < parameters.length; i++) {
				query.setString(i + 1, parameters[i]);
			}
			try (ResultSet result = query.executeQuery()) {
				List<String> rows = new ArrayList<>();
				while (result.next()) {
					StringBuilder row = new StringBuilder();
					for (int column = 1; column <= result.getMetaData().getColumnCount(); column++) {
						row.append(column > 1 ? "|" : "").append(result.getString(column));
					}
					rows.add(row.toString());
				}
				return rows;
			}
		}
	}

	static void update(Database database, String sql, String... parameters) throws SQLException {
		try (Connection connection = database.connect();
				PreparedStatement statement = connection.prepareStatement(sql)) {
			for (int i = 0; i < parameters.length; i++) {
				statement.setString(i + 1, parameters[i]);
			}
			statement.executeUpdate();
		}
	}
}
