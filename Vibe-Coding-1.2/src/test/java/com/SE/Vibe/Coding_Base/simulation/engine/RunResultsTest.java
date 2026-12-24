package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.MINUTE;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.engine;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;

import org.junit.jupiter.api.Test;

/** The run results of SRS Table 4.3 that concern packages and throughput. */
class RunResultsTest {

	@Test
	void expectedPackagesAreTDividedByGRoundedUpExactly() {
		assertEquals(15, engine(EngineParameters.of(21, 14)).results().expectedPackages());
		// Every g of Table 3.2 with every T up to two days, against decimal arithmetic.
		for (int tenths = 10; tenths <= 50; tenths++) {
			BigDecimal g = BigDecimal.valueOf(tenths, 1);
			for (int minutes = 1; minutes <= 2_880; minutes++) {
				long expected = BigDecimal.valueOf(minutes).divide(g, 0, RoundingMode.CEILING).longValueExact();
				assertEquals(expected, engine(EngineParameters.of(minutes, tenths)).results().expectedPackages(),
						"T " + minutes + ", g " + g);
			}
		}
	}

	@Test
	void estimatesAreRoundedDownAndRealValuesAreNot() {
		SimulationEngine engine = engine(EngineParameters.of(7, 30));
		engine.advanceTo(7 * MINUTE);

		RunResults results = engine.results();

		assertEquals(3, results.expectedPackages());
		assertEquals(25, results.estimatedThroughput(), "3 in 7 minutes is 25.7 an hour");
		assertEquals(2, results.estimatedTimePerPackage(), "7 minutes for 3 is 2.33");
		assertEquals(results.generatedPackages() * 60.0 / 7, results.realThroughput());
		assertEquals(7.0 / results.generatedPackages(), results.realTimePerPackage());
	}

	@Test
	void aStoppedRunStillUsesTheConfiguredDuration() {
		SimulationEngine engine = engine(EngineParameters.of(60, 50));
		engine.stop(10 * MINUTE);

		RunResults results = engine.results();

		assertEquals(12, results.expectedPackages());
		assertEquals(2, results.generatedPackages());
		assertEquals(12, results.estimatedThroughput());
		assertEquals(2.0, results.realThroughput(), "2 packages by the 60 minutes configured, not the 10 run");
		assertEquals(5, results.estimatedTimePerPackage());
		assertEquals(30.0, results.realTimePerPackage());
	}

	@Test
	void packagesPerHourIncludeAnHourWithoutOneAndEndWithTheLatestPackagesHour() {
		// One package every 130 minutes: at 0, 130 and 260.
		SimulationEngine engine = engine(EngineParameters.of(600, 1_300));

		engine.advanceTo(299 * MINUTE);

		assertEquals(List.of(1, 0, 1, 0, 1), engine.results().packagesPerHour());
	}

	@Test
	void aPackageCreatedOnAnHourBelongsToTheNewHour() {
		SimulationEngine engine = engine(EngineParameters.of(180, 600));

		engine.advanceTo(60 * MINUTE);

		assertEquals(List.of(1, 1), engine.results().packagesPerHour());
	}

	@Test
	void coloursAreCountedOverAllGeneratedPackages() {
		SimulationEngine engine = new SimulationEngine(EngineParameters.of(40, 50), new Engines.CyclingRandom());
		assertEquals(Map.of(PackageColor.RED, 1, PackageColor.BLUE, 0, PackageColor.WHITE, 0),
				engine.results().packagesPerColour());

		engine.advanceTo(40 * MINUTE);

		assertEquals(8, engine.results().generatedPackages());
		assertEquals(Map.of(PackageColor.RED, 3, PackageColor.BLUE, 3, PackageColor.WHITE, 2),
				engine.results().packagesPerColour());
	}

	@Test
	void theAverageLeadTimeCoversTheCompletedPackagesAndIsEmptyWithoutOne() {
		SimulationEngine engine = engine(EngineParameters.of(60, 10));
		engine.advanceTo(2 * MINUTE);
		assertTrue(engine.results().averageLeadTimeSeconds().isEmpty());

		engine.advanceTo(30 * MINUTE);

		List<PackageView> completed = engine.packages().stream().filter(PackageView::isCompleted).toList();
		assertTrue(completed.size() > 3 && completed.size() < engine.packages().size());
		double mean = completed.stream()
				.mapToDouble(p -> (p.completedAtMicros() - p.createdAtMicros()) / 1e6).average().orElseThrow();
		assertEquals(mean, engine.results().averageLeadTimeSeconds().orElseThrow(), 1e-9);
		assertEquals(completed.size(), engine.results().completedPackages());
	}

	@Test
	void processedStepsCountWhatEachMachineReceived() {
		SimulationEngine engine = engine(EngineParameters.of(30, 12));
		engine.advanceTo(30 * MINUTE);

		List<PackageView> packages = engine.packages();
		Map<Machine, Integer> steps = engine.results().processedSteps();

		assertEquals(packages.size(), steps.get(Machine.SORTING_LINE_01), "by creation");
		assertEquals(reached(packages, 1), steps.get(Machine.VACUUM_GRIPPER_02));
		assertEquals(reached(packages, 2), steps.get(Machine.CONVEYOR_BELT_01));
		assertEquals(reached(packages, 3) + reached(packages, 5), steps.get(Machine.VACUUM_GRIPPER_01), "twice");
		assertEquals(reached(packages, 4), steps.get(Machine.MULTI_PROCESSING_01));
		assertEquals(reached(packages, 6), steps.get(Machine.HIGH_BAY_01));
		assertEquals(List.of(Machine.values()), List.copyOf(steps.keySet()));
		assertEquals(List.of(Machine.values()), List.copyOf(engine.results().energyPerMachine().keySet()));
	}

	@Test
	void resultsCannotBeChangedAndDoNotChangeLater() {
		SimulationEngine engine = engine(EngineParameters.of(30, 12));
		engine.advanceTo(10 * MINUTE);
		RunResults early = engine.results();
		String text = early.toString();

		engine.advanceTo(30 * MINUTE);

		assertEquals(text, early.toString());
		assertThrows(UnsupportedOperationException.class, () -> early.packagesPerHour().add(1));
		assertThrows(UnsupportedOperationException.class, () -> early.minuteEnergy().clear());
		assertThrows(UnsupportedOperationException.class,
				() -> early.energyPerMachine().put(Machine.HIGH_BAY_01, 0.0));
		assertThrows(UnsupportedOperationException.class, () -> early.processedSteps().clear());
		assertThrows(UnsupportedOperationException.class, () -> early.packagesPerColour().clear());
	}

	@Test
	void progressGivesTheSameFiguresAsTheResultsAllThroughARunWithOverheating() {
		SimulationEngine engine = engine(EngineParameters.of(600, 10));
		for (long time = 0; time <= 600 * MINUTE; time += 97 * 1_000_000L) {
			engine.advanceTo(time);
			assertAgree(engine);
		}
		engine.advanceTo(600 * MINUTE);
		assertAgree(engine);
		assertTrue(engine.progress().ended() && engine.progress().overheatingEvents() > 10);

		SimulationEngine stopped = engine(EngineParameters.of(60, 30));
		stopped.stop(5 * MINUTE);
		assertAgree(stopped);
		assertEquals(new Progress(5 * MINUTE, true, 20, 2, 1, 0), stopped.progress());
	}

	private static void assertAgree(SimulationEngine engine) {
		RunResults results = engine.results();
		assertEquals(new Progress(engine.timeMicros(), engine.isEnded(), results.expectedPackages(),
				results.generatedPackages(), results.completedPackages(),
				results.overheatingCounter().values().stream().mapToInt(Integer::intValue).sum()), engine.progress());
	}

	private static int reached(List<PackageView> packages, int position) {
		return (int) packages.stream().filter(p -> p.pathPosition() >= position).count();
	}
}
