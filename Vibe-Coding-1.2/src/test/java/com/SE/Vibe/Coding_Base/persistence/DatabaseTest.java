package com.SE.Vibe.Coding_Base.persistence;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class DatabaseTest {

	@TempDir
	Path directory;

	@Test
	void createsTheSchemaInANewFileDatabase() throws SQLException {
		try (Database database = open()) {
			assertEquals(List.of("ID", "MACHINE_NAME", "STATE", "TWIN_TIMESTAMP", "ATTRIBUTES"),
					columns(database, "MACHINE_SNAPSHOT"));
		}
		assertTrue(Files.exists(directory.resolve("ftdt.mv.db")));
	}

	@Test
	void runningTheSchemaScriptAgainSucceedsAndKeepsTheData() throws SQLException, IOException {
		try (Database database = open()) {
			insertRow(database);

			database.updateSchema();
			database.updateSchema();

			assertEquals(1, rowCount(database));
		}
		// And once more at the next start.
		try (Database database = open()) {
			assertEquals(1, rowCount(database));
		}
	}

	/** PER-5: the run view's query over a run's packages is answered from an index, also after an upgrade. */
	@Test
	void thePackageTotalsAreReadFromTheirIndexAlsoOnADatabaseThatHadRunsAlready() throws SQLException {
		try (Database database = open()) {
			// As a database of an earlier version is: with the table, without the index.
			execute(database, "DROP INDEX run_package_totals");
			assertFalse(plan(database).contains("RUN_PACKAGE_TOTALS"), plan(database));
		}
		try (Database database = open()) {
			assertTrue(plan(database).contains("RUN_PACKAGE_TOTALS"), plan(database));
		}
	}

	private static void execute(Database database, String sql) throws SQLException {
		try (Connection connection = database.connection();
				PreparedStatement statement = connection.prepareStatement(sql)) {
			statement.execute();
		}
	}

	/** How H2 would carry out the query that the run view's figures come from. */
	private static String plan(Database database) throws SQLException {
		try (Connection connection = database.connection(); PreparedStatement query = connection.prepareStatement(
				"EXPLAIN SELECT colour, COUNT(*), COUNT(completed_at_micros),"
						+ " SUM(completed_at_micros - created_at_micros) FROM run_package WHERE run_id = 1 GROUP BY colour");
				ResultSet rows = query.executeQuery()) {
			rows.next();
			return rows.getString(1);
		}
	}

	@Test
	void failsWhenTheDatabaseCannotBeOpened() throws IOException {
		// A regular file where a directory would be needed.
		Path blocker = Files.createFile(directory.resolve("blocker"));
		DatabaseProperties unusable = new DatabaseProperties("jdbc:h2:file:" + blocker + "/inside/ftdt", "sa", "");

		IllegalStateException failure = assertThrows(IllegalStateException.class, () -> new Database(unusable));

		assertTrue(failure.getMessage().contains("ftdt.db.url"), failure.getMessage());
	}

	private Database open() {
		return new Database(new DatabaseProperties(
				"jdbc:h2:file:" + directory.resolve("ftdt") + ";DB_CLOSE_ON_EXIT=FALSE", "sa", ""));
	}

	private static List<String> columns(Database database, String table) throws SQLException {
		try (Connection connection = database.connection(); PreparedStatement query = connection.prepareStatement(
				"SELECT column_name FROM information_schema.columns WHERE table_name = ? ORDER BY ordinal_position")) {
			query.setString(1, table);
			try (ResultSet rows = query.executeQuery()) {
				List<String> names = new ArrayList<>();
				while (rows.next()) {
					names.add(rows.getString(1));
				}
				return names;
			}
		}
	}

	private static void insertRow(Database database) throws SQLException {
		try (Connection connection = database.connection(); PreparedStatement insert = connection.prepareStatement(
				"INSERT INTO machine_snapshot (machine_name, state, attributes) VALUES (?, ?, ?)")) {
			insert.setString(1, "HighBay01");
			insert.setString(2, "IDLE");
			insert.setString(3, "{}");
			insert.executeUpdate();
		}
	}

	private static int rowCount(Database database) throws SQLException {
		try (Connection connection = database.connection();
				PreparedStatement query = connection.prepareStatement("SELECT COUNT(*) FROM machine_snapshot");
				ResultSet rows = query.executeQuery()) {
			rows.next();
			return rows.getInt(1);
		}
	}
}
