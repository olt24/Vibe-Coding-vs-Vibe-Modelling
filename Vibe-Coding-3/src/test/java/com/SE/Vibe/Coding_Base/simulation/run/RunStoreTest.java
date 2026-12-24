package com.SE.Vibe.Coding_Base.simulation.run;

import static com.SE.Vibe.Coding_Base.simulation.run.Runs.count;
import static com.SE.Vibe.Coding_Base.simulation.run.Runs.row;
import static com.SE.Vibe.Coding_Base.simulation.run.Runs.rows;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.spy;

import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Proxy;
import java.math.BigDecimal;
import java.nio.file.Path;
import java.sql.Connection;
import java.sql.SQLException;
import java.time.Duration;
import java.time.Instant;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.atomic.AtomicBoolean;

import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageColor;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulatedPackage;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class RunStoreTest {

	private static final Instant CREATED = Instant.parse("2026-03-04T05:06:07.123456789Z");
	private static final Instant ENDED = CREATED.plusSeconds(4_500);
	private static final long MINUTE = 60 * SimulationEngine.MICROS_PER_SECOND;

	@TempDir
	Path directory;

	/** A run of the AC-5 parameters, advanced to its end. */
	private static SimulationEngine ended(RunParameters parameters) {
		SimulationEngine engine = new SimulationEngine(parameters.engineParameters(), new Random(3));
		engine.advanceTo(engine.durationMicros());
		return engine;
	}

	@Test
	void aStartedRunHasItsNameTimeParametersAndVectorAndNoEnd() throws SQLException {
		try (Database database = Runs.memoryDatabase()) {
			RunParameters parameters = RunParametersParser.parse(
					Runs.body("1", "2", "3", "40", "2.5", "1.0").replace("\"VacuumGripper02\":1.0",
							"\"VacuumGripper02\":1.7"));

			long id = new RunStore(database).insertStarted(parameters, CREATED);

			assertTrue(id > 0);
			Map<String, Object> run = row(database, "SELECT * FROM simulation_run WHERE id = ?", id);
			assertEquals("Run " + id, run.get("name"));
			assertEquals(CREATED, ((OffsetDateTime) run.get("time_created")).toInstant());
			assertEquals(new BigDecimal("2.5"), run.get("package_generation_interval"));
			assertEquals(new BigDecimal("1.7"), run.get("m_vacuum_gripper_02"));
			assertEquals(new BigDecimal("1.0"), run.get("m_conveyor_belt_01"));
			for (String column : List.of("time_ended", "duration_ms", "generated_packages", "total_energy_wh",
					"energy_per_hour_wh")) {
				assertNull(run.get(column), column);
			}
			Map<String, Object> stored = row(database, "SELECT * FROM simulation_parameters WHERE run_id = ?", id);
			assertEquals(1, stored.get("simulation_days"));
			assertEquals(2, stored.get("simulation_hours"));
			assertEquals(3, stored.get("simulation_minutes"));
			assertEquals(40, stored.get("speed_multiplier"));
			assertEquals(new BigDecimal("2.5"), stored.get("package_generation_interval"));
			assertEquals("{\"SortingLine01\":1.0,\"VacuumGripper02\":1.7,\"ConveyorBelt01\":1.0,"
					+ "\"VacuumGripper01\":1.0,\"MultiProcessing01\":1.0,\"HighBay01\":1.0}",
					stored.get("machine_power_multipliers"));
			assertEquals(0, count(database, "machine_result"));
			assertEquals(0, count(database, "run_package"));
		}
	}

	@Test
	void anEndedRunHasTheResultsOfTable51SixMachineResultsAndOneRecordPerPackage() throws Exception {
		try (Database database = Runs.memoryDatabase()) {
			RunStore store = new RunStore(database);
			RunParameters parameters = Runs.parameters(150, 50, "1.0");
			long id = store.insertStarted(parameters, CREATED);
			SimulationEngine engine = ended(parameters);
			RunResults results = engine.results();

			store.complete(id, ENDED, 4_500_123, results, engine.packages());

			Map<String, Object> run = row(database, "SELECT * FROM simulation_run WHERE id = ?", id);
			assertEquals(ENDED, ((OffsetDateTime) run.get("time_ended")).toInstant());
			assertEquals(4_500_123L, run.get("duration_ms"));
			assertEquals(150L, run.get("expected_packages"));
			assertEquals(results.generatedPackages(), run.get("generated_packages"));
			assertEquals(results.estimatedThroughput(), run.get("estimated_throughput"));
			assertEquals(results.realThroughput(), run.get("real_throughput"));
			assertEquals(results.estimatedTimePerPackage(), run.get("estimated_time_per_package"));
			assertEquals(results.realTimePerPackage(), run.get("real_time_per_package"));
			assertEquals(results.totalEnergyWh(), run.get("total_energy_wh"));
			assertEquals(results.packagesPerHour(), numbers(run.get("packages_per_hour"), Integer.class));
			assertEquals(results.energyPerHourWh(), numbers(run.get("energy_per_hour_wh"), Double.class));
			assertEquals(results.energyPerMinuteWh(), numbers(run.get("energy_per_minute_wh"), Double.class));

			List<Map<String, Object>> machines = rows(database,
					"SELECT * FROM machine_result WHERE run_id = ?", id);
			assertEquals(6, machines.size());
			for (Machine machine : Machine.values()) {
				Map<String, Object> result = row(database,
						"SELECT * FROM machine_result WHERE run_id = ? AND machine_name = ?", id, machine.machineName());
				assertEquals(results.energyPerMachineWh().get(machine), result.get("energy_wh"));
				assertEquals(results.overheatingEvents().get(machine), result.get("overheating_counter"));
				assertEquals(results.processedSteps().get(machine), result.get("processed_steps"));
			}
			assertTrue(results.overheatingEvents().get(Machine.VACUUM_GRIPPER_01) > 0);

			assertTheComputedValuesFollowFromTheStoredData(database, id, results);
		}
	}

	/** PLAN.md I-15: these four have no column, so the stored records and totals must give them. */
	private static void assertTheComputedValuesFollowFromTheStoredData(Database database, long id,
			RunResults results) {
		Map<String, Object> fromRecords = row(database, "SELECT COUNT(*) AS n, COUNT(completed_at_micros) AS done, "
				+ "AVG(CAST(completed_at_micros - created_at_micros AS DOUBLE PRECISION)) AS lead "
				+ "FROM run_package WHERE run_id = ?", id);
		assertEquals((long) results.generatedPackages(), fromRecords.get("n"));
		assertEquals((long) results.completedPackages(), fromRecords.get("done"));
		assertEquals(results.averageLeadTimeSeconds().orElseThrow(),
				((Number) fromRecords.get("lead")).doubleValue() / SimulationEngine.MICROS_PER_SECOND, 1e-6);
		for (PackageColor colour : PackageColor.values()) {
			assertEquals((long) results.packagesPerColour().get(colour), row(database,
					"SELECT COUNT(*) AS n FROM run_package WHERE run_id = ? AND colour = ?", id, colour.name())
					.get("n"));
		}
		double total = (Double) row(database, "SELECT total_energy_wh FROM simulation_run WHERE id = ?", id)
				.get("total_energy_wh");
		assertEquals(results.energyPerPackageWh(), total / (Long) fromRecords.get("n"), 1e-9);
	}

	@Test
	void theSeriesOfARunStoppedEarlyEndAtTheStop() throws Exception {
		try (Database database = Runs.memoryDatabase()) {
			RunStore store = new RunStore(database);
			RunParameters parameters = Runs.parameters(600, 1, "1.0");
			long id = store.insertStarted(parameters, CREATED);
			SimulationEngine engine = new SimulationEngine(parameters.engineParameters(), new Random(1));
			engine.endAt(90 * MINUTE + MINUTE / 2);

			store.complete(id, ENDED, 1, engine.results(), engine.packages());

			Map<String, Object> run = row(database, "SELECT * FROM simulation_run WHERE id = ?", id);
			assertEquals(2, numbers(run.get("energy_per_hour_wh"), Double.class).size());
			assertEquals(91, numbers(run.get("energy_per_minute_wh"), Double.class).size());
			// A package that is not completed has no completion time.
			assertTrue(rows(database, "SELECT * FROM run_package WHERE completed_at_micros IS NULL").size() > 0);
		}
	}

	@Test
	void aFailureWhileStoringTheEndLeavesNothingOfIt() throws SQLException {
		try (Database database = Runs.memoryDatabase()) {
			RunStore store = new RunStore(database);
			RunParameters parameters = Runs.parameters(60, 1, "1.5");
			long id = store.insertStarted(parameters, CREATED);
			SimulationEngine engine = ended(parameters);
			// The same package twice, after thousands of good rows: the database refuses the second.
			List<SimulatedPackage> packages = new ArrayList<>();
			for (int i = 0; i < 2_500; i++) {
				packages.add(new SimulatedPackage(i, PackageColor.RED, i, null, 0));
			}
			packages.add(packages.get(0));
			String before = Runs.everything(database);

			assertThrows(SQLException.class, () -> store.complete(id, ENDED, 1, engine.results(), packages));

			assertEquals(before, Runs.everything(database));
			// And the connection that failed is usable again.
			store.complete(id, ENDED, 1, engine.results(), engine.packages());
			assertEquals(6, count(database, "machine_result"));
		}
	}

	@Test
	void storingTheEndAgainChangesNothingAndAnUnknownRunCannotBeEnded() throws SQLException {
		try (Database database = Runs.memoryDatabase()) {
			RunStore store = new RunStore(database);
			RunParameters parameters = Runs.parameters(10, 1, "3.0");
			long id = store.insertStarted(parameters, CREATED);
			SimulationEngine engine = ended(parameters);
			store.complete(id, ENDED, 1, engine.results(), engine.packages());
			String stored = Runs.everything(database);

			store.complete(id, ENDED.plusSeconds(99), 99, engine.results(), engine.packages());

			assertEquals(stored, Runs.everything(database));
			assertThrows(SQLException.class,
					() -> store.complete(id + 100, ENDED, 1, engine.results(), engine.packages()));
		}
	}

	@Test
	void everythingStoredSurvivesReopeningAndLaterRunsGetLargerIds() throws SQLException {
		List<Long> ids = new ArrayList<>();
		String stored;
		RunParameters parameters = Runs.parameters(60, 1, "1.5");
		try (Database database = Runs.fileDatabase(directory)) {
			RunStore store = new RunStore(database);
			ids.add(store.insertStarted(parameters, CREATED));
			ids.add(store.insertStarted(parameters, CREATED));
			SimulationEngine engine = ended(parameters);
			store.complete(ids.get(0), ENDED, 1, engine.results(), engine.packages());
			stored = Runs.everything(database);
		}

		try (Database reopened = Runs.fileDatabase(directory)) {
			assertEquals(stored, Runs.everything(reopened));
			ids.add(new RunStore(reopened).insertStarted(parameters, CREATED));
		}

		assertTrue(ids.get(0) > 0 && ids.get(1) > ids.get(0) && ids.get(2) > ids.get(1), ids.toString());
	}

	/** A database whose forced write to disk fails while the flag is set; everything else works. */
	private static Database failingToForceToDisk(Database real, AtomicBoolean failing) throws SQLException {
		Database database = spy(real);
		doAnswer(call -> {
			Connection connection = (Connection) call.callRealMethod();
			return Proxy.newProxyInstance(Connection.class.getClassLoader(), new Class<?>[] { Connection.class },
					(proxy, method, arguments) -> {
						if (failing.get() && method.getName().equals("prepareStatement")
								&& "CHECKPOINT SYNC".equals(arguments[0])) {
							throw new SQLException("the disk failed");
						}
						try {
							return method.invoke(connection, arguments);
						}
						catch (InvocationTargetException ex) {
							throw ex.getCause();
						}
					});
		}).when(database).getConnection();
		return database;
	}

	@Test
	void aStartThatCannotBeForcedToDiskFailsAndItsRowsStayAsAnInterruptedRun() throws SQLException {
		try (Database real = Runs.memoryDatabase()) {
			RunStore store = new RunStore(failingToForceToDisk(real, new AtomicBoolean(true)));

			assertThrows(SQLException.class, () -> store.insertStarted(Runs.parameters(10, 1, "3.0"), CREATED));

			assertNull(row(real, "SELECT * FROM simulation_run").get("time_ended"));
			assertEquals(1, count(real, "simulation_parameters"));
		}
	}

	@Test
	void anEndThatCannotBeForcedToDiskCountsAsNotStoredAndTheNextAttemptSucceedsWithoutDoublingAnything()
			throws SQLException {
		try (Database real = Runs.memoryDatabase()) {
			AtomicBoolean failing = new AtomicBoolean();
			RunStore store = new RunStore(failingToForceToDisk(real, failing));
			RunParameters parameters = Runs.parameters(10, 1, "3.0");
			long id = store.insertStarted(parameters, CREATED);
			SimulationEngine engine = ended(parameters);
			failing.set(true);

			assertThrows(SQLException.class,
					() -> store.complete(id, ENDED, 1, engine.results(), engine.packages()));
			String committed = Runs.everything(real);
			// Still failing: the retry must not report success just because the rows are there.
			assertThrows(SQLException.class,
					() -> store.complete(id, ENDED, 1, engine.results(), engine.packages()));
			failing.set(false);
			store.complete(id, ENDED, 1, engine.results(), engine.packages());

			assertEquals(committed, Runs.everything(real));
			assertEquals(6, count(real, "machine_result"));
			assertEquals(4, count(real, "run_package"));
		}
	}

	@Test
	void aRunOf365DaysIsStoredCompletely() throws SQLException {
		// The most packages a year can have here: one due every minute, and every machine at double speed.
		RunParameters parameters = RunParametersParser.parse(Runs.body("365", "0", "0", "500", "1.0", "2.0"));
		SimulationEngine engine = ended(parameters);
		List<SimulatedPackage> packages = engine.packages();

		try (Database database = Runs.fileDatabase(directory)) {
			RunStore store = new RunStore(database);
			long id = store.insertStarted(parameters, CREATED);
			long start = System.nanoTime();
			assertTimeoutPreemptively(Duration.ofMinutes(3),
					() -> store.complete(id, ENDED, 1, engine.results(), packages));
			long took = Duration.ofNanos(System.nanoTime() - start).toMillis();
			System.out.println("a year with " + packages.size() + " packages stored in " + took + " ms");

			assertEquals(packages.size(), count(database, "run_package"));
			assertEquals(6, count(database, "machine_result"));
			String perHour = (String) row(database, "SELECT energy_per_hour_wh FROM simulation_run WHERE id = ?", id)
					.get("energy_per_hour_wh");
			assertEquals(8_760, perHour.split(",").length);
		}
		// Measured after closing, which is when H2 gives back unused space.
		System.out.println("the database file with that one run: " + directory.resolve("ftdt.mv.db").toFile().length()
				/ (1024 * 1024) + " MB");
		assertTrue(packages.size() > 200_000, Integer.toString(packages.size()));
	}

	private static <T> List<T> numbers(Object json, Class<T> type) throws Exception {
		ObjectMapper mapper = new ObjectMapper();
		return mapper.readValue((String) json,
				mapper.getTypeFactory().constructCollectionType(List.class, type));
	}
}
