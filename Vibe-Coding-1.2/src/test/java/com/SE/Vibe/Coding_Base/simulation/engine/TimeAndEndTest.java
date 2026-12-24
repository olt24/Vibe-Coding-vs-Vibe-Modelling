package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.MINUTE;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.SECOND;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.engine;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;

import org.junit.jupiter.api.Test;

/** Advancing, stopping and the end of a run (MOD-10, PLAN.md I-11). */
class TimeAndEndTest {

	/** With T = 5 min and g = 5 the one package is completed at this time. */
	private static final long COMPLETION = 173_280_000;

	@Test
	void advancingIncludesWhatIsDueAtThatTime() {
		SimulationEngine engine = engine(EngineParameters.of(5, 50));

		engine.advanceTo(COMPLETION - 1);
		assertEquals(0, engine.results().completedPackages());
		engine.advanceTo(COMPLETION);

		assertEquals(1, engine.results().completedPackages());
		assertEquals(COMPLETION, engine.timeMicros());
		assertFalse(engine.isEnded());
	}

	@Test
	void stoppingAtTheTimeOfAnEventLeavesItOut() {
		SimulationEngine engine = engine(EngineParameters.of(5, 50));

		engine.stop(COMPLETION);

		assertTrue(engine.isEnded());
		assertEquals(COMPLETION, engine.timeMicros());
		assertEquals(0, engine.results().completedPackages());
		assertEquals("StoringPacket", engine.machine(com.SE.Vibe.Coding_Base.twin.Machine.HIGH_BAY_01).stateName());
		assertFalse(engine.packages().get(0).isCompleted());

		SimulationEngine oneLater = engine(EngineParameters.of(5, 50));
		oneLater.stop(COMPLETION + 1);
		assertEquals(1, oneLater.results().completedPackages());
	}

	@Test
	void nothingHappensAtExactlyTheConfiguredDuration() {
		// g = 1: the second package is due exactly at T = 1 min, when SortingLine01 is empty.
		for (long to : new long[] { MINUTE, 61 * MINUTE, Long.MAX_VALUE }) {
			SimulationEngine engine = engine(EngineParameters.of(1, 10));

			engine.advanceTo(to);

			assertTrue(engine.isEnded());
			assertEquals(MINUTE, engine.timeMicros());
			assertEquals(1, engine.packages().size(), "advanced to " + to);
		}
		SimulationEngine longer = engine(EngineParameters.of(2, 10));
		longer.advanceTo(MINUTE);
		assertEquals(2, longer.packages().size(), "the same package, due before the end, is created");
	}

	@Test
	void theRunEndsWhenTimeReachesTheDurationAndNotBefore() {
		SimulationEngine engine = engine(EngineParameters.of(5, 50));
		engine.advanceTo(5 * MINUTE - 1);
		assertFalse(engine.isEnded());

		engine.advanceTo(5 * MINUTE);

		assertTrue(engine.isEnded());
	}

	@Test
	void aStopBeyondTheDurationEndsAtTheDuration() {
		SimulationEngine engine = engine(EngineParameters.of(5, 50));

		engine.stop(60 * MINUTE);

		assertEquals(5 * MINUTE, engine.timeMicros());
		assertEquals(1, engine.packages().size());
	}

	@Test
	void aTimeThatHasPassedChangesNothingAndAStopThenEndsNow() {
		SimulationEngine engine = engine(EngineParameters.of(60, 10));
		engine.advanceTo(100 * SECOND);
		Object before = snapshot(engine);

		engine.advanceTo(50 * SECOND);
		engine.advanceTo(-1);
		assertEquals(before, snapshot(engine));
		assertFalse(engine.isEnded());

		engine.stop(10 * SECOND);
		assertTrue(engine.isEnded());
		assertEquals(before, snapshot(engine));
	}

	@Test
	void anEndedRunStaysAsItIs() {
		Engines.CyclingRandom random = new Engines.CyclingRandom();
		SimulationEngine stopped = new SimulationEngine(EngineParameters.of(60, 10), random);
		stopped.stop(4 * MINUTE + 321);
		SimulationEngine completed = engine(EngineParameters.of(7, 10));
		completed.advanceTo(7 * MINUTE);

		for (SimulationEngine engine : List.of(stopped, completed)) {
			Object atTheEnd = snapshot(engine);
			int draws = random.draws;
			for (long later : new long[] { engine.timeMicros(), 8 * MINUTE, 600 * MINUTE, Long.MAX_VALUE }) {
				engine.advanceTo(later);
				engine.stop(later);
				engine.stop(0);
			}
			assertEquals(atTheEnd, snapshot(engine));
			assertTrue(engine.isEnded());
			assertEquals(draws, random.draws);
		}
	}

	@Test
	void aRunStoppedAtOnceHasDoneWhatHappensAtTimeZero() {
		SimulationEngine engine = engine(EngineParameters.of(60, 10));

		engine.stop(0);

		assertEquals(1, engine.results().generatedPackages());
		assertEquals(0, engine.results().totalEnergy());
		assertTrue(engine.results().hourlyEnergy().isEmpty());
		assertTrue(engine.results().minuteEnergy().isEmpty());
	}

	private static Object snapshot(SimulationEngine engine) {
		return List.of(engine.timeMicros(), engine.machines(), engine.packages(), engine.results());
	}
}
