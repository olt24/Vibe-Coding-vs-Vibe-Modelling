package com.SE.Vibe.Coding_Base.analysis;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.lang.reflect.InvocationTargetException;
import java.lang.reflect.Proxy;
import java.math.BigDecimal;
import java.sql.Connection;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.atomic.AtomicInteger;
import java.util.stream.LongStream;

import com.SE.Vibe.Coding_Base.config.DatabaseProperties;
import com.SE.Vibe.Coding_Base.persistence.Database;
import com.SE.Vibe.Coding_Base.simulation.engine.PackageView;
import com.SE.Vibe.Coding_Base.simulation.engine.RunResults;
import com.SE.Vibe.Coding_Base.simulation.engine.SimulationEngine;
import com.SE.Vibe.Coding_Base.simulation.run.StoredRuns;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.simulation.run.FakeRunClock;
import com.SE.Vibe.Coding_Base.simulation.run.RunParameters;
import com.SE.Vibe.Coding_Base.simulation.run.RunService;
import com.SE.Vibe.Coding_Base.simulation.run.RunState;
import com.SE.Vibe.Coding_Base.simulation.run.RunStore;
import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

/** Reading stored runs from a real database. */
class RunReaderTest {

	/** Counts the statements prepared on any of its connections. */
	private static final class CountingDatabase extends Database {

		final AtomicInteger statements = new AtomicInteger();

		CountingDatabase() {
			super(new DatabaseProperties("jdbc:h2:mem:reader-" + System.nanoTime() + ";DB_CLOSE_DELAY=-1", "sa", ""));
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

	private final CountingDatabase database = new CountingDatabase();
	private final RunStore store = new RunStore(database);
	private RunService service;

	@AfterEach
	void close() {
		if (service != null) {
			service.close();
		}
		database.close();
	}

	/** A reader whose run service starts now: runs stored without an end before this are interrupted. */
	private RunReader reader() {
		service = new RunService(store, new FakeRunClock(), new Random(1));
		return new RunReader(database, service);
	}

	@Test
	void pagesGoFromTheNewestRunToTheOldest() throws SQLException {
		List<Long> ids = new ArrayList<>();
		for (int i = 0; i < 120; i++) {
			ids.add(SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 1_000, 150, 150, 60, 800));
		}
		RunReader reader = reader();

		List<Long> read = new ArrayList<>();
		for (int page = 0; page < 3; page++) {
			RunPage result = reader.page(page, 50);
			assertEquals(120, result.total());
			assertEquals(List.of(page, 50), List.of(result.page(), result.size()));
			assertEquals(page < 2 ? 50 : 20, result.runs().size());
			result.runs().forEach(run -> read.add(run.id()));
		}

		java.util.Collections.reverse(ids);
		assertEquals(ids, read);
		assertEquals(List.of(), reader.page(3, 50).runs());
		assertEquals(120, reader.page(3, 50).total());
		assertEquals(List.of(), reader.page(Integer.MAX_VALUE, 100).runs());
		assertEquals(ids.subList(7, 14), reader.page(1, 7).runs().stream().map(RunSummary::id).toList());
	}

	@Test
	void aSummaryHoldsTheRunAndCountsTheMachinesWithAnotherSpeed() throws SQLException {
		long none = SyntheticRuns.ended(store, SyntheticRuns.parameters(20, "3.5"), 450_000, 43, 40, 16, 800);
		long two = SyntheticRuns.ended(store,
				SyntheticRuns.parameters(500, "1.0", "SortingLine01", "0.5", "HighBay01", "2.0"), 1, 150, 150, 60, 1);
		List<String> all = new ArrayList<>();
		for (Machine machine : Machine.values()) {
			all.add(machine.machineName());
			all.add("1.1");
		}
		long six = SyntheticRuns.ended(store, SyntheticRuns.parameters(1, "5.0", all.toArray(String[]::new)), 1, 1, 1,
				1, 1);
		// Written without the decimal, which is the same value.
		long same = SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1", "VacuumGripper01", "1"), 1, 1, 1, 1, 1);

		List<RunSummary> runs = reader().page(0, 50).runs();

		assertEquals(List.of(same, six, two, none), runs.stream().map(RunSummary::id).toList());
		assertEquals(List.of(0, 6, 2, 0), runs.stream().map(RunSummary::adjustedMachines).toList());
		RunSummary oldest = runs.get(3);
		assertEquals(new RunSummary(none, "Run " + none, RunState.ENDED, SyntheticRuns.START, 450_000L, 20,
				new BigDecimal("3.5"), 0), oldest);
	}

	@Test
	void theRecentRunsAreTheThreeNewestWithTheDifferenceBetweenGeneratedAndExpected() throws SQLException {
		SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 1_000, 100, 100, 40, 500);
		long fewer = SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 4_500_000, 150, 147, 58.8, 812.5);
		long more = SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 2_000, 2, 3, 1.2, 20.26);
		long equal = SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 3_000, 40, 40, 16, 100);

		List<RecentRun> recent = reader().recent();

		assertEquals(List.of(equal, more, fewer), recent.stream().map(RecentRun::id).toList(), "not the oldest");
		assertEquals(List.of(0.0, 50.0, -2.0), recent.stream().map(RecentRun::differencePercent).toList());
		assertEquals(new RecentRun(fewer, "Run " + fewer, RunState.ENDED, SyntheticRuns.START, 4_500_000L, 58.8,
				812.5, 150L, 147, -2.0), recent.get(2));
	}

	@Test
	void aRunWithoutResultsHasNoFigures() throws SQLException {
		long left = SyntheticRuns.started(store, SyntheticRuns.parameters(2, "1.0"));
		RunReader reader = reader();
		long going = service.start(SyntheticRuns.parameters(2, "1.0"));

		List<RecentRun> recent = reader.recent();

		assertEquals(new RecentRun(going, "Run " + going, RunState.ACTIVE, recent.get(0).timeCreated(), null, null,
				null, null, null, null), recent.get(0));
		assertEquals(new RecentRun(left, "Run " + left, RunState.INTERRUPTED, SyntheticRuns.START, null, null, null,
				null, null, null), recent.get(1));
		List<RunSummary> listed = reader.page(0, 50).runs();
		assertEquals(List.of(RunState.ACTIVE, RunState.INTERRUPTED), listed.stream().map(RunSummary::state).toList());
		assertNull(listed.get(0).durationMillis());
		RunDetails details = reader.find(left).orElseThrow();
		assertEquals(RunState.INTERRUPTED, details.state());
		assertNull(details.timeEnded());
		assertNull(details.durationMillis());
	}

	@Test
	void fewerRunsThanThreeOrNoneAreGivenAsTheyAre() throws SQLException {
		RunReader reader = reader();
		assertEquals(List.of(), reader.recent());
		assertEquals(new RunPage(0, 0, 50, List.of()), reader.page(0, 50));
		assertTrue(reader.find(1).isEmpty());

		SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 1, 1, 1, 1, 1);
		SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 1, 1, 1, 1, 1);

		assertEquals(2, reader.recent().size());
	}

	@Test
	void oneRunIsReadWithItsParametersAsTheyWereGiven() throws SQLException {
		RunParameters given = SyntheticRuns.parameters(37, "2.3", "ConveyorBelt01", "0.7", "HighBay01", "2");
		long id = SyntheticRuns.ended(store, given, 123, 5, 5, 2, 3);

		RunDetails run = reader().find(id).orElseThrow();

		assertEquals(given, run.parameters());
		// In process order, and each with one decimal.
		assertEquals(LongStream.range(0, 6).mapToObj(i -> Machine.values()[(int) i].machineName()).toList(),
				List.copyOf(run.parameters().machinePowerMultipliers().keySet()));
		assertEquals(new BigDecimal("2.0"), run.parameters().machinePowerMultipliers().get("HighBay01"));
		assertEquals(SyntheticRuns.START.plusMillis(123), run.timeEnded());
		assertEquals(123L, run.durationMillis());
		assertEquals("Run " + id, run.name());
	}

	/** No query per run: reading many costs the same statements as reading one. */
	@Test
	void theNumberOfStatementsDoesNotGrowWithTheNumberOfRuns() throws SQLException {
		long first = SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 1, 1, 1, 1, 1);
		RunReader reader = reader();
		List<Integer> withOne = statementsOfEachRead(reader, first);
		for (int i = 0; i < 60; i++) {
			SyntheticRuns.ended(store, SyntheticRuns.parameters(2, "1.0"), 1, 1, 1, 1, 1);
		}

		assertEquals(withOne, statementsOfEachRead(reader, first));
		// The run, its packages added up, and its machines.
		assertEquals(List.of(2, 1, 3), withOne);
	}

	@Test
	void aRunWithoutResultsIsReadWithOneQuery() throws SQLException {
		long left = SyntheticRuns.started(store, SyntheticRuns.parameters(2, "1.0"));
		RunReader reader = reader();

		database.statements.set(0);
		assertNull(reader.find(left).orElseThrow().results());

		assertEquals(1, database.statements.get());
	}

	// ---- Results ----------------------------------------------------------------

	/** AC-4: what a real simulation gives must come back from the database unchanged, computed figures too. */
	@Test
	void everyResultOfAStoredSimulationIsReadAsTheSimulationGaveIt() throws SQLException {
		assertReadAsSimulated(RunParameters.parse(StoredRuns.json(60, 60, "1.5")), 60 * 60_000_000L, false);
	}

	@Test
	void theResultsOfAStoppedRunAreReadAsTheyWereAtTheStop() throws SQLException {
		AnalysedResults results = assertReadAsSimulated(RunParameters.parse(StoredRuns.json(600, 1, "1.0")),
				5_430 * 1_000_000L, true);

		// Stopped after 90.5 min: two hours and 91 minutes of energy, and throughput over all 600 min.
		assertEquals(2, results.hourlyEnergy().size());
		assertEquals(91, results.minuteEnergy().size());
		assertEquals(results.generatedPackages() * 60.0 / 600, results.realThroughput(), 1e-12);
		assertEquals(600.0 / results.generatedPackages(), results.realTimePerPackage(), 1e-12);
	}

	@Test
	void aRunLongerThan300MinutesHasTheLatest300MinutesAndEveryHour() throws SQLException {
		AnalysedResults results = assertReadAsSimulated(RunParameters.parse(StoredRuns.json(900, 500, "2.0")),
				900 * 60_000_000L, false);

		assertEquals(15, results.hourlyEnergy().size());
		assertEquals(300, results.minuteEnergy().size());
	}

	private AnalysedResults assertReadAsSimulated(RunParameters parameters, long untilMicros, boolean stop)
			throws SQLException {
		SimulationEngine engine = new SimulationEngine(parameters.toEngineParameters(), new Random(7));
		if (stop) {
			engine.stop(untilMicros);
		}
		else {
			engine.advanceTo(untilMicros);
		}
		RunResults simulated = engine.results();
		long id = store.create(parameters, SyntheticRuns.START);
		store.finish(id, SyntheticRuns.START.plusSeconds(60), 60_000, simulated, engine.packages());

		AnalysedResults read = reader().find(id).orElseThrow().results();

		assertEquals(simulated.expectedPackages(), read.expectedPackages());
		assertEquals(simulated.generatedPackages(), read.generatedPackages());
		assertEquals(simulated.completedPackages(), read.completedPackages());
		assertEquals(simulated.estimatedThroughput(), read.estimatedThroughput());
		assertEquals(simulated.realThroughput(), read.realThroughput());
		assertEquals(simulated.estimatedTimePerPackage(), read.estimatedTimePerPackage());
		assertEquals(simulated.realTimePerPackage(), read.realTimePerPackage());
		assertEquals(simulated.packagesPerHour(), read.packagesPerHour());
		assertEquals(simulated.packagesPerColour(), read.packagesPerColour());
		assertEquals(simulated.averageLeadTimeSeconds().getAsDouble(), read.averageLeadTimeSeconds());
		assertEquals(simulated.totalEnergy(), read.totalEnergy());
		assertEquals(simulated.energyPerPackage(), read.energyPerPackage());
		assertEquals(simulated.hourlyEnergy(), read.hourlyEnergy());
		assertEquals(simulated.minuteEnergy(), read.minuteEnergy());
		assertEquals(Arrays.stream(Machine.values()).map(Machine::machineName).toList(),
				read.machines().stream().map(MachineAnalysis::machineName).toList());
		for (Machine machine : Machine.values()) {
			MachineAnalysis of = read.machines().get(machine.ordinal());
			assertEquals(simulated.energyPerMachine().get(machine), of.energy());
			assertEquals(simulated.overheatingCounter().get(machine), of.overheatingEvents());
			assertEquals(simulated.processedSteps().get(machine), of.processedPackages());
			assertEquals(of.energy() / simulated.totalEnergy() * 100, of.energyShare(), 1e-9);
			assertEquals(of.energy() / simulated.generatedPackages(), of.energyPerPackage(), 1e-12);
		}
		assertEquals(100, read.machines().stream().mapToDouble(MachineAnalysis::energyShare).sum(), 1e-9);
		return read;
	}

	@Test
	void completedPackagesColoursAndLeadTimeAreComputedFromTheStoredPackages() throws SQLException {
		long id = SyntheticRuns.endedWith(store, List.of(
				new PackageView(0, PackageColor.RED, 0, 100_000_000L, 6),
				new PackageView(1, PackageColor.RED, 60_000_000L, 260_000_000L, 6),
				new PackageView(2, PackageColor.WHITE, 120_000_000L, null, 3)),
				3, new double[] { 10, 20, 30, 40, 50, 150 }, new int[6]);
		// Another run's packages must not be counted.
		SyntheticRuns.endedWith(store, List.of(new PackageView(0, PackageColor.BLUE, 0, 5L, 6)), 1, new double[6],
				new int[6]);

		AnalysedResults results = reader().find(id).orElseThrow().results();

		assertEquals(2, results.completedPackages());
		assertEquals(150.0, results.averageLeadTimeSeconds());
		assertEquals(Map.of(PackageColor.RED, 2, PackageColor.BLUE, 0, PackageColor.WHITE, 1),
				results.packagesPerColour());
		assertEquals(List.of(PackageColor.values()), List.copyOf(results.packagesPerColour().keySet()));
		assertEquals(100.0, results.energyPerPackage(), "300 Wh over 3 packages");
		assertEquals(50.0, results.machines().get(5).energyShare());
		assertEquals(50.0, results.machines().get(5).energyPerPackage());
	}

	@Test
	void withoutACompletedPackageThereIsNoLeadTime() throws SQLException {
		long id = SyntheticRuns.endedWith(store, List.of(new PackageView(0, PackageColor.BLUE, 0, null, 0)), 1,
				new double[] { 1, 1, 1, 1, 1, 1 }, new int[6]);

		AnalysedResults results = reader().find(id).orElseThrow().results();

		assertEquals(0, results.completedPackages());
		assertNull(results.averageLeadTimeSeconds());
	}

	@Test
	void namesTheMachineOrEveryTiedMachineWithTheMostOverheatingEvents() throws SQLException {
		long one = SyntheticRuns.endedWith(store, List.of(), 1, new double[6], new int[] { 0, 0, 0, 2, 0, 0 });
		long leading = SyntheticRuns.endedWith(store, List.of(), 1, new double[6], new int[] { 1, 0, 3, 2, 0, 1 });
		long tied = SyntheticRuns.endedWith(store, List.of(), 1, new double[6], new int[] { 0, 4, 1, 0, 4, 4 });
		long all = SyntheticRuns.endedWith(store, List.of(), 1, new double[6], new int[] { 1, 1, 1, 1, 1, 1 });
		long none = SyntheticRuns.endedWith(store, List.of(), 1, new double[6], new int[6]);
		RunReader reader = reader();

		assertEquals(List.of("VacuumGripper01"), reader.find(one).orElseThrow().results().mostOverheated());
		assertEquals(List.of("ConveyorBelt01"), reader.find(leading).orElseThrow().results().mostOverheated());
		assertEquals(List.of("VacuumGripper02", "MultiProcessing01", "HighBay01"),
				reader.find(tied).orElseThrow().results().mostOverheated(), "in process order");
		assertEquals(6, reader.find(all).orElseThrow().results().mostOverheated().size());
		assertEquals(List.of(), reader.find(none).orElseThrow().results().mostOverheated());
	}

	@Test
	void aFigureWithNothingToDivideByIsZero() throws SQLException {
		long noEnergy = SyntheticRuns.endedWith(store, List.of(), 5, new double[6], new int[6]);
		long noPackages = SyntheticRuns.endedWith(store, List.of(), 0, new double[] { 1, 1, 1, 1, 1, 1 }, new int[6]);
		RunReader reader = reader();

		AnalysedResults without = reader.find(noEnergy).orElseThrow().results();
		assertTrue(without.machines().stream().allMatch(m -> m.energyShare() == 0 && m.energyPerPackage() == 0));
		assertEquals(0.0, without.energyPerPackage());
		AnalysedResults empty = reader.find(noPackages).orElseThrow().results();
		assertEquals(0.0, empty.energyPerPackage());
		assertTrue(empty.machines().stream().allMatch(m -> m.energyPerPackage() == 0 && m.energyShare() > 16));
	}

	private List<Integer> statementsOfEachRead(RunReader reader, long id) throws SQLException {
		List<Integer> counts = new ArrayList<>();
		database.statements.set(0);
		reader.page(0, 100);
		counts.add(database.statements.getAndSet(0));
		reader.recent();
		counts.add(database.statements.getAndSet(0));
		reader.find(id);
		counts.add(database.statements.getAndSet(0));
		return counts;
	}
}
