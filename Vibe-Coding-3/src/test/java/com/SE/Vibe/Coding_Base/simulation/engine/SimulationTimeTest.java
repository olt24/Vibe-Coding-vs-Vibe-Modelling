package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.always;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.engine;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.minutes;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.mixedParameters;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.parameters;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.seconds;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.List;
import java.util.Random;

import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.Test;

/** Advancing and ending a run (SRS MOD-10), and that the way time is advanced changes nothing. */
class SimulationTimeTest {

	/** Everything that can be seen of a run. */
	private record Seen(long time, boolean ended, List<MachineStatus> machines, List<SimulatedPackage> packages,
			RunResults results) {

		static Seen of(SimulationEngine engine) {
			return new Seen(engine.timeMicros(), engine.ended(), engine.machines(), engine.packages(),
					engine.results());
		}
	}

	@Test
	void aRunEndsByItselfAtTAndNeverGoesFurther() {
		SimulationEngine engine = engine(10, 3);

		engine.advanceTo(minutes(9.999));
		assertFalse(engine.ended());
		engine.advanceTo(minutes(25));

		assertTrue(engine.ended());
		assertEquals(minutes(10), engine.timeMicros());
		assertEquals(minutes(10), engine.durationMicros());
	}

	@Test
	void aPackageDueAtTheEndIsNotCreatedHoweverTheEndIsReached() {
		// With g = 3 a package is due at 180 s into an empty sorting line.
		SimulationEngine atT = engine(3, 3);
		atT.advanceTo(minutes(3));
		SimulationEngine stopped = engine(10, 3);
		stopped.endAt(minutes(3));
		// Stopped at a time the run had already been advanced to.
		SimulationEngine advancedThenStopped = engine(10, 3);
		advancedThenStopped.advanceTo(minutes(3));
		advancedThenStopped.endAt(minutes(3));

		for (SimulationEngine engine : List.of(atT, stopped, advancedThenStopped)) {
			assertEquals(1, engine.results().generatedPackages());
			assertEquals(minutes(3), engine.timeMicros());
			assertTrue(engine.ended());
		}
		// A moment later it would have been.
		SimulationEngine longer = engine(10, 3);
		longer.endAt(minutes(3) + 1);
		assertEquals(2, longer.results().generatedPackages());
	}

	@Test
	void aTransferDueAtTheEndDoesNotHappen() {
		SimulationEngine engine = engine(5, 5);

		// E1 is due at 17.28 s.
		engine.endAt(seconds(17.28));

		assertEquals(0, engine.machine(Machine.SORTING_LINE_01).heldPackage().id());
		// The sorting line was ready since 5.28 s; the gripper's move, which ends at the stop time, has not ended.
		assertTrue(engine.machine(Machine.SORTING_LINE_01).stateName().startsWith("WaitingOutgoing"));
		assertEquals("P1toP2", engine.machine(Machine.VACUUM_GRIPPER_02).stateName());
	}

	@Test
	void anEndedRunStaysAsItIs() {
		SimulationEngine engine = engine(60, 1.5);
		engine.endAt(minutes(7));
		Seen ended = Seen.of(engine);

		engine.advanceTo(minutes(30));
		engine.advanceTo(0);
		engine.endAt(minutes(45));
		engine.endAt(0);

		assertEquals(ended, Seen.of(engine));
		assertTrue(ended.packages().stream().anyMatch(parcel -> !parcel.completed()));
	}

	@Test
	void anEndLaterThanTIsAtT() {
		SimulationEngine engine = engine(2, 1);

		engine.endAt(minutes(90));

		assertEquals(minutes(2), engine.timeMicros());
	}

	@Test
	void timeCannotGoBack() {
		SimulationEngine engine = engine(10, 3);
		engine.advanceTo(minutes(2));

		assertThrows(IllegalArgumentException.class, () -> engine.advanceTo(minutes(2) - 1));
		assertThrows(IllegalArgumentException.class, () -> engine.endAt(minutes(1)));

		assertFalse(engine.ended());
		engine.advanceTo(minutes(2));
		assertEquals(minutes(2), engine.timeMicros());
	}

	@Test
	void theStepsInWhichTimeIsAdvancedMakeNoDifference() {
		int overheatings = 0;
		for (long seed = 0; seed < 8; seed++) {
			SimulationParameters parameters = mixedParameters(400, 1.0, seed);
			SimulationEngine atOnce = new SimulationEngine(parameters, new Random(seed));
			atOnce.advanceTo(minutes(400));

			SimulationEngine inSteps = new SimulationEngine(parameters, new Random(seed));
			Random steps = new Random(seed + 100);
			while (!inSteps.ended()) {
				// Steps of nothing, of a microsecond, to whole seconds (where events often fall) and others.
				long step = switch (steps.nextInt(4)) {
					case 0 -> 0;
					case 1 -> 1;
					case 2 -> seconds(1) - inSteps.timeMicros() % seconds(1);
					default -> seconds(steps.nextDouble() * 90);
				};
				inSteps.advanceTo(inSteps.timeMicros() + step);
				inSteps.results();
			}

			assertEquals(Seen.of(atOnce), Seen.of(inSteps), "seed " + seed);
			overheatings += atOnce.results().overheatingEvents().values().stream().mapToInt(Integer::intValue).sum();
		}
		assertTrue(overheatings > 0, "these runs should overheat too");
	}

	@Test
	void aRunStoppedAtATimeEqualsAnotherAdvancedThereInSteps() {
		SimulationEngine direct = engine(60, 1.5);
		direct.endAt(minutes(17));
		SimulationEngine stepped = engine(60, 1.5);
		for (int second = 1; second <= 17 * 60; second++) {
			stepped.advanceTo(seconds(second));
		}
		stepped.endAt(minutes(17));

		assertEquals(Seen.of(direct), Seen.of(stepped));
	}

	@Test
	void otherColoursChangeNothingButTheColours() {
		SimulationParameters parameters = parameters(300, 1.2);
		SimulationEngine red = new SimulationEngine(parameters, always(PackageColor.RED));
		SimulationEngine random = new SimulationEngine(parameters, new Random(99));
		for (int minute = 1; minute <= 300; minute++) {
			red.advanceTo(minutes(minute) - 7);
			random.advanceTo(minutes(minute) - 7);

			assertEquals(withoutColours(red), withoutColours(random), "minute " + minute);
		}
		red.advanceTo(minutes(300));
		random.advanceTo(minutes(300));

		assertEquals(withoutColours(red), withoutColours(random));
		assertEquals(red.results().generatedPackages(), (int) red.results().packagesPerColour().get(PackageColor.RED));
		assertTrue(random.results().packagesPerColour().values().stream().allMatch(count -> count > 0));
	}

	/** Everything that must not depend on chance, as text. */
	private static String withoutColours(SimulationEngine engine) {
		RunResults results = engine.results();
		StringBuilder text = new StringBuilder();
		for (MachineStatus status : engine.machines()) {
			text.append(status.stateName().replaceAll("(WaitingOutgoing)(Red|Blue|White)", "$1")).append(' ')
					.append(status.state()).append(' ')
					.append(status.heatLevel()).append(' ').append(status.overheatingCounter()).append(' ')
					.append(status.heldPackage() == null ? -1 : status.heldPackage().id()).append('\n');
		}
		for (SimulatedPackage parcel : engine.packages()) {
			text.append(parcel.id()).append(' ').append(parcel.createdAtMicros()).append(' ')
					.append(parcel.completedAtMicros()).append(' ').append(parcel.pathPosition()).append('\n');
		}
		return text.append(results.expectedPackages()).append(' ').append(results.completedPackages()).append(' ')
				.append(results.packagesPerHour()).append(results.averageLeadTimeSeconds())
				.append(results.energyPerMachineWh()).append(results.energyPerHourWh())
				.append(results.energyPerMinuteWh()).append(results.processedSteps())
				.append(results.overheatingEvents()).toString();
	}

	@Test
	void packagesTellTheirPlaceOnThePathAndTheirProgress() {
		SimulationEngine engine = engine(5, 5);

		engine.advanceTo(seconds(43));
		SimulatedPackage first = engine.packages().get(0);
		assertEquals(3, first.pathPosition(), "first visit of VacuumGripper01");
		assertEquals(300.0 / 7, first.progressPercent(), 1e-9);

		engine.advanceTo(seconds(136));
		assertEquals(5, engine.machine(Machine.VACUUM_GRIPPER_01).heldPackage().pathPosition(), "second visit");

		engine.advanceTo(seconds(142));
		assertEquals(6, engine.packages().get(0).pathPosition());
		assertEquals(600.0 / 7, engine.packages().get(0).progressPercent(), 1e-9);

		engine.advanceTo(minutes(5));
		assertEquals(100.0, engine.packages().get(0).progressPercent());
	}

	@Test
	void theLatestPackagesCanBeReadAloneAndDoNotChangeLater() {
		SimulationEngine engine = engine(60, 1);
		engine.advanceTo(minutes(20));
		List<SimulatedPackage> all = engine.packages();

		assertEquals(all.subList(all.size() - 5, all.size()), engine.latestPackages(5));
		assertEquals(all, engine.latestPackages(10_000));
		assertEquals(List.of(), engine.latestPackages(0));

		SimulatedPackage unfinished = all.get(all.size() - 1);
		engine.advanceTo(minutes(60));
		assertFalse(unfinished.completed(), "what was read is a copy");
		assertTrue(engine.packages().get(unfinished.id()).completed());
	}
}
