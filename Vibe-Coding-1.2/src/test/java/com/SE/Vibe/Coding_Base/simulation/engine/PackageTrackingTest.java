package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.MINUTE;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.SECOND;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.engine;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Map;
import java.util.OptionalDouble;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;

import org.junit.jupiter.api.Test;

/** What the package tracking is made of: the latest packages, their places, and figures over all of them. */
class PackageTrackingTest {

	@Test
	void thePathIsTheSourceOfTheFirstEdgeAndThenTheTargetOfEach() {
		List<Machine> expected = new ArrayList<>();
		expected.add(TransferEdge.E1.source());
		Arrays.stream(TransferEdge.values()).forEach(edge -> expected.add(edge.target()));

		assertEquals(expected, PackagePath.MACHINES);
		assertEquals(7, PackagePath.MACHINES.size());
		assertEquals(2, Collections.frequency(PackagePath.MACHINES, Machine.VACUUM_GRIPPER_01));
	}

	/** One package at the instants at which it reaches each place: see SimulationEngineTest. */
	@Test
	void aPackageHasTheMachineAndTheProgressOfItsPlaceWithBothVisitsToVacuumGripper01() {
		SimulationEngine engine = engine(EngineParameters.of(5, 50));
		long[] arrivesAtMillis = { 0, 17_280, 33_280, 42_280, 47_280, 135_280, 141_280 };
		Machine[] machines = { Machine.SORTING_LINE_01, Machine.VACUUM_GRIPPER_02, Machine.CONVEYOR_BELT_01,
				Machine.VACUUM_GRIPPER_01, Machine.MULTI_PROCESSING_01, Machine.VACUUM_GRIPPER_01,
				Machine.HIGH_BAY_01 };
		double[] percent = { 0, 14.2857, 28.5714, 42.8571, 57.1429, 71.4286, 85.7143 };

		for (int place = 0; place < arrivesAtMillis.length; place++) {
			engine.advanceTo(arrivesAtMillis[place] * 1_000);
			PackageView only = engine.tracking(100).latest().get(0);
			assertEquals(machines[place], only.currentMachine(), "at " + arrivesAtMillis[place]);
			assertEquals(percent[place], only.progressPercent(), 1e-4, "at " + arrivesAtMillis[place]);
		}

		engine.advanceTo(173_280_000);
		PackageView stored = engine.tracking(100).latest().get(0);
		assertNull(stored.currentMachine(), "a completed package is at no machine");
		assertEquals(100.0, stored.progressPercent());
	}

	@Test
	void onlyTheLatestPackagesAreListedNewestFirst() {
		SimulationEngine engine = engine(EngineParameters.of(600, 10));
		assertEquals(List.of(0), ids(engine.tracking(100)));

		engine.advanceTo(600 * MINUTE);

		int generated = engine.progress().generatedPackages();
		assertTrue(generated > 100, "only " + generated);
		PackageTracking tracking = engine.tracking(SimulationConstants.MAX_PACKETS);
		assertEquals(100, SimulationConstants.MAX_PACKETS);
		List<Integer> expected = new ArrayList<>();
		for (int id = generated - 1; id >= generated - 100; id--) {
			expected.add(id);
		}
		assertEquals(expected, ids(tracking));
		assertEquals(List.of(generated - 1, generated - 2, generated - 3), ids(engine.tracking(3)));
		assertEquals(List.of(), ids(engine.tracking(0)));
		assertThrows(UnsupportedOperationException.class, () -> tracking.latest().clear());
	}

	/** The figures are kept as running totals; the results work them out from every package. They must agree. */
	@Test
	void theFiguresCoverAllPackagesAndAgreeWithTheResultsAllThroughARun() {
		SimulationEngine engine = engine(EngineParameters.of(600, 10).withSpeed(Machine.HIGH_BAY_01, 7));
		boolean sawNoCompletion = false;
		for (long time = 0; time <= 600 * MINUTE; time += 13 * SECOND) {
			engine.advanceTo(time);
			PackageTracking tracking = engine.tracking(100);
			RunResults results = engine.results();
			assertEquals(results.packagesPerColour(), tracking.packagesPerColour(), "at " + time);
			assertEquals(results.averageLeadTimeSeconds(), tracking.averageLeadTimeSeconds(), "at " + time);
			assertEquals(results.realThroughput(), tracking.realThroughput(), "at " + time);
			assertEquals(engine.progress().generatedPackages(),
					tracking.packagesPerColour().values().stream().mapToInt(Integer::intValue).sum(), "at " + time);
			sawNoCompletion |= tracking.averageLeadTimeSeconds().equals(OptionalDouble.empty());
		}
		assertTrue(sawNoCompletion);
		assertTrue(engine.progress().generatedPackages() > 150, "to cover packages beyond the list");
		engine.stop(600 * MINUTE);
		assertEquals(engine.results().packagesPerColour(), engine.tracking(100).packagesPerColour());
	}

	@Test
	void theThroughputIsOverTheWholeConfiguredDurationAndEveryColourIsCounted() {
		SimulationEngine engine = new SimulationEngine(EngineParameters.of(600, 50), new Engines.CyclingRandom());

		PackageTracking start = engine.tracking(100);

		assertEquals(Map.of(PackageColor.RED, 1, PackageColor.BLUE, 0, PackageColor.WHITE, 0),
				start.packagesPerColour());
		// 1 package in 600 min.
		assertEquals(0.1, start.realThroughput(), 1e-12);
		assertEquals(OptionalDouble.empty(), start.averageLeadTimeSeconds());
	}

	private static List<Integer> ids(PackageTracking tracking) {
		return tracking.latest().stream().map(PackageView::id).toList();
	}
}
