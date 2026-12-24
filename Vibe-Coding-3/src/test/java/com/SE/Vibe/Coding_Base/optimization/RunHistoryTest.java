package com.SE.Vibe.Coding_Base.optimization;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.sql.SQLException;
import java.time.Instant;
import java.util.EnumMap;
import java.util.Map;
import java.util.Optional;
import java.util.Random;
import java.util.UUID;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunParametersParser;
import com.SE.Vibe.Coding_Base.simulation.run.RunStore;
import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

/** Reading runs that the run store wrote. */
class RunHistoryTest {

	private static final Instant TIME = Instant.parse("2026-05-06T07:08:09Z");

	private final Database database = database();
	private final RunStore store = new RunStore(database);
	private final RunHistory history = new RunHistory(database);

	private static Database database() {
		DatabaseProperties properties = new DatabaseProperties();
		properties.setUrl("jdbc:h2:mem:history-" + UUID.randomUUID() + ";DB_CLOSE_DELAY=-1");
		return new Database(properties);
	}

	@AfterEach
	void close() {
		database.close();
	}

	/** g = 2.3 and a different multiplier for every machine, so that no two columns can be mixed up. */
	private static RunParameters parameters(int days, int hours, int minutes, int speed) {
		return RunParametersParser.parse("{\"simulationDays\":" + days + ",\"simulationHours\":" + hours
				+ ",\"simulationMinutes\":" + minutes + ",\"speedMultiplier\":" + speed
				+ ",\"packageGenerationInterval\":2.3,\"machinePowerMultipliers\":{\"SortingLine01\":0.5,"
				+ "\"VacuumGripper02\":0.6,\"ConveyorBelt01\":0.7,\"VacuumGripper01\":0.8,"
				+ "\"MultiProcessing01\":0.9,\"HighBay01\":2.0}}");
	}

	/** g, SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01. */
	private static final int[] VECTOR = { 23, 5, 7, 8, 6, 9, 20 };

	/** Stores a run that ends after the given simulated minutes, and returns what it reported. */
	private RunResults ranFor(RunParameters parameters, int simulatedMinutes) throws SQLException {
		long id = store.insertStarted(parameters, TIME);
		Map<Machine, Double> multipliers = new EnumMap<>(Machine.class);
		parameters.multiplierTenths().forEach((machine, tenths) -> multipliers.put(machine, tenths / 10.0));
		SimulationEngine engine = new SimulationEngine(new SimulationParameters(parameters.durationMinutes(),
				parameters.packageIntervalTenths(), multipliers), new Random(1));
		engine.advanceTo(simulatedMinutes * 60L * SimulationEngine.MICROS_PER_SECOND);
		store.complete(id, TIME.plusSeconds(1), 1_000, engine.results(), engine.packages());
		return engine.results();
	}

	@Test
	void theParametersOfARunAreAsItWasStarted() throws SQLException {
		RunParameters started = parameters(1, 2, 3, 7);
		store.insertStarted(parameters(0, 1, 0, 1), TIME);
		long id = store.insertStarted(started, TIME);

		assertEquals(Optional.of(started), history.parametersOf(id));
		assertEquals(Optional.empty(), history.parametersOf(id + 1));
	}

	@Test
	void anEndedRunGivesItsPackagesAndEnergyPerHourOfItsDuration() throws SQLException {
		RunResults results = ranFor(parameters(0, 2, 0, 1), 120);

		PastRuns runs = history.all();

		assertEquals(1, runs.size());
		assertTrue(results.generatedPackages() > 0);
		assertEquals(results.generatedPackages() / 2.0, runs.packagesPerHour(0), 1e-9);
		assertEquals(results.totalEnergyWh() / 2, runs.energyPerHourWh(0), 1e-9);
		assertEquals(0, runs.squaredDistance(0, VECTOR));
	}

	/** The run of 10 hours ran for one: what it made is divided by 10 (SRS OPT-3 step 3). */
	@Test
	void aStoppedRunIsDividedByItsConfiguredDuration() throws SQLException {
		RunResults results = ranFor(parameters(0, 10, 0, 1), 60);

		PastRuns runs = history.all();

		assertTrue(results.generatedPackages() > 0);
		assertEquals(results.generatedPackages() / 10.0, runs.packagesPerHour(0), 1e-9);
		assertEquals(results.totalEnergyWh() / 10, runs.energyPerHourWh(0), 1e-9);
	}

	/**
	 * Three stored runs, one ended, one stopped after one of its ten hours and one never ended: each
	 * prediction is the mean of all three, the last counting with 0.
	 */
	@Test
	void aPredictionOverAnEndedAStoppedAndAnUnendedRun() throws SQLException {
		RunResults whole = ranFor(parameters(0, 2, 0, 1), 120);
		RunResults stopped = ranFor(parameters(0, 10, 0, 1), 60);
		store.insertStarted(parameters(0, 1, 0, 1), TIME);

		Predictions predicted = Optimizer.predict(VECTOR, history.all());

		double packages = (whole.generatedPackages() / 2.0 + stopped.generatedPackages() / 10.0 + 0) / 3;
		double energy = (whole.totalEnergyWh() / 2 + stopped.totalEnergyWh() / 10 + 0) / 3;
		assertEquals(packages, predicted.packagesPerHour(), 1e-9);
		assertEquals(energy, predicted.energyPerHourWh(), 1e-9);
		assertEquals(energy / packages, predicted.energyPerPackageWh(), 1e-9);
	}

	/** Days, hours and minutes all count towards T: 1 day 2 h 3 min are 1,563 minutes. */
	@Test
	void everyPartOfTheDurationCounts() throws SQLException {
		RunResults results = ranFor(parameters(1, 2, 3, 1), 60);

		assertEquals(results.generatedPackages() * 60.0 / 1_563, history.all().packagesPerHour(0), 1e-9);
	}

	@Test
	void aRunWithoutResultsCountsWithZeros() throws SQLException {
		store.insertStarted(parameters(0, 1, 0, 1), TIME);

		PastRuns runs = history.all();

		assertEquals(1, runs.size());
		assertEquals(0, runs.packagesPerHour(0));
		assertEquals(0, runs.energyPerHourWh(0));
		assertEquals(0, runs.squaredDistance(0, VECTOR));
	}

	/** Each run has a g of its own, so that its place can be told. Their IDs do not follow their values. */
	@Test
	void theRunsComeInIdOrder() throws SQLException {
		int[] intervals = { 41, 12, 50, 23 };
		RunParameters base = parameters(0, 1, 0, 1);
		for (int interval : intervals) {
			store.insertStarted(new RunParameters(0, 1, 0, 1, interval, base.multiplierTenths()), TIME);
		}

		PastRuns runs = history.all();

		assertEquals(intervals.length, runs.size());
		for (int run = 0; run < intervals.length; run++) {
			int[] expected = VECTOR.clone();
			expected[0] = intervals[run];
			assertEquals(0, runs.squaredDistance(run, expected), "run " + run);
		}
	}

	@Test
	void anEmptyDatabaseHasNoRuns() throws SQLException {
		assertEquals(0, history.all().size());
	}
}
