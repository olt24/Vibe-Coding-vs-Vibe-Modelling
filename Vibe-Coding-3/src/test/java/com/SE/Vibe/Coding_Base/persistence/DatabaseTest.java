package com.SE.Vibe.Coding_Base.persistence;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.Connection;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class DatabaseTest {

	@TempDir
	Path directory;

	@Test
	void runningTheSchemaScriptAgainSucceedsAndKeepsData() throws SQLException, IOException {
		try (Database database = new Database(fileDatabase(directory));
				Connection connection = database.getConnection()) {
			insertRow(connection);

			Database.updateSchema(connection);
			Database.updateSchema(connection);

			assertEquals(1, rows(connection));
		}
	}

	@Test
	void aFileDatabaseKeepsItsDataAcrossCloseAndReopen() throws SQLException {
		try (Database database = new Database(fileDatabase(directory));
				Connection connection = database.getConnection()) {
			insertRow(connection);
		}
		assertTrue(Files.exists(directory.resolve("ftdt.mv.db")), "no database file");

		// Opening again runs the schema script on the existing data.
		try (Database reopened = new Database(fileDatabase(directory));
				Connection connection = reopened.getConnection()) {
			assertEquals(1, rows(connection));
		}
	}

	/** Every column of every table, so that none is added without a thought about CON-5. */
	@Test
	void theTablesHoldOnlyDataAboutTheMachinesAndTheirSimulation() throws SQLException {
		try (Database database = new Database(fileDatabase(directory));
				Connection connection = database.getConnection();
				Statement statement = connection.createStatement()) {
			List<String> columns = new ArrayList<>();
			try (ResultSet result = statement.executeQuery("SELECT TABLE_NAME, COLUMN_NAME "
					+ "FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = 'PUBLIC' "
					+ "ORDER BY TABLE_NAME, ORDINAL_POSITION")) {
				while (result.next()) {
					columns.add(result.getString(1) + "." + result.getString(2));
				}
			}

			List<String> expected = new ArrayList<>();
			expect(expected, "MACHINE_RESULT", "RUN_ID", "MACHINE_NAME", "ENERGY_WH", "OVERHEATING_COUNTER",
					"PROCESSED_STEPS");
			expect(expected, "MACHINE_SNAPSHOT", "ID", "MACHINE_NAME", "STATE", "RECORDED_AT", "ATTRIBUTES");
			expect(expected, "RUN_PACKAGE", "RUN_ID", "PACKAGE_ID", "COLOUR", "CREATED_AT_MICROS",
					"COMPLETED_AT_MICROS");
			expect(expected, "SIMULATION_PARAMETERS", "RUN_ID", "SIMULATION_DAYS", "SIMULATION_HOURS",
					"SIMULATION_MINUTES", "SPEED_MULTIPLIER", "PACKAGE_GENERATION_INTERVAL",
					"MACHINE_POWER_MULTIPLIERS");
			// No column for completed packages, packages per colour, lead time or energy per package.
			expect(expected, "SIMULATION_RUN", "ID", "NAME", "TIME_CREATED", "TIME_ENDED", "DURATION_MS",
					"PACKAGE_GENERATION_INTERVAL", "M_SORTING_LINE_01", "M_CONVEYOR_BELT_01", "M_VACUUM_GRIPPER_01",
					"M_VACUUM_GRIPPER_02", "M_MULTI_PROCESSING_01", "M_HIGH_BAY_01", "EXPECTED_PACKAGES",
					"GENERATED_PACKAGES", "ESTIMATED_THROUGHPUT", "REAL_THROUGHPUT", "ESTIMATED_TIME_PER_PACKAGE",
					"REAL_TIME_PER_PACKAGE", "PACKAGES_PER_HOUR", "TOTAL_ENERGY_WH", "ENERGY_PER_HOUR_WH",
					"ENERGY_PER_MINUTE_WH");
			assertEquals(expected, columns);
		}
	}

	private static void expect(List<String> columns, String table, String... names) {
		for (String name : names) {
			columns.add(table + "." + name);
		}
	}

	@Test
	void anUnusableUrlFailsWithTheSettingAndTheCauseButWithoutThePassword() {
		DatabaseProperties properties = new DatabaseProperties();
		properties.setUrl("jdbc:nonsense:database");
		properties.setPassword("must-not-appear");

		IllegalStateException failure = assertThrows(IllegalStateException.class, () -> new Database(properties));

		assertTrue(failure.getMessage().contains("ftdt.db.url"), failure.getMessage());
		assertTrue(failure.getCause() != null);
		assertFalse(failure.getMessage().contains("must-not-appear"));
	}

	static DatabaseProperties fileDatabase(Path directory) {
		DatabaseProperties properties = new DatabaseProperties();
		properties.setUrl("jdbc:h2:file:" + directory.resolve("ftdt").toAbsolutePath().toString().replace('\\', '/')
				+ ";DB_CLOSE_ON_EXIT=FALSE");
		return properties;
	}

	private static void insertRow(Connection connection) throws SQLException {
		try (Statement statement = connection.createStatement()) {
			statement.executeUpdate("INSERT INTO machine_snapshot (machine_name, state, attributes) "
					+ "VALUES ('HighBay01', 'IDLE', '{}')");
		}
	}

	private static long rows(Connection connection) throws SQLException {
		try (Statement statement = connection.createStatement();
				ResultSet result = statement.executeQuery("SELECT COUNT(*) FROM machine_snapshot")) {
			result.next();
			return result.getLong(1);
		}
	}
}
