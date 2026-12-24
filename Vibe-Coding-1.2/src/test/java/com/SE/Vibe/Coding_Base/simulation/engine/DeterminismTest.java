package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.MINUTE;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.SECOND;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;

import java.util.List;
import java.util.Random;
import java.util.function.LongSupplier;

import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.Test;

/** The same inputs give the same run, however time is advanced; the seed only chooses colours. */
class DeterminismTest {

	/** Four hours with a different speed for most machines, some of whose durations do not divide evenly. */
	private static final EngineParameters PARAMETERS = EngineParameters.of(240, 12)
			.withSpeed(Machine.VACUUM_GRIPPER_02, 13).withSpeed(Machine.VACUUM_GRIPPER_01, 17)
			.withSpeed(Machine.MULTI_PROCESSING_01, 7).withSpeed(Machine.HIGH_BAY_01, 19);

	/** Times at which two runs are compared on the way, off and on any grid of steps. */
	private static final long[] CHECKPOINTS = { 1, 5 * SECOND + 280_000, 61 * MINUTE + 123, 180 * MINUTE,
			240 * MINUTE };

	@Test
	void theStepSizesMakeNoDifference() {
		Random uneven = new Random(99);
		List<LongSupplier> steppings = List.of(
				// A tick of 100 ms at s = 500 and at s = 1, then uneven steps from 1 microsecond to 90 s.
				() -> 50 * SECOND,
				() -> 100_000,
				() -> 1 + (long) (uneven.nextDouble() * uneven.nextDouble() * 90 * SECOND));
		for (int i = 0; i < steppings.size(); i++) {
			SimulationEngine atOnce = new SimulationEngine(PARAMETERS, new Random(5));
			SimulationEngine stepped = new SimulationEngine(PARAMETERS, new Random(5));
			LongSupplier step = steppings.get(i);
			for (long checkpoint : CHECKPOINTS) {
				atOnce.advanceTo(checkpoint);
				while (stepped.timeMicros() < checkpoint) {
					stepped.advanceTo(Math.min(checkpoint, stepped.timeMicros() + step.getAsLong()));
				}
				assertEquals(snapshot(atOnce), snapshot(stepped), "stepping " + i + " at " + checkpoint);
			}
		}
	}

	@Test
	void stepsOfOneMicrosecondMakeNoDifferenceEither() {
		SimulationEngine atOnce = new SimulationEngine(PARAMETERS, new Random(5));
		SimulationEngine stepped = new SimulationEngine(PARAMETERS, new Random(5));

		atOnce.advanceTo(6 * SECOND);
		for (long time = 1; time <= 6 * SECOND; time++) {
			stepped.advanceTo(time);
		}

		assertEquals(snapshot(atOnce), snapshot(stepped));
	}

	@Test
	void aStopGivesTheSameRunWhetherOrNotItWasAdvancedBefore() {
		long stopAt = 97 * MINUTE + 4_567;
		SimulationEngine direct = new SimulationEngine(PARAMETERS, new Random(5));
		SimulationEngine ticked = new SimulationEngine(PARAMETERS, new Random(5));
		for (long time = 50 * SECOND; time < stopAt; time += 50 * SECOND) {
			ticked.advanceTo(time);
		}

		direct.stop(stopAt);
		ticked.stop(stopAt);

		assertEquals(snapshot(direct), snapshot(ticked));
	}

	@Test
	void anotherSeedChangesColoursAndNothingElse() {
		SimulationEngine one = new SimulationEngine(PARAMETERS, new Random(1));
		SimulationEngine two = new SimulationEngine(PARAMETERS, new Random(2));
		for (long time = 7 * SECOND; time <= 240 * MINUTE + 7 * SECOND; time += 7 * SECOND) {
			one.advanceTo(time);
			two.advanceTo(time);
			assertEquals(withoutColours(one), withoutColours(two), "at " + time);
		}

		assertNotEquals(colours(one), colours(two));
		assertNotEquals(one.results().packagesPerColour(), two.results().packagesPerColour());
		RunResults a = one.results();
		RunResults b = two.results();
		assertEquals(new RunResults(a.expectedPackages(), a.generatedPackages(), a.completedPackages(),
				a.estimatedThroughput(), a.realThroughput(), a.estimatedTimePerPackage(), a.realTimePerPackage(),
				a.packagesPerHour(), b.packagesPerColour(), a.averageLeadTimeSeconds(), a.energyPerMachine(),
				a.totalEnergy(), a.energyPerPackage(), a.hourlyEnergy(), a.minuteEnergy(), a.processedSteps(),
				a.overheatingCounter()), b);
	}

	@Test
	void theSameSeedGivesTheSameColoursWithOneDrawForEachPackage() {
		SimulationEngine one = new SimulationEngine(PARAMETERS, new Random(7));
		Engines.CyclingRandom counted = new Engines.CyclingRandom();
		SimulationEngine counting = new SimulationEngine(PARAMETERS, counted);
		SimulationEngine again = new SimulationEngine(PARAMETERS, new Random(7));

		for (SimulationEngine engine : List.of(one, counting, again)) {
			engine.advanceTo(240 * MINUTE);
		}

		assertEquals(snapshot(one), snapshot(again));
		assertEquals(counting.results().generatedPackages(), counted.draws);
		// The colours are the generator's values in order, so a fixed seed fixes them.
		Random generator = new Random(7);
		assertEquals(one.packages().stream().map(p -> com.SE.Vibe.Coding_Base.twin.PackageColor.values()[generator
				.nextInt(3)]).toList(), colours(one));
	}

	private static Object snapshot(SimulationEngine engine) {
		return List.of(engine.timeMicros(), engine.isEnded(), engine.machines(), engine.packages(), engine.results());
	}

	/** Everything about the machines and packages except what a colour decides. */
	private static Object withoutColours(SimulationEngine engine) {
		return List.of(
				engine.machines().stream().map(view -> view.stateName().replaceAll("(WaitingOutgoing)(Red|Blue|White)",
						"$1") + " " + (view.heldPackage() == null ? "-" : view.heldPackage().id())).toList(),
				engine.packages().stream().map(p -> p.id() + " " + p.createdAtMicros() + " " + p.completedAtMicros()
						+ " " + p.pathPosition()).toList());
	}

	private static List<Object> colours(SimulationEngine engine) {
		return engine.packages().stream().map(p -> (Object) p.colour()).toList();
	}
}
