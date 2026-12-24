package com.SE.Vibe.Coding_Base.optimization;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Proxy;
import java.sql.Connection;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.EnumSet;
import java.util.List;
import java.util.Random;
import java.util.Set;
import java.util.concurrent.atomic.AtomicInteger;

import com.SE.Vibe.Coding_Base.analysis.SyntheticRuns;
import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.fixtures.SyntheticRunFixture;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunStore;
import com.SE.Vibe.Coding_Base.simulation.run.StoredRuns;
import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

/** Suggestions from runs in a real database. */
class OptimizationServiceTest {

	/** Counts the statements prepared on any of its connections. */
	private static final class CountingDatabase extends Database {

		final AtomicInteger statements = new AtomicInteger();

		CountingDatabase() {
			super(new DatabaseProperties("jdbc:h2:mem:optimize-" + System.nanoTime() + ";DB_CLOSE_DELAY=-1", "sa",
					""));
		}

		@Override
		public Connection connection() throws SQLException {
			Connection real = super.connection();
			return (Connection) Proxy.newProxyInstance(Connection.class.getClassLoader(),
					new Class<?>[] { Connection.class }, (proxy, method, arguments) -> {
						if (method.getName().startsWith("prepare")) {
							statements.incrementAndGet();
						}
						try {
							return method.invoke(real, arguments);
						}
						catch (InvocationTargetException e) {
							throw e.getCause();
						}
					});
		}
	}

	/** Counts the numbers drawn from it. */
	private static final class CountingRandom extends Random {

		private static final long serialVersionUID = 1L;

		int draws;

		CountingRandom() {
			super(3);
		}

		@Override
		public double nextDouble() {
			draws++;
			return super.nextDouble();
		}
	}

	private static final FixedParameters NOTHING = new FixedParameters(false, Set.of());
	private static final FixedParameters EVERYTHING = new FixedParameters(true,
			EnumSet.allOf(Machine.class));

	/** A different value in every place, and each part of T used. */
	private static final String DISTINCT = "{\"simulationDays\":1,\"simulationHours\":2,\"simulationMinutes\":3,"
			+ "\"speedMultiplier\":37,\"packageGenerationInterval\":2.3,\"machinePowerMultipliers\":{"
			+ "\"SortingLine01\":0.5,\"VacuumGripper02\":0.6,\"ConveyorBelt01\":0.7,\"VacuumGripper01\":0.8,"
			+ "\"MultiProcessing01\":0.9,\"HighBay01\":2.0}}";

	private final CountingDatabase database = new CountingDatabase();
	private final RunStore store = new RunStore(database);
	private final CountingRandom random = new CountingRandom();
	private final OptimizationService service = new OptimizationService(new PastRunRepository(database), random);

	@AfterEach
	void close() {
		database.close();
	}

	private long ended(RunParameters parameters, int generated, double energy) throws SQLException {
		return SyntheticRuns.ended(store, parameters, 1_000, 600, generated, 1, energy);
	}

	/** The one prediction when everything is fixed: every candidate is then the run itself. */
	private Prediction predictionFrom(long runId) throws SQLException {
		Suggestions suggestions = service.optimize(runId, EVERYTHING).orElseThrow();
		assertEquals(1, suggestions.suggestions().values().stream().distinct().count());
		Suggestion any = suggestions.suggestions().get(Goal.MAX_PACKAGES_PER_HOUR);
		return new Prediction(any.predictedPackagesPerHour(), any.predictedEnergyPerHour(),
				any.predictedEnergyPerPackage());
	}

	@Test
	void aStoppedRunCountsOverItsConfiguredDuration() throws SQLException {
		// T = 600 min, stopped after one real second.
		long id = ended(StoredRuns.parameters(600, 2, "1.0"), 50, 700);

		assertEquals(new Prediction(5, 70, 14), predictionFrom(id));
	}

	@Test
	void everyPartOfTheDurationCounts() throws SQLException {
		// 1 d 2 h 3 min = 1563 min.
		long id = ended(RunParameters.parse(DISTINCT), 1563, 3126);

		assertEquals(new Prediction(60, 120, 2), predictionFrom(id));
	}

	@Test
	void aRunWithoutResultsCountsAsNothing() throws SQLException {
		long id = ended(StoredRuns.parameters(60, 2, "1.0"), 60, 600);
		long active = SyntheticRuns.started(store, StoredRuns.parameters(60, 2, "1.0"));

		assertEquals(new Prediction(30, 300, 10), predictionFrom(id));
		// It can also be the run the suggestions are asked for.
		assertEquals(new Prediction(30, 300, 10), predictionFrom(active));
	}

	@Test
	void aRunWithoutResultsAloneGivesZeros() throws SQLException {
		long id = SyntheticRuns.started(store, StoredRuns.parameters(60, 2, "1.0"));

		assertEquals(new Prediction(0, 0, 0), predictionFrom(id));
	}

	@Test
	void theNearestRunsAreFoundByTheStoredVectorOfEveryRun() throws SQLException {
		RunParameters parameters = RunParameters.parse(DISTINCT);
		// Five runs with the very same vector, and an older one that has two of its values the other way round.
		ended(RunParameters.parse(DISTINCT.replace("\"SortingLine01\":0.5", "\"SortingLine01\":2.0")
				.replace("\"HighBay01\":2.0", "\"HighBay01\":0.5")), 156_300, 1);
		long id = ended(parameters, 1563, 1563);
		for (int i = 0; i < 4; i++) {
			ended(parameters, 1563, 1563);
		}

		assertEquals(new Prediction(60, 60, 1), predictionFrom(id));
	}

	@Test
	void everySuggestionTakesOverDurationSpeedAndTheFixedValues() throws SQLException {
		RunParameters basis = RunParameters.parse(DISTINCT);
		long id = ended(basis, 100, 100);
		SyntheticRunFixture.insert(database, 200, 1);

		assertEquals(basis, service.optimize(id, EVERYTHING).orElseThrow().suggestions()
				.get(Goal.MIN_ENERGY_PER_PACKAGE).parameters());
		for (Machine machine : Machine.values()) {
			Suggestions suggestions = service.optimize(id, new FixedParameters(false, Set.of(machine)))
					.orElseThrow();
			List<RunParameters> suggested = new ArrayList<>();
			suggestions.suggestions().values().forEach(suggestion -> suggested.add(suggestion.parameters()));
			for (RunParameters parameters : suggested) {
				assertEquals(List.of(1, 2, 3, 37), List.of(parameters.simulationDays(), parameters.simulationHours(),
						parameters.simulationMinutes(), parameters.speedMultiplier()));
				assertEquals(basis.machinePowerMultipliers().get(machine.machineName()),
						parameters.machinePowerMultipliers().get(machine.machineName()), machine.machineName());
				assertEquals(List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
						"MultiProcessing01", "HighBay01"), List.copyOf(parameters.machinePowerMultipliers().keySet()));
			}
			assertNotEquals(basis.machinePowerMultipliers(), suggested.get(0).machinePowerMultipliers());
		}
	}

	@Test
	void aSuggestionsPredictionIsTheOneOfItsParameters() throws SQLException {
		SyntheticRunFixture.insert(database, 300, 2);
		long id = ended(StoredRuns.parameters(60, 2, "1.0"), 40, 400);

		Suggestions suggestions = service.optimize(id, NOTHING).orElseThrow();

		for (Suggestion suggestion : suggestions.suggestions().values()) {
			Predictor alone = new Predictor(List.of(suggestion.parameters().parameterVector().stream()
					.mapToInt(value -> value.movePointRight(1).intValueExact()).toArray()));
			new PastRunRepository(database).forEach(alone::add);
			assertEquals(alone.prediction(0), new Prediction(suggestion.predictedPackagesPerHour(),
					suggestion.predictedEnergyPerHour(), suggestion.predictedEnergyPerPackage()));
		}
		Suggestion fastest = suggestions.suggestions().get(Goal.MAX_PACKAGES_PER_HOUR);
		for (Suggestion other : suggestions.suggestions().values()) {
			assertTrue(fastest.predictedPackagesPerHour() >= other.predictedPackagesPerHour());
			assertTrue(suggestions.suggestions().get(Goal.MIN_ENERGY_PER_HOUR).predictedEnergyPerHour() <= other
					.predictedEnergyPerHour());
			assertTrue(suggestions.suggestions().get(Goal.MIN_ENERGY_PER_PACKAGE)
					.predictedEnergyPerPackage() <= other.predictedEnergyPerPackage());
		}
		assertEquals(7_000, random.draws);
	}

	@Test
	void makesTwoStatementsHoweverManyRunsAreStored() throws SQLException {
		long id = ended(StoredRuns.parameters(60, 2, "1.0"), 40, 400);
		for (int more : new int[] { 0, 500 }) {
			SyntheticRunFixture.insert(database, more, 3);
			database.statements.set(0);

			service.optimize(id, NOTHING).orElseThrow();

			assertEquals(2, database.statements.get(), "with " + more + " more runs");
		}
	}

	@Test
	void anUnknownRunGivesNothingAndDrawsNothing() throws SQLException {
		ended(StoredRuns.parameters(60, 2, "1.0"), 40, 400);

		assertTrue(service.optimize(999_999, NOTHING).isEmpty());
		assertEquals(0, random.draws);
	}
}
