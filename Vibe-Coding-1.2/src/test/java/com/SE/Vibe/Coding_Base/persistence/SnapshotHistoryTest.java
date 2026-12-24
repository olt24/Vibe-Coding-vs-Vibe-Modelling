package com.SE.Vibe.Coding_Base.persistence;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.file.Path;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.Duration;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.AfterAll;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

/** Snapshots are never removed, so finding the latest one must not get slower as they pile up. */
class SnapshotHistoryTest {

	private static final int SNAPSHOTS_PER_MACHINE = 100_000;

	@TempDir
	static Path directory;

	private static Database database;

	@BeforeAll
	static void fillTheDatabase() throws SQLException {
		database = new Database(new DatabaseProperties(
				"jdbc:h2:file:" + directory.resolve("history") + ";DB_CLOSE_ON_EXIT=FALSE", "sa", ""));
		try (Connection connection = database.connection(); PreparedStatement insert = connection.prepareStatement(
				"INSERT INTO machine_snapshot (machine_name, state, attributes)"
						+ " SELECT CAST(? AS CHARACTER VARYING), 'IDLE', '{}' FROM SYSTEM_RANGE(1, ?)")) {
			for (Machine machine : Machine.values()) {
				insert.setString(1, machine.machineName());
				insert.setInt(2, SNAPSHOTS_PER_MACHINE);
				insert.executeUpdate();
			}
		}
	}

	@AfterAll
	static void close() {
		database.close();
	}

	@Test
	void theLatestSnapshotIsReadFromTheFirstIndexEntry() throws SQLException {
		for (Machine machine : Machine.values()) {
			String plan = explain(machine);

			assertTrue(plan.contains("MACHINE_SNAPSHOT_LATEST"), plan);
			assertTrue(plan.contains("index sorted"), plan);
			Matcher scanned = Pattern.compile("scanCount: (\\d+)").matcher(plan);
			assertTrue(scanned.find(), plan);
			assertTrue(Integer.parseInt(scanned.group(1)) <= 2, "rows read for " + machine + ": " + plan);
		}
	}

	@Test
	void allSixLatestSnapshotsAreFoundQuickly() throws SQLException {
		SnapshotStore store = new SnapshotStore(database);
		long begin = System.nanoTime();

		assertEquals(6, store.latestPerMachine().size());

		Duration took = Duration.ofNanos(System.nanoTime() - begin);
		assertTrue(took.compareTo(Duration.ofSeconds(1)) < 0, "took " + took);
	}

	/** Runs the query and returns its plan with the number of rows it read. */
	private static String explain(Machine machine) throws SQLException {
		try (Connection connection = database.connection(); PreparedStatement explain = connection
				.prepareStatement("EXPLAIN ANALYZE " + SnapshotStore.SELECT_LATEST)) {
			explain.setString(1, machine.machineName());
			try (ResultSet result = explain.executeQuery()) {
				result.next();
				return result.getString(1);
			}
		}
	}
}
