package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.MINUTE;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.SECOND;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.engine;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.Test;

/** Energy per machine (MOD-7) and over time (PLAN.md I-17). */
class EnergyTest {

	/** Far below anything the model produces: it only allows for adding up doubles. */
	private static final double ROUNDING = 1e-9;

	@Test
	void eachMachineUses120WInActivitiesAnd24WWhileWaiting() {
		SimulationEngine engine = engine(EngineParameters.of(5, 50));

		engine.advanceTo(5 * MINUTE);

		// Seconds in activities, from the one package's way through the line, in process order:
		// Running; P1toP2, P2toP3, P3toP4, P4toP2; Running; seven activities; Running; two of 32 s.
		double[] active = { 5.28, 12 + 16 + 2 + 3, 3.68, 7 + 5 + 5 + 3 + 15 + 6 + 3, 33, 32 + 32 };
		double sum = 0;
		for (Machine machine : Machine.values()) {
			double expected = (24 * 300 + (120 - 24) * active[machine.ordinal()]) / 3600;
			assertEquals(expected, engine.results().energyPerMachine().get(machine), ROUNDING,
					machine.machineName());
			sum += expected;
		}
		assertEquals(sum, engine.results().totalEnergy(), ROUNDING);
		assertEquals(sum, engine.results().energyPerPackage(), ROUNDING, "one package was generated");
	}

	@Test
	void energyCountsUpToTheTimeReachedAlsoBetweenEvents() {
		SimulationEngine engine = engine(EngineParameters.of(5, 50));

		engine.advanceTo(2 * SECOND);

		// SortingLine01 is running, the other five wait.
		assertEquals(120 * 2 / 3600.0, engine.results().energyPerMachine().get(Machine.SORTING_LINE_01), ROUNDING);
		assertEquals(24 * 2 / 3600.0, engine.results().energyPerMachine().get(Machine.HIGH_BAY_01), ROUNDING);
		assertEquals((120 + 5 * 24) * 2 / 3600.0, engine.results().totalEnergy(), ROUNDING);
	}

	@Test
	void aRunStoppedAfter90AndAHalfMinutesHasTwoHourAnd91MinuteEntries() {
		SimulationEngine engine = engine(EngineParameters.of(150, 15));

		engine.stop(90 * MINUTE + 30 * SECOND);

		RunResults results = engine.results();
		assertEquals(2, results.hourlyEnergy().size());
		assertEquals(91, results.minuteEnergy().size());
		assertEquals(results.totalEnergy(), sum(results.hourlyEnergy()), ROUNDING);
		assertEquals(results.totalEnergy(), sum(results.minuteEnergy()), ROUNDING);
		assertEntriesMatchTheTotals(EngineParameters.of(150, 15), 90 * MINUTE + 30 * SECOND, results);
	}

	@Test
	void anEndOnABoundaryAddsNoEmptyEntry() {
		// A package every 5 minutes: no machine overheats, so each uses at least its waiting power.
		SimulationEngine engine = engine(EngineParameters.of(120, 50));

		engine.advanceTo(120 * MINUTE);
		assertTrue(engine.results().overheatingCounter().values().stream().allMatch(count -> count == 0));

		assertEquals(2, engine.results().hourlyEnergy().size());
		assertEquals(120, engine.results().minuteEnergy().size());
		assertTrue(engine.results().minuteEnergy().stream().allMatch(wattHours -> wattHours >= 6 * 24 / 60.0));
	}

	@Test
	void aPartialIntervalAppearsWhileTheRunGoesOn() {
		SimulationEngine engine = engine(EngineParameters.of(150, 15));
		assertTrue(engine.results().minuteEnergy().isEmpty());

		engine.advanceTo(90 * SECOND);

		assertEquals(2, engine.results().minuteEnergy().size());
		assertEquals(1, engine.results().hourlyEnergy().size());
		assertEquals(engine.results().totalEnergy(), sum(engine.results().minuteEnergy()), ROUNDING);
	}

	@Test
	void minutesAreKeptForTheLatest300AndHoursForTheWholeRun() {
		EngineParameters parameters = EngineParameters.of(600, 13).withSpeed(Machine.VACUUM_GRIPPER_01, 17);
		SimulationEngine engine = engine(parameters);

		engine.advanceTo(600 * MINUTE);

		RunResults results = engine.results();
		assertEquals(300, results.minuteEnergy().size());
		assertEquals(10, results.hourlyEnergy().size());
		assertEquals(results.totalEnergy(), sum(results.hourlyEnergy()), ROUNDING);
		assertEntriesMatchTheTotals(parameters, 600 * MINUTE, results);
	}

	/**
	 * Every entry is the energy used within its interval, not a running sum: a second run, read at each
	 * minute and hour boundary, gives the same differences.
	 */
	private static void assertEntriesMatchTheTotals(EngineParameters parameters, long end, RunResults results) {
		assertIntervals(parameters, end, MINUTE, results.minuteEnergy());
		assertIntervals(parameters, end, 60 * MINUTE, results.hourlyEnergy());
	}

	private static void assertIntervals(EngineParameters parameters, long end, long length, List<Double> entries) {
		SimulationEngine engine = engine(parameters);
		List<Double> differences = new ArrayList<>();
		double before = 0;
		for (long from = 0; from < end; from += length) {
			engine.advanceTo(Math.min(from + length, end));
			double total = engine.results().totalEnergy();
			differences.add(total - before);
			before = total;
		}
		// Only the latest ones may be kept.
		List<Double> latest = differences.subList(differences.size() - entries.size(), differences.size());
		for (int i = 0; i < entries.size(); i++) {
			assertEquals(latest.get(i), entries.get(i), ROUNDING, "entry " + i + " of length " + length);
		}
	}

	private static double sum(List<Double> values) {
		return values.stream().mapToDouble(Double::doubleValue).sum();
	}
}
