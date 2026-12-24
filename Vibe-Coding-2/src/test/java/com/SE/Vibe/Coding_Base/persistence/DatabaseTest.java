package com.SE.Vibe.Coding_Base.persistence;

import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.fileUrl;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.memoryUrl;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.open;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.rows;
import static org.assertj.core.api.Assertions.assertThat;

import java.nio.file.Files;
import java.nio.file.Path;
import java.sql.SQLException;
import java.time.Instant;
import java.util.List;

import com.SE.Vibe.Coding_Base.twin.LiveTwinStore;
import com.SE.Vibe.Coding_Base.twin.Machine;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class DatabaseTest {

	private static final String ALL_ROWS = "SELECT * FROM machine_snapshot ORDER BY id";

	@TempDir
	Path directory;

	@Test
	void createsTheSchemaInANewDatabase() throws SQLException {
		try (Database database = open(fileUrl(directory))) {
			assertThat(rows(database, ALL_ROWS)).isEmpty();
		}
		assertThat(Files.exists(directory.resolve("ftdt.mv.db"))).isTrue();
	}

	@Test
	void runningTheSchemaAgainSucceedsAndKeepsTheData() throws SQLException {
		try (Database database = open(memoryUrl())) {
			store(database);
			var before = rows(database, ALL_ROWS);

			database.applySchema();
			database.applySchema();

			assertThat(rows(database, ALL_ROWS)).isEqualTo(before).hasSize(1);
		}
	}

	@Test
	void keepsTheDataWhenTheSchemaRunsAtAFurtherStart() throws SQLException {
		List<String> before;
		try (Database database = open(fileUrl(directory))) {
			store(database);
			before = rows(database, ALL_ROWS);
		}

		try (Database database = open(fileUrl(directory))) {
			assertThat(rows(database, ALL_ROWS)).isEqualTo(before).hasSize(1);
		}
	}

	/** CON-5: there is no place for a user, an address or a client. A new column has to be listed here. */
	@Test
	void holdsOnlyMachineData() throws SQLException {
		try (Database database = open(memoryUrl())) {
			assertThat(rows(database, "SELECT table_name, column_name FROM information_schema.columns "
					+ "WHERE table_schema = ? ORDER BY table_name, ordinal_position", "PUBLIC"))
					.containsExactly("MACHINE_RESULT|RUN_ID", "MACHINE_RESULT|MACHINE_NAME",
							"MACHINE_RESULT|ENERGY_WH", "MACHINE_RESULT|OVERHEATING_COUNTER",
							"MACHINE_RESULT|PROCESSED_STEPS",
							"MACHINE_SNAPSHOT|ID", "MACHINE_SNAPSHOT|MACHINE_NAME",
							"MACHINE_SNAPSHOT|STATE", "MACHINE_SNAPSHOT|SNAPSHOT_TIMESTAMP",
							"MACHINE_SNAPSHOT|ATTRIBUTES",
							"RUN_PACKAGE|RUN_ID", "RUN_PACKAGE|PACKAGE_ID", "RUN_PACKAGE|COLOUR",
							"RUN_PACKAGE|CREATED_MICROS", "RUN_PACKAGE|COMPLETED_MICROS",
							"SIMULATION_PARAMETERS|RUN_ID", "SIMULATION_PARAMETERS|SIMULATION_DAYS",
							"SIMULATION_PARAMETERS|SIMULATION_HOURS", "SIMULATION_PARAMETERS|SIMULATION_MINUTES",
							"SIMULATION_PARAMETERS|SPEED_MULTIPLIER",
							"SIMULATION_PARAMETERS|PACKAGE_GENERATION_INTERVAL",
							"SIMULATION_PARAMETERS|MACHINE_POWER_MULTIPLIERS",
							"SIMULATION_RUN|ID", "SIMULATION_RUN|NAME", "SIMULATION_RUN|TIME_CREATED",
							"SIMULATION_RUN|TIME_ENDED", "SIMULATION_RUN|DURATION_MS",
							"SIMULATION_RUN|PARAM_GENERATION_INTERVAL", "SIMULATION_RUN|PARAM_SORTING_LINE_01",
							"SIMULATION_RUN|PARAM_CONVEYOR_BELT_01", "SIMULATION_RUN|PARAM_VACUUM_GRIPPER_01",
							"SIMULATION_RUN|PARAM_VACUUM_GRIPPER_02", "SIMULATION_RUN|PARAM_MULTI_PROCESSING_01",
							"SIMULATION_RUN|PARAM_HIGH_BAY_01", "SIMULATION_RUN|EXPECTED_PACKAGES",
							"SIMULATION_RUN|GENERATED_PACKAGES", "SIMULATION_RUN|ESTIMATED_THROUGHPUT",
							"SIMULATION_RUN|REAL_THROUGHPUT", "SIMULATION_RUN|ESTIMATED_TIME_PER_PACKAGE",
							"SIMULATION_RUN|REAL_TIME_PER_PACKAGE", "SIMULATION_RUN|PACKAGES_PER_HOUR",
							"SIMULATION_RUN|TOTAL_ENERGY_WH", "SIMULATION_RUN|ENERGY_PER_HOUR_WH",
							"SIMULATION_RUN|ENERGY_PER_MINUTE_WH");
		}
	}

	private static void store(Database database) throws SQLException {
		LiveTwinStore twins = new LiveTwinStore();
		twins.update(Machine.CONVEYOR_BELT_01, Instant.parse("2025-05-12T12:00:00Z"),
				draft -> draft.set("forward", true));
		new SnapshotRepository(database).insert(twins.get(Machine.CONVEYOR_BELT_01));
	}
}
