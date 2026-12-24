package com.SE.Vibe.Coding_Base.persistence;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.file.Path;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import com.SE.Vibe.Coding_Base.twin.Branch;
import com.SE.Vibe.Coding_Base.twin.ColorPresent;
import com.SE.Vibe.Coding_Base.twin.GripperPosition;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;
import com.SE.Vibe.Coding_Base.twin.MachineType;
import com.SE.Vibe.Coding_Base.twin.Twin;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class SnapshotStoreTest {

	private static final Instant TIME = Instant.parse("2026-02-03T04:05:06.123456789Z");

	@TempDir
	Path directory;

	/** All six machines, so all five types, with set, unset, fractional and huge values. */
	private static List<Twin> variedTwins() {
		return List.of(
				twin(Machine.SORTING_LINE_01, MachineState.RUNNING, "conveyorRunning", true, "colorPresent",
						ColorPresent.WHITE, "ejectedToBranch", Branch.RIGHT),
				twin(Machine.VACUUM_GRIPPER_02, MachineState.IDLE, "rotation", 124.70588235294053, "height", 54L,
						"forward", -7L),
				twin(Machine.CONVEYOR_BELT_01, MachineState.RUNNING, "forward", true, "conveyorRunning", true),
				twin(Machine.VACUUM_GRIPPER_01, MachineState.IDLE, "rotation", 0.0, "height", Long.MAX_VALUE,
						"forward", 0L),
				twin(Machine.MULTI_PROCESSING_01, MachineState.OVERHEATED, "gripperPosition",
						GripperPosition.MOVING, "sensOven", true),
				twin(Machine.HIGH_BAY_01, MachineState.IDLE, "cantileverUp", true, "horizontal", -3.5, "height",
						1e30));
	}

	@Test
	void allFiveTwinTypesSurviveCloseAndReopenOfAFileDatabaseWithEqualValues() throws SQLException {
		List<Twin> written = variedTwins();
		assertEquals(5, written.stream().map(t -> t.machine().type()).distinct().count());
		assertEquals(MachineType.values().length, 5);
		try (Database database = new Database(DatabaseTest.fileDatabase(directory))) {
			for (Twin twin : written) {
				new SnapshotStore(database).insert(twin);
			}
		}

		try (Database reopened = new Database(DatabaseTest.fileDatabase(directory))) {
			for (Twin twin : written) {
				// Record equality: state, timestamp to the nanosecond, and values of the same classes.
				assertEquals(Optional.of(twin), new SnapshotStore(reopened).latest(twin.machine()));
			}
		}
	}

	@Test
	void initialTwinsWithUnsetValuesAndNoTimestampAlsoSurvive() throws SQLException {
		try (Database database = new Database(DatabaseTest.fileDatabase(directory))) {
			SnapshotStore store = new SnapshotStore(database);
			for (Machine machine : Machine.values()) {
				store.insert(Twin.initial(machine));

				assertEquals(Optional.of(Twin.initial(machine)), store.latest(machine));
			}
		}
	}

	@Test
	void theNewestSnapshotWinsAndEveryRowIsKept() throws SQLException {
		try (Database database = new Database(DatabaseTest.fileDatabase(directory))) {
			SnapshotStore store = new SnapshotStore(database);
			assertEquals(Optional.empty(), store.latest(Machine.HIGH_BAY_01));
			for (long count = 1; count <= 3; count++) {
				store.insert(twin(Machine.HIGH_BAY_01, MachineState.IDLE, "horizontal", count));
				store.insert(twin(Machine.CONVEYOR_BELT_01, MachineState.IDLE, "forward", count % 2 == 0));
			}

			assertEquals(3L, store.latest(Machine.HIGH_BAY_01).orElseThrow().attribute("horizontal"));
			assertEquals(false, store.latest(Machine.CONVEYOR_BELT_01).orElseThrow().attribute("forward"));
			assertEquals(Optional.empty(), store.latest(Machine.SORTING_LINE_01));
			assertEquals(6, ids(database).size());
			assertEquals(ids(database).stream().distinct().sorted().toList(), ids(database));
			assertTrue(ids(database).get(0) > 0);
		}
	}

	@Test
	void hostileTextInARowIsOnlyData() throws SQLException {
		String hostile = "x'; DROP TABLE machine_snapshot; --\"";
		try (Database database = new Database(DatabaseTest.fileDatabase(directory))) {
			SnapshotStore store = new SnapshotStore(database);
			insertRaw(database, "HighBay01", hostile, "{\"cantileverUp\":\"" + "' OR '1'='1" + "\"}");

			Twin read = store.latest(Machine.HIGH_BAY_01).orElseThrow();

			assertEquals(Twin.initial(Machine.HIGH_BAY_01), read);
			assertEquals(1, ids(database).size());
		}
	}

	@Test
	void unusableStoredValuesKeepTheInitialValueAndTheRestIsRead() throws SQLException {
		try (Database database = new Database(DatabaseTest.fileDatabase(directory))) {
			SnapshotStore store = new SnapshotStore(database);
			// A wrong type, an unknown enum name, a fraction for whole millimetres, a missing and an unknown name.
			insertRaw(database, "SortingLine01", "RUNNING",
					"{\"conveyorRunning\":\"yes\",\"colorPresent\":\"GREEN\",\"ejectedToBranch\":\"LEFT\",\"x\":1}");
			insertRaw(database, "VacuumGripper01", "BROKEN", "{\"rotation\":90,\"height\":1.5,\"forward\":null}");
			insertRaw(database, "ConveyorBelt01", "RUNNING", "not json");

			assertEquals(twin(Machine.SORTING_LINE_01, MachineState.RUNNING, "ejectedToBranch", Branch.LEFT)
					.withTimestamp(null), store.latest(Machine.SORTING_LINE_01).orElseThrow());
			assertEquals(twin(Machine.VACUUM_GRIPPER_01, MachineState.IDLE, "rotation", 90.0).withTimestamp(null),
					store.latest(Machine.VACUUM_GRIPPER_01).orElseThrow());
			assertEquals(Twin.initial(Machine.CONVEYOR_BELT_01).withState(MachineState.RUNNING),
					store.latest(Machine.CONVEYOR_BELT_01).orElseThrow());
		}
	}

	@Test
	void findingTheLatestSnapshotReadsOneRowHoweverLongTheHistoryIs() throws SQLException {
		try (Database database = new Database(DatabaseTest.fileDatabase(directory));
				Connection connection = database.getConnection()) {
			try (PreparedStatement fill = connection.prepareStatement(
					"INSERT INTO machine_snapshot (machine_name, state, attributes) "
							+ "SELECT ?, 'IDLE', '{}' FROM SYSTEM_RANGE(1, ?)")) {
				for (Machine machine : Machine.values()) {
					fill.setString(1, machine.machineName());
					fill.setInt(2, 5_000);
					fill.executeUpdate();
				}
			}

			try (PreparedStatement explain = connection
					.prepareStatement("EXPLAIN ANALYZE " + SnapshotStore.SELECT_LATEST)) {
				explain.setString(1, Machine.CONVEYOR_BELT_01.machineName());
				try (ResultSet result = explain.executeQuery()) {
					result.next();
					String plan = result.getString(1);
					assertTrue(plan.contains("MACHINE_SNAPSHOT_LATEST"), plan);
					assertTrue(plan.contains("scanCount: 1 "), plan);
					assertTrue(plan.contains("index sorted"), plan);
				}
			}
		}
	}

	private static Twin twin(Machine machine, MachineState state, Object... namesAndValues) {
		Twin twin = Twin.initial(machine).withState(state).withTimestamp(TIME);
		for (int i = 0; i < namesAndValues.length; i += 2) {
			twin = twin.withAttribute((String) namesAndValues[i], namesAndValues[i + 1]);
		}
		return twin;
	}

	private static void insertRaw(Database database, String machine, String state, String attributes)
			throws SQLException {
		try (Connection connection = database.getConnection();
				PreparedStatement statement = connection.prepareStatement(SnapshotStore.INSERT)) {
			statement.setString(1, machine);
			// The state column is short; long hostile text is cut to fit.
			statement.setString(2, state.substring(0, Math.min(state.length(), 12)));
			statement.setObject(3, null);
			statement.setString(4, attributes);
			statement.executeUpdate();
		}
	}

	private static List<Long> ids(Database database) throws SQLException {
		try (Connection connection = database.getConnection();
				PreparedStatement statement = connection
						.prepareStatement("SELECT id FROM machine_snapshot ORDER BY id");
				ResultSet result = statement.executeQuery()) {
			List<Long> ids = new ArrayList<>();
			while (result.next()) {
				ids.add(result.getLong(1));
			}
			return ids;
		}
	}
}
