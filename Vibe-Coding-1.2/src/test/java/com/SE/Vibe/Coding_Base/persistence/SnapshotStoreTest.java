package com.SE.Vibe.Coding_Base.persistence;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.file.Path;
import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.time.Instant;
import java.time.Duration;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.TreeSet;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.twin.EjectBranch;
import com.SE.Vibe.Coding_Base.twin.GripperPosition;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.TwinSnapshot;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class SnapshotStoreTest {

	/** Nanoseconds that a microsecond column would lose. */
	private static final Instant TIME = Instant.parse("2025-05-12T11:59:14.123456789Z");

	@TempDir
	Path directory;

	@Test
	void allFiveTwinTypesSurviveClosingAndReopeningAFileDatabase() throws SQLException {
		List<TwinSnapshot> stored = List.of(
				twin(Machine.SORTING_LINE_01, TwinState.RUNNING, "conveyorRunning", true, "colorPresent",
						PackageColor.WHITE, "ejectedToBranch", EjectBranch.RIGHT),
				twin(Machine.VACUUM_GRIPPER_02, TwinState.IDLE, "rotation", 343.5294117647059, "height", 54L,
						"forward", -124L),
				twin(Machine.CONVEYOR_BELT_01, TwinState.RUNNING, "forward", true, "conveyorRunning", true),
				twin(Machine.VACUUM_GRIPPER_01, TwinState.RUNNING, "rotation", 0.0, "height", Long.MAX_VALUE,
						"forward", 0L),
				twin(Machine.MULTI_PROCESSING_01, TwinState.IDLE, "turntablePosVacuum", true, "turntablePosBelt", true,
						"turntablePosSaw", true, "sensOven", true, "ovenLight", true, "compressorOn", true,
						"gripperPosition", GripperPosition.MOVING),
				twin(Machine.HIGH_BAY_01, TwinState.IDLE, "cantileverForward", true, "cantileverBackward", true,
						"cantileverUp", true, "cantileverDown", true, "conveyorForward", true, "conveyorBackward", true,
						"horizontal", 2.5, "height", 1.0e30));
		try (Database database = open()) {
			SnapshotStore store = new SnapshotStore(database);
			for (TwinSnapshot twin : stored) {
				store.save(twin);
			}
		}

		try (Database database = open()) {
			Map<Machine, TwinSnapshot> latest = new SnapshotStore(database).latestPerMachine();

			// Record equality compares state, timestamp and every attribute with its exact Java type.
			assertEquals(stored, new ArrayList<>(latest.values()));
		}
	}

	@Test
	void unsetEnumerationsInitialValuesAndAMissingTimestampSurvive() throws SQLException {
		try (Database database = open()) {
			SnapshotStore store = new SnapshotStore(database);
			for (Machine machine : Machine.values()) {
				store.save(TwinSnapshot.initial(machine));
			}

			assertEquals(java.util.Arrays.stream(Machine.values()).map(TwinSnapshot::initial).toList(),
					new ArrayList<>(store.latestPerMachine().values()));
		}
	}

	@Test
	void returnsTheLatestSnapshotAndNothingForAMachineWithoutOne() throws SQLException {
		try (Database database = open()) {
			SnapshotStore store = new SnapshotStore(database);
			store.save(twin(Machine.HIGH_BAY_01, TwinState.RUNNING, "height", 1L));
			// An older twin timestamp added later still counts as the latest snapshot.
			store.save(new TwinSnapshot("HighBay01", TwinState.IDLE, TIME.minus(Duration.ofDays(1)),
					Machine.HIGH_BAY_01.type().initialAttributes()));

			Map<Machine, TwinSnapshot> latest = store.latestPerMachine();

			assertEquals(List.of(Machine.HIGH_BAY_01), new ArrayList<>(latest.keySet()));
			assertEquals(TwinState.IDLE, latest.get(Machine.HIGH_BAY_01).state());
			assertEquals(2, count(database));
		}
	}

	@Test
	void storesOnlyTheIdTheMachineTheStateTheTimestampAndThatTypesAttributes() throws Exception {
		try (Database database = open()) {
			SnapshotStore store = new SnapshotStore(database);
			for (Machine machine : Machine.values()) {
				store.save(TwinSnapshot.initial(machine));
			}
			try (Connection connection = database.connection(); PreparedStatement query = connection
					.prepareStatement("SELECT * FROM machine_snapshot ORDER BY id");
					ResultSet rows = query.executeQuery()) {
				assertEquals(5, rows.getMetaData().getColumnCount());
				for (Machine machine : Machine.values()) {
					assertTrue(rows.next());
					assertTrue(rows.getLong("id") > 0);
					assertEquals(machine.machineName(), rows.getString("machine_name"));
					List<String> keys = new ArrayList<>();
					new ObjectMapper().readTree(rows.getString("attributes")).fieldNames().forEachRemaining(keys::add);
					assertEquals(new TreeSet<>(machine.type().initialAttributes().keySet()), new TreeSet<>(keys));
				}
			}
		}
	}

	@Test
	void whatCannotBeReadKeepsItsInitialValue() throws SQLException {
		try (Database database = open()) {
			insertRaw(database, "SortingLine01", "DANCING",
					"{\"conveyorRunning\":true,\"colorPresent\":\"GREEN\",\"somethingElse\":1}");
			insertRaw(database, "VacuumGripper02", "RUNNING", "{\"rotation\":\"fast\",\"height\":2.5,\"forward\":7}");
			insertRaw(database, "ConveyorBelt01", "RUNNING", "this is not JSON");
			insertRaw(database, "PunchingMachine01", "RUNNING", "{}");

			RecordingLogger log = new RecordingLogger();

			Map<Machine, TwinSnapshot> latest = new SnapshotStore(database, log.logger).latestPerMachine();

			assertEquals(3, latest.size());
			// The sorting line's state, colour, two missing attributes; two gripper attributes; the belt's JSON.
			assertEquals(4, log.entries.stream().filter(e -> e.startsWith("warn Cannot read the stored attribute {}"))
					.count(), log.entries.toString());
			assertEquals(1, log.entries.stream().filter(e -> e.contains("unknown state")).count(), log.entries.toString());
			assertEquals(1, log.entries.stream().filter(e -> e.startsWith("warn Cannot read the stored attributes of"))
					.count(), log.entries.toString());
			assertEquals(log.entries.size(), log.count("warn"));
			TwinSnapshot sortingLine = latest.get(Machine.SORTING_LINE_01);
			assertEquals(TwinState.IDLE, sortingLine.state());
			assertEquals(true, sortingLine.attributes().get("conveyorRunning"));
			assertNull(sortingLine.attributes().get("colorPresent"));
			assertEquals(Machine.SORTING_LINE_01.type().initialAttributes().keySet(),
					sortingLine.attributes().keySet());
			assertEquals("{rotation=0.0, height=0, forward=7}",
					latest.get(Machine.VACUUM_GRIPPER_02).attributes().toString());
			assertEquals(TwinState.RUNNING, latest.get(Machine.CONVEYOR_BELT_01).state());
			assertEquals(Machine.CONVEYOR_BELT_01.type().initialAttributes(),
					latest.get(Machine.CONVEYOR_BELT_01).attributes());
		}
	}

	private Database open() {
		return new Database(new DatabaseProperties(
				"jdbc:h2:file:" + directory.resolve("ftdt") + ";DB_CLOSE_ON_EXIT=FALSE", "sa", ""));
	}

	/** A twin with the given attributes changed from their initial values. */
	private static TwinSnapshot twin(Machine machine, TwinState state, Object... namesAndValues) {
		Map<String, Object> attributes = new LinkedHashMap<>(machine.type().initialAttributes());
		for (int i = 0; i < namesAndValues.length; i += 2) {
			attributes.put((String) namesAndValues[i], namesAndValues[i + 1]);
		}
		return new TwinSnapshot(machine.machineName(), state, TIME, attributes);
	}

	private static void insertRaw(Database database, String machine, String state, String attributes)
			throws SQLException {
		try (Connection connection = database.connection(); PreparedStatement insert = connection.prepareStatement(
				"INSERT INTO machine_snapshot (machine_name, state, attributes) VALUES (?, ?, ?)")) {
			insert.setString(1, machine);
			insert.setString(2, state);
			insert.setString(3, attributes);
			insert.executeUpdate();
		}
	}

	private static int count(Database database) throws SQLException {
		try (Connection connection = database.connection();
				PreparedStatement query = connection.prepareStatement("SELECT COUNT(*) FROM machine_snapshot");
				ResultSet rows = query.executeQuery()) {
			rows.next();
			return rows.getInt(1);
		}
	}
}
