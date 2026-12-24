package com.SE.Vibe.Coding_Base.persistence;

import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.fileUrl;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.memoryUrl;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.open;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.rows;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.update;
import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.nio.file.Path;
import java.sql.SQLException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.GripperPosition;
import com.SE.Vibe.Coding_Base.twin.LiveTwin;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.SortingBranch;
import com.SE.Vibe.Coding_Base.twin.TwinState;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class SnapshotRepositoryTest {

	private static final Instant TIME = Instant.parse("2025-05-12T11:59:13.992112345Z");
	private static final String INSERT_RAW = "INSERT INTO machine_snapshot "
			+ "(machine_name, state, snapshot_timestamp, attributes) "
			+ "VALUES (?, ?, TIMESTAMP WITH TIME ZONE '2025-05-12 12:00:00+00', ?)";

	@TempDir
	Path directory;

	private final Database memory = open(memoryUrl());
	private final SnapshotRepository repository = new SnapshotRepository(memory);

	@AfterEach
	void close() {
		memory.close();
	}

	/** Every attribute of every type, none at its initial value, in all forms a number takes. */
	private static List<LiveTwin> twinsOfAllTypes() {
		return List.of(
				twin(Machine.SORTING_LINE_01, "conveyorRunning", true, "colorPresent", PackageColor.BLUE,
						"ejectedToBranch", SortingBranch.LEFT),
				twin(Machine.VACUUM_GRIPPER_02, "rotation", 124.70588235294144, "height", 54L, "forward", -124L),
				twin(Machine.CONVEYOR_BELT_01, "forward", true, "conveyorRunning", true),
				twin(Machine.VACUUM_GRIPPER_01, "rotation", 0.0, "height", 9_000_000_000_000_000_000L,
						"forward", 0L),
				twin(Machine.MULTI_PROCESSING_01, "gripperPosition", GripperPosition.MOVING,
						"turntablePosVacuum", true, "turntablePosBelt", true, "turntablePosSaw", true,
						"sensOven", true, "ovenLight", true, "compressorOn", true),
				twin(Machine.HIGH_BAY_01, "cantileverForward", true, "cantileverBackward", true,
						"cantileverUp", true, "cantileverDown", true, "conveyorForward", true,
						"conveyorBackward", true, "horizontal", -12.5, "height", 1.0E30));
	}

	@Test
	void allFiveTwinTypesSurviveCloseAndReopenOfAFileDatabase() throws SQLException {
		try (Database database = open(fileUrl(directory))) {
			for (LiveTwin twin : twinsOfAllTypes()) {
				new SnapshotRepository(database).insert(twin);
			}
		}

		try (Database database = open(fileUrl(directory))) {
			List<LiveTwin> restored = new ArrayList<>();
			for (Machine machine : Machine.values()) {
				restored.add(new SnapshotRepository(database).findLatest(machine).orElseThrow());
			}

			// Record equality compares state, timestamp and the attribute values with their classes.
			assertThat(restored).isEqualTo(twinsOfAllTypes());
			for (int i = 0; i < restored.size(); i++) {
				assertThat(restored.get(i).attributes().keySet())
						.containsExactlyElementsOf(twinsOfAllTypes().get(i).attributes().keySet());
			}
		}
	}

	@Test
	void storesUnsetEnumerationsFalseAndZero() throws SQLException {
		for (Machine machine : Machine.values()) {
			LiveTwin initial = new LiveTwin(machine.machineName(), TwinState.IDLE, TIME, machine.initialAttributes());

			repository.insert(initial);

			assertThat(repository.findLatest(machine)).contains(initial);
		}
		assertThat(rows(memory, "SELECT attributes FROM machine_snapshot WHERE machine_name = ?", "SortingLine01"))
				.containsExactly("{\"conveyorRunning\":false,\"colorPresent\":null,\"ejectedToBranch\":null}");
	}

	@Test
	void takesTheLatestByIdAndLeavesEarlierSnapshotsUnchanged() throws SQLException {
		LiveTwin first = twin(Machine.CONVEYOR_BELT_01, "forward", true, "conveyorRunning", false);
		repository.insert(first);
		List<String> firstRow = rows(memory, "SELECT * FROM machine_snapshot");
		// As after the clock was set back: stored later, but with an earlier time.
		LiveTwin second = new LiveTwin("ConveyorBelt01", TwinState.IDLE, TIME.minusSeconds(3600),
				Map.of("forward", false, "conveyorRunning", false));

		repository.insert(second);

		assertThat(repository.findLatest(Machine.CONVEYOR_BELT_01)).contains(second);
		assertThat(rows(memory, "SELECT * FROM machine_snapshot ORDER BY id")).hasSize(2).startsWith(firstRow.get(0));
	}

	@Test
	void hasNoSnapshotForAMachineWithoutOne() throws SQLException {
		repository.insert(twinsOfAllTypes().get(0));

		assertThat(repository.findLatest(Machine.HIGH_BAY_01)).isEmpty();
	}

	@Test
	void treatsAValueWithSqlCharactersAsPlainText() throws SQLException {
		// Short enough for the name column, so that only the characters are at issue.
		String hostile = "x'; DROP TABLE machine_snapshot";
		repository.insert(new LiveTwin(hostile, TwinState.IDLE, TIME, Map.of(hostile, hostile)));

		assertThat(rows(memory, "SELECT machine_name FROM machine_snapshot WHERE machine_name = ?", hostile))
				.containsExactly(hostile);
	}

	@ParameterizedTest
	@CsvSource(delimiter = '|', value = {
			"IDLE    | {broken",
			"IDLE    | []",
			"IDLE    | {\"forward\": \"yes\"}",
			"IDLE    | {\"forward\": null}",
			"SLEEPING| {\"forward\": true}" })
	void rejectsASnapshotThatCannotBecomeATwin(String state, String attributes) throws SQLException {
		update(memory, INSERT_RAW, "ConveyorBelt01", state, attributes);

		assertThatThrownBy(() -> repository.findLatest(Machine.CONVEYOR_BELT_01))
				.isInstanceOf(IllegalArgumentException.class);
	}

	@ParameterizedTest
	@CsvSource(delimiter = '|', value = {
			"VacuumGripper01   | {\"height\": 1.5}",
			"SortingLine01     | {\"colorPresent\": \"GREEN\"}",
			"SortingLine01     | {\"colorPresent\": 1}" })
	void rejectsAValueThatDoesNotFitItsAttribute(String machine, String attributes) throws SQLException {
		update(memory, INSERT_RAW, machine, "IDLE", attributes);

		assertThatThrownBy(() -> repository.findLatest(Machine.byName(machine).orElseThrow()))
				.isInstanceOf(IllegalArgumentException.class);
	}

	@Test
	void keepsInitialValuesForMissingAttributesAndIgnoresUnknownOnes() throws SQLException {
		update(memory, INSERT_RAW, "SortingLine01", "RUNNING", "{\"colorPresent\":\"RED\",\"noLongerExists\":7}");

		LiveTwin twin = repository.findLatest(Machine.SORTING_LINE_01).orElseThrow();

		assertThat(twin.attributes().entrySet()).extracting(Object::toString)
				.containsExactly("conveyorRunning=false", "colorPresent=RED", "ejectedToBranch=null");
		assertThat(twin.state()).isEqualTo(TwinState.RUNNING);
	}

	/** @param namesAndValues the attributes as name, value, name, value and so on */
	private static LiveTwin twin(Machine machine, Object... namesAndValues) {
		Map<String, Object> attributes = machine.initialAttributes();
		for (int i = 0; i < namesAndValues.length; i += 2) {
			String name = (String) namesAndValues[i];
			assertThat(attributes).containsKey(name);
			attributes.put(name, namesAndValues[i + 1]);
		}
		assertThat(namesAndValues).hasSize(2 * attributes.size());
		return new LiveTwin(machine.machineName(), TwinState.RUNNING, TIME, attributes);
	}
}
