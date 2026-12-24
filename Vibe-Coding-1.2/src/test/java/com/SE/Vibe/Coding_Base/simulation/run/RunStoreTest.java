package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.StoredRuns.count;
import static com.SE.Vibe.Coding_Base.simulation.run.StoredRuns.select;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.math.BigDecimal;
import java.nio.file.Path;
import java.sql.SQLException;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

/** What is stored of a run, SRS Table 5.1, and that it stays. */
class RunStoreTest {

	private static final Instant STARTED = Instant.parse("2026-11-27T10:00:00.123456789Z");
	private static final Instant ENDED = Instant.parse("2026-11-27T10:02:30.5Z");

	/** Different multipliers everywhere, so that a mix-up of machines or of the vector's order shows. */
	private static final RunParameters PARAMETERS = RunParameters.parse("{\"simulationDays\":0,"
			+ "\"simulationHours\":2,\"simulationMinutes\":30,\"speedMultiplier\":7,\"packageGenerationInterval\":1.2,"
			+ "\"machinePowerMultipliers\":{\"SortingLine01\":1.1,\"VacuumGripper02\":1.2,\"ConveyorBelt01\":1.3,"
			+ "\"VacuumGripper01\":1.4,\"MultiProcessing01\":1.5,\"HighBay01\":1.6}}");

	@TempDir
	Path directory;

	@Test
	void aStartedRunHasItsNameParametersAndVectorAndNoResults() throws Exception {
		try (Database database = StoredRuns.memory()) {
			long id = new RunStore(database).create(PARAMETERS, STARTED);

			Map<String, Object> run = StoredRuns.run(database, id);
			assertTrue(id > 0);
			assertEquals("Run " + id, run.get("name"));
			assertEquals(STARTED, ((OffsetDateTime) run.get("time_created")).toInstant());
			// g, then SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01.
			assertEquals(decimals("1.2", "1.1", "1.3", "1.4", "1.2", "1.5", "1.6"),
					Arrays.asList(run.get("vector_g"), run.get("vector_sorting_line_01"),
							run.get("vector_conveyor_belt_01"), run.get("vector_vacuum_gripper_01"),
							run.get("vector_vacuum_gripper_02"), run.get("vector_multi_processing_01"),
							run.get("vector_high_bay_01")));
			for (String column : List.of("time_ended", "duration_ms", "expected_packages", "generated_packages",
					"estimated_throughput", "real_throughput", "estimated_time_per_package", "real_time_per_package",
					"packages_per_hour", "total_energy", "hourly_energy", "minute_energy")) {
				assertNull(run.get(column), column);
			}
			Map<String, Object> parameters = select(database,
					"SELECT * FROM simulation_parameters WHERE run_id = ?", id).get(0);
			assertEquals(List.of(0, 2, 30, 7), List.of(parameters.get("simulation_days"),
					parameters.get("simulation_hours"), parameters.get("simulation_minutes"),
					parameters.get("speed_multiplier")));
			assertEquals(new BigDecimal("1.2"), parameters.get("package_generation_interval"));
			assertEquals("{\"SortingLine01\":1.1,\"VacuumGripper02\":1.2,\"ConveyorBelt01\":1.3,"
					+ "\"VacuumGripper01\":1.4,\"MultiProcessing01\":1.5,\"HighBay01\":1.6}",
					parameters.get("machine_power_multipliers"));
			assertEquals(0, count(database, "SELECT COUNT(*) FROM machine_result"));
			assertEquals(0, count(database, "SELECT COUNT(*) FROM run_package"));
		}
	}

	@Test
	void noColumnHoldsWhatIsComputedWhenShown() throws Exception {
		try (Database database = StoredRuns.memory()) {
			new RunStore(database).create(PARAMETERS, STARTED);

			List<String> columns = select(database, "SELECT LOWER(column_name) AS name FROM information_schema.columns"
					+ " WHERE LOWER(table_name) = 'simulation_run'").stream().map(row -> (String) row.get("name"))
					.toList();

			// The run itself, the parameter vector and the stored results of Table 5.1, and nothing else: no
			// completed packages, packages per colour, average lead time or energy per package.
			assertEquals(List.of("id", "name", "time_created", "time_ended", "duration_ms", "vector_g",
					"vector_sorting_line_01", "vector_conveyor_belt_01", "vector_vacuum_gripper_01",
					"vector_vacuum_gripper_02", "vector_multi_processing_01", "vector_high_bay_01",
					"expected_packages", "generated_packages", "estimated_throughput", "real_throughput",
					"estimated_time_per_package", "real_time_per_package", "packages_per_hour", "total_energy",
					"hourly_energy", "minute_energy").stream().sorted().toList(), columns.stream().sorted().toList());
		}
	}

	@Test
	void anEndedRunHoldsEveryResultOfTable51ForTheRunItsMachinesAndItsPackages() throws Exception {
		SimulationEngine engine = StoredRuns.simulate(PARAMETERS);
		try (Database database = StoredRuns.memory()) {
			RunStore store = new RunStore(database);
			long id = store.create(PARAMETERS, STARTED);

			store.finish(id, ENDED, 150_377, engine.results(), engine.packages());

			assertStored(database, id, engine);
		}
	}

	@Test
	void whatIsNotStoredFollowsFromThePackagesAndTotals() throws Exception {
		SimulationEngine engine = StoredRuns.simulate(PARAMETERS);
		try (Database database = StoredRuns.memory()) {
			RunStore store = new RunStore(database);
			long id = store.create(PARAMETERS, STARTED);
			store.finish(id, ENDED, 1, engine.results(), engine.packages());
			RunResults results = engine.results();

			assertEquals(results.completedPackages(), count(database,
					"SELECT COUNT(*) FROM run_package WHERE run_id = ? AND completed_at_micros IS NOT NULL", id));
			for (PackageColor colour : PackageColor.values()) {
				assertEquals((long) results.packagesPerColour().get(colour), count(database,
						"SELECT COUNT(*) FROM run_package WHERE run_id = ? AND colour = ?", id, colour.name()));
			}
			double leadTime = ((Number) select(database, "SELECT AVG(CAST(completed_at_micros - created_at_micros"
					+ " AS DOUBLE PRECISION)) AS a FROM run_package WHERE run_id = ?"
					+ " AND completed_at_micros IS NOT NULL", id).get(0).get("a")).doubleValue() / 1e6;
			assertEquals(results.averageLeadTimeSeconds().orElseThrow(), leadTime, 1e-6);
			Map<String, Object> run = StoredRuns.run(database, id);
			assertEquals(results.energyPerPackage(),
					(Double) run.get("total_energy") / (Integer) run.get("generated_packages"), 1e-9);
		}
	}

	@Test
	void aFailureWhileStoringTheEndLeavesNothingOfIt() throws Exception {
		SimulationEngine engine = StoredRuns.simulate(PARAMETERS);
		// The last package once more: its ID is taken, so the very last insert fails.
		List<PackageView> broken = new ArrayList<>(engine.packages());
		broken.add(broken.get(broken.size() - 1));
		try (Database database = StoredRuns.memory()) {
			RunStore store = new RunStore(database);
			long id = store.create(PARAMETERS, STARTED);

			assertThrows(SQLException.class, () -> store.finish(id, ENDED, 1, engine.results(), broken));

			assertNull(StoredRuns.run(database, id).get("time_ended"));
			assertNull(StoredRuns.run(database, id).get("total_energy"));
			assertEquals(0, count(database, "SELECT COUNT(*) FROM machine_result"));
			assertEquals(0, count(database, "SELECT COUNT(*) FROM run_package"));
			// The connection is fit for use again.
			store.finish(id, ENDED, 1, engine.results(), engine.packages());
			assertStored(database, id, engine);
		}
	}

	@Test
	void aRunTakesResultsOnlyOnce() throws Exception {
		SimulationEngine engine = StoredRuns.simulate(PARAMETERS);
		try (Database database = StoredRuns.memory()) {
			RunStore store = new RunStore(database);
			long id = store.create(PARAMETERS, STARTED);
			store.finish(id, ENDED, 5, engine.results(), engine.packages());

			assertThrows(SQLException.class,
					() -> store.finish(id, ENDED.plusSeconds(9), 6, engine.results(), List.of()));
			assertThrows(SQLException.class,
					() -> store.finish(id + 1, ENDED, 6, engine.results(), List.of()));

			assertEquals(5L, StoredRuns.run(database, id).get("duration_ms"));
		}
	}

	@Test
	void runsAndTheirGrowingIdsSurviveClosingTheDatabaseAndRunningTheSchemaAgain() throws Exception {
		String url = "jdbc:h2:file:" + directory.resolve("runs") + ";DB_CLOSE_ON_EXIT=FALSE";
		SimulationEngine engine = StoredRuns.simulate(PARAMETERS);
		long first;
		long second;
		Object before;
		try (Database database = StoredRuns.open(url)) {
			RunStore store = new RunStore(database);
			first = store.create(PARAMETERS, STARTED);
			store.finish(first, ENDED, 150_377, engine.results(), engine.packages());
			second = store.create(StoredRuns.parameters(5, 2, "5.0"), STARTED);
			before = everything(database);
		}
		try (Database reopened = StoredRuns.open(url)) {
			assertEquals(before, everything(reopened));
			assertStored(reopened, first, engine);

			long third = new RunStore(reopened).create(PARAMETERS, STARTED);

			assertTrue(0 < first && first < second && second < third, first + " " + second + " " + third);
		}
	}

	private static Object everything(Database database) throws SQLException {
		return List.of(
				select(database, "SELECT * FROM simulation_run ORDER BY id").toString(),
				select(database, "SELECT * FROM simulation_parameters ORDER BY run_id").toString(),
				select(database, "SELECT * FROM machine_result ORDER BY run_id, machine_name").toString(),
				select(database, "SELECT * FROM run_package ORDER BY run_id, package_id").toString());
	}

	private static void assertStored(Database database, long id, SimulationEngine engine)
			throws SQLException, IOException {
		RunResults results = engine.results();
		Map<String, Object> run = StoredRuns.run(database, id);
		assertEquals(ENDED, ((OffsetDateTime) run.get("time_ended")).toInstant());
		assertTrue((Long) run.get("duration_ms") > 0);
		assertEquals(results.expectedPackages(), run.get("expected_packages"));
		assertEquals(results.generatedPackages(), run.get("generated_packages"));
		assertEquals(results.estimatedThroughput(), run.get("estimated_throughput"));
		assertEquals(results.realThroughput(), run.get("real_throughput"));
		assertEquals(results.estimatedTimePerPackage(), run.get("estimated_time_per_package"));
		assertEquals(results.realTimePerPackage(), run.get("real_time_per_package"));
		assertEquals(results.totalEnergy(), run.get("total_energy"));
		ObjectMapper json = new ObjectMapper();
		assertEquals(results.packagesPerHour(),
				json.readValue((String) run.get("packages_per_hour"), new TypeReference<List<Integer>>() {
				}));
		assertEquals(results.hourlyEnergy(),
				json.readValue((String) run.get("hourly_energy"), new TypeReference<List<Double>>() {
				}));
		assertEquals(results.minuteEnergy(),
				json.readValue((String) run.get("minute_energy"), new TypeReference<List<Double>>() {
				}));
		assertEquals(150, results.minuteEnergy().size());

		Map<String, Map<String, Object>> machines = select(database,
				"SELECT * FROM machine_result WHERE run_id = ?", id).stream()
				.collect(Collectors.toMap(row -> (String) row.get("machine_name"), row -> row));
		assertEquals(6, machines.size());
		for (Machine machine : Machine.values()) {
			Map<String, Object> row = machines.get(machine.machineName());
			assertEquals(results.energyPerMachine().get(machine), row.get("energy"), machine.machineName());
			assertEquals(results.overheatingCounter().get(machine), row.get("overheating_counter"));
			assertEquals(results.processedSteps().get(machine), row.get("processed_steps"));
		}
		assertTrue(results.overheatingCounter().values().stream().anyMatch(count -> count > 0), "some overheating");

		List<Map<String, Object>> packages = select(database,
				"SELECT * FROM run_package WHERE run_id = ? ORDER BY package_id", id);
		assertEquals(engine.packages().size(), packages.size());
		boolean unfinished = false;
		for (int i = 0; i < packages.size(); i++) {
			PackageView expected = engine.packages().get(i);
			Map<String, Object> row = packages.get(i);
			assertEquals(expected.id(), row.get("package_id"));
			assertEquals(expected.colour().name(), row.get("colour"));
			assertEquals(expected.createdAtMicros(), row.get("created_at_micros"));
			assertEquals(expected.completedAtMicros(), row.get("completed_at_micros"));
			unfinished |= !expected.isCompleted();
		}
		assertTrue(unfinished, "some package is still in the line");
		assertNotNull(run.get("name"));
	}

	private static List<BigDecimal> decimals(String... values) {
		return Arrays.stream(values).map(BigDecimal::new).toList();
	}
}
