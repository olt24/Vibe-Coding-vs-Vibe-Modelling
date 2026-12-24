package com.SE.Vibe.Coding_Base.persistence;

import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.fileUrl;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.memoryUrl;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.open;
import static com.SE.Vibe.Coding_Base.persistence.TestDatabases.rows;
import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.assertj.core.api.Assertions.tuple;

import java.nio.file.Path;
import java.sql.SQLException;
import java.time.Instant;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Random;

import com.SE.Vibe.Coding_Base.optimization.PastRun;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.Runs;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.assertj.core.data.Offset;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class RunRepositoryTest {

	private static final Instant START = Instant.parse("2026-11-28T10:00:00.123456789Z");
	private static final Instant END = Instant.parse("2026-11-28T10:07:30Z");
	/** Different multipliers, so that a mix-up of their columns shows. */
	private static final RunParameters PARAMETERS = RunParameters.parse("""
			{"simulationDays":0,"simulationHours":1,"simulationMinutes":5,"speedMultiplier":7,
			 "packageGenerationInterval":1.5,"machinePowerMultipliers":{"SortingLine01":1.1,
			 "VacuumGripper02":1.2,"ConveyorBelt01":1.3,"VacuumGripper01":1.4,"MultiProcessing01":1.5,
			 "HighBay01":1.6}}""");

	private static final String ALL_OF_A_RUN = "SELECT * FROM simulation_run ORDER BY id";

	@TempDir
	Path directory;

	/** The engine after a whole run, with packages left in the line. */
	private static SimulationEngine finished(RunParameters parameters) {
		SimulationEngine engine = new SimulationEngine(parameters.engineParameters(), new Random(1));
		engine.advanceTo(parameters.engineParameters().durationMicros());
		return engine;
	}

	@Test
	void storesARunAsItStartsWithItsParametersAndVectorAndWithoutResults() throws SQLException {
		try (Database database = open(memoryUrl())) {
			long id = new RunRepository(database).create(START, PARAMETERS);

			assertThat(id).isPositive();
			assertThat(rows(database, "SELECT id, name, time_created, time_ended, duration_ms, generated_packages, "
					+ "total_energy_wh FROM simulation_run"))
					.containsExactly(id + "|Run " + id + "|2026-11-28 10:00:00.123456789+00|null|null|null|null");
			// The order of the vector: g, SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02,
			// MultiProcessing01, HighBay01.
			assertThat(rows(database, "SELECT param_generation_interval, param_sorting_line_01, "
					+ "param_conveyor_belt_01, param_vacuum_gripper_01, param_vacuum_gripper_02, "
					+ "param_multi_processing_01, param_high_bay_01 FROM simulation_run"))
					.containsExactly("1.5|1.1|1.3|1.4|1.2|1.5|1.6");
			assertThat(rows(database, "SELECT * FROM simulation_parameters")).containsExactly(id
					+ "|0|1|5|7|1.5|{\"SortingLine01\":1.1,\"VacuumGripper02\":1.2,\"ConveyorBelt01\":1.3,"
					+ "\"VacuumGripper01\":1.4,\"MultiProcessing01\":1.5,\"HighBay01\":1.6}");
			assertThat(rows(database, "SELECT * FROM machine_result")).isEmpty();
			assertThat(rows(database, "SELECT * FROM run_package")).isEmpty();
		}
	}

	@Test
	void storesTheResultsMachineResultsAndPackagesWhenARunEnds() throws Exception {
		SimulationEngine engine = finished(PARAMETERS);
		RunResults results = engine.results();
		List<PackageView> packages = engine.packages();
		try (Database database = open(memoryUrl())) {
			RunRepository repository = new RunRepository(database);
			long id = repository.create(START, PARAMETERS);

			repository.complete(id, END, 557_143, results, packages);

			assertThat(rows(database, "SELECT time_ended, duration_ms, expected_packages, generated_packages, "
					+ "estimated_throughput, estimated_time_per_package FROM simulation_run"))
					.containsExactly("2026-11-28 10:07:30+00|557143|" + results.expectedPackages() + "|"
							+ results.generatedPackages() + "|" + results.estimatedThroughput() + "|"
							+ results.estimatedTimePerPackage());
			assertThat(rows(database, "SELECT real_throughput, real_time_per_package, total_energy_wh "
					+ "FROM simulation_run")).containsExactly(results.realThroughput() + "|"
							+ results.realTimePerPackage() + "|" + results.totalEnergyWh());
			assertThat(json(database, "packages_per_hour")).isEqualTo(write(results.packagesPerHour()));
			assertThat(json(database, "energy_per_hour_wh")).isEqualTo(write(results.energyPerHourWh()));
			assertThat(json(database, "energy_per_minute_wh")).isEqualTo(write(results.energyPerMinuteWh()));
			assertThat(results.energyPerMinuteWh()).hasSize(65);

			assertThat(rows(database, "SELECT machine_name, energy_wh, overheating_counter, processed_steps "
					+ "FROM machine_result WHERE run_id = ?", Long.toString(id)))
					.containsExactlyInAnyOrderElementsOf(results.machines().stream().map(machine -> machine.machine()
							.machineName() + "|" + machine.energyWh() + "|" + machine.overheatingCounter() + "|"
							+ machine.processedSteps()).toList());

			assertThat(packages).anyMatch(PackageView::completed).anyMatch(parcel -> !parcel.completed());
			assertThat(rows(database, "SELECT package_id, colour, created_micros, completed_micros FROM run_package "
					+ "WHERE run_id = ? ORDER BY package_id", Long.toString(id)))
					.containsExactlyElementsOf(packages.stream().map(parcel -> parcel.id() + "|" + parcel.colour()
							+ "|" + parcel.createdMicros() + "|" + parcel.completedMicros()).toList());
		}
	}

	/** Table 5.1: these are computed when shown. */
	@Test
	void hasNoColumnForTheValuesComputedWhenShown() throws SQLException {
		try (Database database = open(memoryUrl())) {
			assertThat(rows(database, "SELECT column_name FROM information_schema.columns "
					+ "WHERE table_name = ?", "SIMULATION_RUN"))
					.isNotEmpty()
					.noneMatch(column -> column.contains("COMPLETED") || column.contains("COLOUR")
							|| column.contains("COLOR") || column.contains("LEAD")
							|| column.equals("ENERGY_PER_PACKAGE_WH") || column.equals("ENERGY_PER_PACKAGE"));
		}
	}

	@Test
	void storesNothingOfAnEndWhenAnyPartOfItCannotBeWritten() throws SQLException {
		SimulationEngine engine = finished(PARAMETERS);
		// The same package twice breaks the primary key near the end of the transaction.
		List<PackageView> broken = new ArrayList<>(engine.packages());
		broken.add(broken.get(0));
		try (Database database = open(memoryUrl())) {
			RunRepository repository = new RunRepository(database);
			long id = repository.create(START, PARAMETERS);
			List<String> before = rows(database, ALL_OF_A_RUN);

			assertThatThrownBy(() -> repository.complete(id, END, 1, engine.results(), broken))
					.isInstanceOf(SQLException.class);

			assertThat(rows(database, ALL_OF_A_RUN)).isEqualTo(before);
			assertThat(rows(database, "SELECT * FROM machine_result")).isEmpty();
			assertThat(rows(database, "SELECT * FROM run_package")).isEmpty();
			// The same connections work on, and the end can be stored after all.
			repository.complete(id, END, 1, engine.results(), engine.packages());
			assertThat(rows(database, "SELECT * FROM machine_result")).hasSize(6);
		}
	}

	@Test
	void storesTheEndOnlyOnce() throws SQLException {
		SimulationEngine engine = finished(PARAMETERS);
		try (Database database = open(memoryUrl())) {
			RunRepository repository = new RunRepository(database);
			long id = repository.create(START, PARAMETERS);
			repository.complete(id, END, 1, engine.results(), engine.packages());
			List<String> before = rows(database, ALL_OF_A_RUN);

			assertThatThrownBy(() -> repository.complete(id, END, 2, engine.results(), engine.packages()))
					.hasMessageContaining("has already ended");
			assertThatThrownBy(() -> repository.complete(id + 99, END, 1, engine.results(), engine.packages()))
					.hasMessageContaining("does not exist");

			assertThat(rows(database, ALL_OF_A_RUN)).isEqualTo(before);
		}
	}

	@Test
	void storesNothingOfAStartThatCannotBeWritten() throws SQLException {
		// Beyond what the column holds, which the parameters as read could never be.
		RunParameters unfit = new RunParameters(0, 1, 0, 1, PARAMETERS.packageGenerationInterval(),
				java.util.Map.of("SortingLine01", new java.math.BigDecimal("12345.6"), "VacuumGripper02",
						java.math.BigDecimal.ONE, "ConveyorBelt01", java.math.BigDecimal.ONE, "VacuumGripper01",
						java.math.BigDecimal.ONE, "MultiProcessing01", java.math.BigDecimal.ONE, "HighBay01",
						java.math.BigDecimal.ONE));
		try (Database database = open(memoryUrl())) {
			assertThatThrownBy(() -> new RunRepository(database).create(START, unfit))
					.isInstanceOf(SQLException.class);

			assertThat(rows(database, ALL_OF_A_RUN)).isEmpty();
			assertThat(rows(database, "SELECT * FROM simulation_parameters")).isEmpty();
		}
	}

	@Test
	void keepsEveryRunAcrossAReopenAndGivesLaterRunsHigherIds() throws SQLException {
		SimulationEngine engine = finished(PARAMETERS);
		String[] tables = { "SELECT * FROM simulation_run ORDER BY id", "SELECT * FROM simulation_parameters ORDER BY run_id",
				"SELECT * FROM machine_result ORDER BY run_id, machine_name",
				"SELECT * FROM run_package ORDER BY run_id, package_id" };
		List<List<String>> before = new ArrayList<>();
		long first;
		long unfinished;
		try (Database database = open(fileUrl(directory))) {
			RunRepository repository = new RunRepository(database);
			first = repository.create(START, PARAMETERS);
			repository.complete(first, END, 1, engine.results(), engine.packages());
			unfinished = repository.create(START, PARAMETERS);
			for (String table : tables) {
				before.add(rows(database, table));
			}
		}

		try (Database database = open(fileUrl(directory))) {
			for (int i = 0; i < tables.length; i++) {
				assertThat(rows(database, tables[i])).as(tables[i]).isNotEmpty().isEqualTo(before.get(i));
			}
			long next = new RunRepository(database).create(START, PARAMETERS);
			assertThat(unfinished).isGreaterThan(first);
			assertThat(next).isGreaterThan(unfinished);
		}
	}

	/** Parameters with these multipliers, in process order. */
	private static RunParameters withMultipliers(String... multipliers) {
		return RunParameters.parse(("""
				{"simulationDays":0,"simulationHours":2,"simulationMinutes":30,"speedMultiplier":9,
				 "packageGenerationInterval":1.0,"machinePowerMultipliers":{"SortingLine01":%s,
				 "VacuumGripper02":%s,"ConveyorBelt01":%s,"VacuumGripper01":%s,"MultiProcessing01":%s,
				 "HighBay01":%s}}""").formatted((Object[]) multipliers));
	}

	@Test
	void listsTheRunsNewestFirstAPageAtATime() throws SQLException {
		try (Database database = open(memoryUrl())) {
			RunRepository repository = new RunRepository(database);
			assertThat(repository.count()).isZero();
			assertThat(repository.page(0, 50)).isEmpty();
			for (int i = 0; i < 5; i++) {
				repository.create(START.plusSeconds(i), PARAMETERS);
			}

			assertThat(repository.count()).isEqualTo(5);
			assertThat(repository.page(0, 2)).extracting(RunSummary::id).containsExactly(5L, 4L);
			assertThat(repository.page(1, 2)).extracting(RunSummary::id).containsExactly(3L, 2L);
			assertThat(repository.page(2, 2)).extracting(RunSummary::id).containsExactly(1L);
			assertThat(repository.page(3, 2)).isEmpty();
			assertThat(repository.page(999_999_999, 100)).isEmpty();
			RunSummary newest = repository.page(0, 1).get(0);
			assertThat(newest.name()).isEqualTo("Run 5");
			assertThat(newest.timeStarted()).isEqualTo(START.plusSeconds(4));
			assertThat(newest.durationMillis()).isNull();
			assertThat(newest.speedMultiplier()).isEqualTo(7);
			assertThat(newest.packageGenerationInterval()).isEqualByComparingTo("1.5");
		}
	}

	@Test
	void countsTheMachinesWhoseMultiplierIsNotOne() throws SQLException {
		try (Database database = open(memoryUrl())) {
			RunRepository repository = new RunRepository(database);
			repository.create(START, withMultipliers("1.0", "1.0", "1.0", "1.0", "1.0", "1.0"));
			repository.create(START, withMultipliers("1.0", "0.9", "1.0", "1.0", "2.0", "1.0"));
			repository.create(START, withMultipliers("1", "1.00", "1.1", "1.0", "1.0", "1.0"));
			repository.create(START, PARAMETERS);

			assertThat(repository.page(0, 10)).extracting(RunSummary::changedMultipliers)
					.containsExactly(6, 1, 2, 0);
		}
	}

	@Test
	void givesTheThreeNewestRunsWithTheirResultsAndDifference() throws SQLException {
		// AC-5: 150 expected packages, of which 86 were generated.
		RunParameters ac5 = Runs.parameters(150, 2, "1.0");
		SimulationEngine engine = finished(ac5);
		try (Database database = open(memoryUrl())) {
			RunRepository repository = new RunRepository(database);
			assertThat(repository.recent()).isEmpty();
			repository.create(START, ac5);
			assertThat(repository.recent()).hasSize(1);
			repository.create(START, ac5);
			long ended = repository.create(START, ac5);
			repository.complete(ended, END, 4_500_000, engine.results(), engine.packages());
			repository.create(START, ac5);

			List<RecentRun> recent = repository.recent();

			assertThat(recent).extracting(RecentRun::id).containsExactly(4L, 3L, 2L);
			RecentRun result = recent.get(1);
			assertThat(result.state()).isEqualTo(RunState.ENDED);
			assertThat(result.durationMillis()).isEqualTo(4_500_000);
			assertThat(result.expectedPackages()).isEqualTo(150);
			assertThat(result.generatedPackages()).isEqualTo(86);
			assertThat(result.differencePercent()).isCloseTo(-42.67, Offset.offset(0.005));
			assertThat(result.packagesPerHour()).isEqualTo(34.4);
			assertThat(result.totalEnergyWh()).isEqualTo(engine.results().totalEnergyWh());
			// A run without an end has none of these.
			assertThat(recent.get(0)).isEqualTo(new RecentRun(4, "Run 4", RunState.ACTIVE, START, null, null,
					null, null, null, null));
		}
	}

	@Test
	void givesARunWithTheParametersItWasStartedWith() throws SQLException {
		SimulationEngine engine = finished(PARAMETERS);
		try (Database database = open(memoryUrl())) {
			RunRepository repository = new RunRepository(database);
			long id = repository.create(START, PARAMETERS);

			StoredRun started = repository.find(id).orElseThrow();
			repository.complete(id, END, 557_143, engine.results(), engine.packages());
			StoredRun ended = repository.find(id).orElseThrow();

			assertThat(started).isEqualTo(new StoredRun(id, "Run " + id, RunState.ACTIVE, START, null, null,
					PARAMETERS, null));
			assertThat(ended).isEqualTo(new StoredRun(id, "Run " + id, RunState.ENDED, START, END, 557_143L,
					PARAMETERS, ended.results()));
			assertThat(ended.results()).isNotNull();
			assertThat(ended.parameters().machinePowerMultipliers().keySet())
					.containsExactlyElementsOf(PARAMETERS.machinePowerMultipliers().keySet());
			assertThat(repository.find(id + 1)).isEmpty();
		}
	}

	@Test
	void callsARunInterruptedThatAnEarlierStartLeftWithoutAnEnd() throws SQLException {
		SimulationEngine engine = finished(PARAMETERS);
		try (Database database = open(fileUrl(directory))) {
			RunRepository repository = new RunRepository(database);
			long ended = repository.create(START, PARAMETERS);
			repository.complete(ended, END, 1, engine.results(), engine.packages());
			repository.create(START, PARAMETERS);
			// Of this start: going on.
			assertThat(repository.page(0, 10)).extracting(RunSummary::state)
					.containsExactly(RunState.ACTIVE, RunState.ENDED);
		}

		// As after a crash.
		try (Database database = open(fileUrl(directory))) {
			RunRepository repository = new RunRepository(database);
			assertThat(repository.page(0, 10)).extracting(RunSummary::state)
					.containsExactly(RunState.INTERRUPTED, RunState.ENDED);
			assertThat(repository.find(2).orElseThrow().state()).isEqualTo(RunState.INTERRUPTED);
			assertThat(repository.find(2).orElseThrow().results()).isNull();
			repository.create(START, PARAMETERS);

			assertThat(repository.recent()).extracting(RecentRun::state)
					.containsExactly(RunState.ACTIVE, RunState.INTERRUPTED, RunState.ENDED);
		}
	}

	/** AC-4, which overheats VacuumGripper01, and a run too short to complete a package. */
	@Test
	void givesTheResultsThatTheModelComputed() throws SQLException {
		try (Database database = open(memoryUrl())) {
			RunRepository repository = new RunRepository(database);
			for (RunParameters parameters : List.of(Runs.parameters(60, 60, "1.5"), PARAMETERS,
					Runs.parameters(1, 1, "1.0"))) {
				SimulationEngine engine = finished(parameters);
				RunResults model = engine.results();
				long id = repository.create(START, parameters);
				repository.complete(id, END, 1, model, engine.packages());

				RunReport report = repository.find(id).orElseThrow().results();

				assertThat(report.expectedPackages()).isEqualTo(model.expectedPackages());
				assertThat(report.generatedPackages()).isEqualTo(model.generatedPackages());
				assertThat(report.completedPackages()).isEqualTo(model.completedPackages());
				for (PackageColor colour : PackageColor.values()) {
					assertThat(report.packagesPerColour().get(colour))
							.isEqualTo(model.packagesPerColour().get(colour).longValue());
				}
				assertThat(report.estimatedThroughput()).isEqualTo(model.estimatedThroughput());
				assertThat(report.realThroughput()).isEqualTo(model.realThroughput());
				assertThat(report.estimatedTimePerPackage()).isEqualTo(model.estimatedTimePerPackage());
				assertThat(report.realTimePerPackage()).isEqualTo(model.realTimePerPackage());
				assertThat(report.packagesPerHour()).isEqualTo(model.packagesPerHour());
				if (model.averageLeadTimeSeconds().isPresent()) {
					assertThat(report.averageLeadTimeSeconds())
							.isEqualTo(model.averageLeadTimeSeconds().getAsDouble());
				} else {
					assertThat(report.averageLeadTimeSeconds()).isNull();
				}
				assertThat(report.totalEnergyWh()).isEqualTo(model.totalEnergyWh());
				assertThat(report.energyPerPackageWh()).isEqualTo(model.energyPerPackageWh());
				assertThat(report.energyPerHourWh()).isEqualTo(model.energyPerHourWh());
				assertThat(report.energyPerMinuteWh()).isEqualTo(model.energyPerMinuteWh());
				assertThat(report.machines()).extracting(RunReport.MachineReport::machineName,
						RunReport.MachineReport::energyWh, RunReport.MachineReport::overheatingCounter,
						RunReport.MachineReport::processedSteps)
						.containsExactlyElementsOf(model.machines().stream()
								.map(machine -> tuple(machine.machine().machineName(), machine.energyWh(),
										machine.overheatingCounter(), (long) machine.processedSteps()))
								.toList());
			}
			assertThat(repository.find(1).orElseThrow().results().mostOverheated())
					.containsExactly("VacuumGripper01");
			assertThat(repository.find(3).orElseThrow().results().averageLeadTimeSeconds()).isNull();
			// A run without an end has no results.
			long unfinished = repository.create(START, PARAMETERS);
			assertThat(repository.find(unfinished).orElseThrow().results()).isNull();
		}
	}

	@Test
	void givesForPredictionsTheVectorInItsOrderAndTheResultsPerConfiguredHour() throws SQLException {
		SimulationEngine whole = finished(PARAMETERS);
		// Stopped after 10 of its 65 minutes.
		SimulationEngine stopped = new SimulationEngine(PARAMETERS.engineParameters(), new Random(1));
		stopped.endAt(600_000_000);
		try (Database database = open(memoryUrl())) {
			RunRepository repository = new RunRepository(database);
			assertThat(repository.pastRuns()).isEmpty();
			long ended = repository.create(START, PARAMETERS);
			repository.complete(ended, END, 1, whole.results(), whole.packages());
			long early = repository.create(START, PARAMETERS);
			repository.complete(early, END, 1, stopped.results(), stopped.packages());
			long unfinished = repository.create(START, Runs.parameters(150, 2, "4.5"));

			List<PastRun> runs = repository.pastRuns().stream()
					.sorted(Comparator.comparingLong(PastRun::id))
					.toList();

			assertThat(runs).extracting(PastRun::id).containsExactly(ended, early, unfinished);
			// g, SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01.
			assertThat(runs.get(0).vector()).containsExactly(15, 11, 13, 14, 12, 15, 16);
			assertThat(runs.get(2).vector()).containsExactly(45, 10, 10, 10, 10, 10, 10);
			assertThat(runs.get(0).packagesPerHour()).isEqualTo(whole.results().realThroughput());
			assertThat(runs.get(0).energyPerHourWh()).isEqualTo(whole.results().totalEnergyWh() * 60 / 65);
			// Over the configured 65 minutes, not the 10 that were simulated.
			assertThat(runs.get(1).packagesPerHour()).isEqualTo(stopped.results().generatedPackages() * 60.0 / 65);
			assertThat(runs.get(1).energyPerHourWh()).isEqualTo(stopped.results().totalEnergyWh() * 60 / 65);
			assertThat(runs.get(2).packagesPerHour()).isZero();
			assertThat(runs.get(2).energyPerHourWh()).isZero();

			assertThat(repository.parametersOf(ended)).contains(PARAMETERS);
			assertThat(repository.parametersOf(unfinished)).contains(Runs.parameters(150, 2, "4.5"));
			assertThat(repository.parametersOf(unfinished + 1)).isEmpty();
		}
	}

	/**
	 * PER-5: read from the table, the half million records of a run of 365 days take
	 * its view past 3 s when it is opened first after a start.
	 */
	@Test
	void totalsThePackageRecordsOfARunFromTheirIndex() throws SQLException {
		try (Database database = open(memoryUrl())) {
			assertThat(rows(database, "EXPLAIN " + RunRepository.SELECT_PACKAGE_TOTALS.replace("?", "1")))
					.singleElement().asString().containsIgnoringCase("run_package_totals");
		}
	}

	@Test
	void storesARunOf365DaysWithAllItsPackages() throws SQLException {
		RunParameters longest = Runs.parameters(525_600, 500, "1.0");
		SimulationEngine engine = finished(longest);
		RunResults results = engine.results();
		List<PackageView> packages = engine.packages();
		try (Database database = open(fileUrl(directory))) {
			RunRepository repository = new RunRepository(database);
			long id = repository.create(START, longest);
			long started = System.nanoTime();

			repository.complete(id, END, 1, results, packages);

			System.out.println("Storing a run of 365 days with " + packages.size() + " packages took "
					+ (System.nanoTime() - started) / 1_000_000 + " ms");
			assertThat(packages.size()).isGreaterThan(250_000);
			assertThat(rows(database, "SELECT COUNT(*), MAX(package_id) FROM run_package"))
					.containsExactly(packages.size() + "|" + (packages.size() - 1));
		}
	}

	private static JsonNode json(Database database, String column) throws SQLException, JsonProcessingException {
		// Only column names of this test reach the statement.
		String sql = switch (column) {
			case "packages_per_hour" -> "SELECT packages_per_hour FROM simulation_run";
			case "energy_per_hour_wh" -> "SELECT energy_per_hour_wh FROM simulation_run";
			default -> "SELECT energy_per_minute_wh FROM simulation_run";
		};
		return new ObjectMapper().readTree(rows(database, sql).get(0));
	}

	private static JsonNode write(Object value) {
		return new ObjectMapper().valueToTree(value);
	}
}
