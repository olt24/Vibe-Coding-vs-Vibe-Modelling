package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.MINUTE;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.SECOND;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.engine;
import static com.SE.Vibe.Coding_Base.twin.Machine.CONVEYOR_BELT_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.MULTI_PROCESSING_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.SORTING_LINE_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.VACUUM_GRIPPER_01;
import static com.SE.Vibe.Coding_Base.twin.Machine.VACUUM_GRIPPER_02;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinState;

import org.junit.jupiter.api.Test;

/** Heat and overheating (MOD-5, MOD-6; PLAN.md I-9 to I-11), each rule at the instant it applies. */
class ThermalModelTest {

	private static final double ROUNDING = 1e-9;
	/** Ten hours in which the busier machines overheat several times. */
	private static final EngineParameters BUSY = EngineParameters.of(600, 10);

	// ---- Heat levels --------------------------------------------------------

	@Test
	void aReceiptByTransferAddsOneAndTheCreationOfAPackageNothing() {
		// One package only: the next is due after 100 minutes.
		SimulationEngine engine = engine(EngineParameters.of(30, 1_000));
		assertEquals(List.of(0, 0, 0, 0, 0, 0), heat(engine), "SortingLine01 received it by creation");
		long[] transfers = { 17_280_000, 33_280_000, 42_280_000, 47_280_000, 135_280_000, 141_280_000 };
		List<List<Integer>> after = List.of(List.of(0, 1, 0, 0, 0, 0), List.of(0, 1, 1, 0, 0, 0),
				List.of(0, 1, 1, 1, 0, 0), List.of(0, 1, 1, 1, 1, 0), List.of(0, 1, 1, 2, 1, 0),
				List.of(0, 1, 1, 2, 1, 1));
		for (int i = 0; i < transfers.length; i++) {
			engine.advanceTo(transfers[i]);
			assertEquals(after.get(i), heat(engine), "after the transfer at " + transfers[i]);
		}
	}

	@Test
	void everyMultipleOf180SecondsTakesOneFromEveryHeatLevelButNotBelowZero() {
		SimulationEngine engine = engine(EngineParameters.of(30, 1_000));

		engine.advanceTo(180 * SECOND - 1);
		assertEquals(List.of(0, 1, 1, 2, 1, 1), heat(engine));
		engine.advanceTo(180 * SECOND);
		assertEquals(List.of(0, 0, 0, 1, 0, 0), heat(engine));
		engine.advanceTo(360 * SECOND - 1);
		assertEquals(List.of(0, 0, 0, 1, 0, 0), heat(engine));
		engine.advanceTo(360 * SECOND);
		assertEquals(List.of(0, 0, 0, 0, 0, 0), heat(engine));
		engine.advanceTo(900 * SECOND);
		assertEquals(List.of(0, 0, 0, 0, 0, 0), heat(engine));
	}

	@Test
	void thereIsNoCoolingAtTheEndTime() {
		SimulationEngine atDuration = engine(EngineParameters.of(3, 1_000));
		atDuration.advanceTo(3 * MINUTE);
		SimulationEngine stopped = engine(EngineParameters.of(4, 1_000));
		stopped.stop(180 * SECOND);
		SimulationEngine goingOn = engine(EngineParameters.of(4, 1_000));
		goingOn.advanceTo(180 * SECOND);

		assertEquals(List.of(0, 1, 1, 2, 1, 1), heat(atDuration));
		assertEquals(List.of(0, 1, 1, 2, 1, 1), heat(stopped));
		assertEquals(List.of(0, 0, 0, 1, 0, 0), heat(goingOn));
	}

	@Test
	void coolingComesBeforeATransferOfTheSameInstant() {
		// In this run VacuumGripper02, with heat level 0, receives a package at exactly 89 times 180 s
		// (found by searching runs with the separate simulator). Cooling first leaves 0, then adds 1;
		// the other order would add 1 and take it away again.
		SimulationEngine engine = engine(EngineParameters.of(600, 10)
				.withSpeed(VACUUM_GRIPPER_01, 20).withSpeed(MULTI_PROCESSING_01, 20));
		long instant = 16_020 * SECOND;
		engine.advanceTo(instant - 1);
		assertEquals(0, engine.machine(VACUUM_GRIPPER_02).heatLevel());
		assertEquals(null, engine.machine(VACUUM_GRIPPER_02).heldPackage());

		engine.advanceTo(instant);

		assertTrue(engine.machine(VACUUM_GRIPPER_02).heldPackage() != null, "it received at this instant");
		assertEquals(1, engine.machine(VACUUM_GRIPPER_02).heatLevel());
	}

	@Test
	void theOverloadIsTheHeatLevelAsAPercentageOfTheThreshold() {
		SimulationEngine engine = engine(BUSY);
		engine.advanceTo(10 * MINUTE);

		for (MachineView view : engine.machines()) {
			assertEquals(view.heatLevel() * 5.0, view.overloadPercent(), view.toString());
		}
		assertEquals(25.0, new MachineView(VACUUM_GRIPPER_01, MachineState.GRIPPER_1_IDLE, null, false, 5, 0)
				.overloadPercent());
		assertTrue(engine.machine(VACUUM_GRIPPER_01).heatLevel() > 0);
	}

	// ---- Overheating --------------------------------------------------------

	@Test
	void aHeatLevelOf20DoesNothingAndTheNextReceiptOverheats() {
		long at = firstOverheating(BUSY, VACUUM_GRIPPER_01);
		SimulationEngine engine = engine(BUSY);

		engine.advanceTo(at - 1);
		MachineView before = engine.machine(VACUUM_GRIPPER_01);
		assertEquals(List.of(20, false, 0), List.of(before.heatLevel(), before.overheated(),
				before.overheatingCounter()));
		assertEquals(null, before.heldPackage());

		engine.advanceTo(at);
		MachineView after = engine.machine(VACUUM_GRIPPER_01);
		assertEquals(List.of(0, true, 1), List.of(after.heatLevel(), after.overheated(), after.overheatingCounter()));
		assertTrue(after.heldPackage() != null);
		assertEquals(TwinState.OVERHEATED, after.twinState());
		assertEquals(1, engine.results().overheatingCounter().get(VACUUM_GRIPPER_01));
	}

	@Test
	void atM1ThereAre30SecondsAt0WThen5SecondsAt60WThenTheActivityStarts() {
		assertTheTwoPhases(BUSY, 10, 30_000_000, 5_000_000);
	}

	@Test
	void aFasterMachineGoesThroughThePhasesAndTheActivitySooner() {
		assertTheTwoPhases(BUSY.withSpeed(VACUUM_GRIPPER_01, 20), 20, 15_000_000, 2_500_000);
		// 30 s and 5 s divided by 1.5, to the nearest microsecond.
		assertTheTwoPhases(EngineParameters.of(600, 10).withSpeed(VACUUM_GRIPPER_01, 15), 15, 20_000_000,
				3_333_333);
	}

	private static void assertTheTwoPhases(EngineParameters parameters, int speedTenths, long overheated,
			long restart) {
		long at = firstOverheating(parameters, VACUUM_GRIPPER_01);
		SimulationEngine engine = engine(parameters);
		engine.advanceTo(at);
		MachineState entered = engine.machine(VACUUM_GRIPPER_01).state();
		// VacuumGripper01 receives into an activity both times it receives.
		assertTrue(entered == MachineState.GRIPPER_1_CONVEYOR_TO_MULTI_INCOMING
				|| entered == MachineState.GRIPPER_1_MULTI_OUTGOING_TO_HIGHBAY, entered.name());
		double start = energy(engine, VACUUM_GRIPPER_01);

		engine.advanceTo(at + overheated);
		assertEquals(start, energy(engine, VACUUM_GRIPPER_01), ROUNDING, "0 W while overheated");
		engine.advanceTo(at + overheated + 1_000);
		assertEquals(start + 60 * 0.001 / 3600, energy(engine, VACUUM_GRIPPER_01), ROUNDING, "then 60 W");
		engine.advanceTo(at + overheated + restart - 1);
		assertEquals(TwinState.OVERHEATED, engine.machine(VACUUM_GRIPPER_01).twinState());

		engine.advanceTo(at + overheated + restart);
		assertEquals(start + 60 * (restart / 1e6) / 3600, energy(engine, VACUUM_GRIPPER_01), ROUNDING);
		assertFalse(engine.machine(VACUUM_GRIPPER_01).overheated());
		assertEquals(TwinState.RUNNING, engine.machine(VACUUM_GRIPPER_01).twinState());
		assertEquals(entered, engine.machine(VACUUM_GRIPPER_01).state());

		long activity = (entered.durationMicros() * 10 + speedTenths / 2) / speedTenths;
		engine.advanceTo(at + overheated + restart + activity - 1);
		assertEquals(entered, engine.machine(VACUUM_GRIPPER_01).state(), "its timer started only after the phases");
		double beforeTheEnd = energy(engine, VACUUM_GRIPPER_01);
		assertEquals(start + (60 * restart + 120 * (activity - 1)) / 3_600e6, beforeTheEnd, ROUNDING, "at 120 W");
		engine.advanceTo(at + overheated + restart + activity);
		assertTrue(engine.machine(VACUUM_GRIPPER_01).state() != entered);
	}

	@Test
	void conveyorBelt01WaitsOutItsOverheatingAlthoughItsConditionHolds() {
		long at = firstOverheating(BUSY, CONVEYOR_BELT_01);
		SimulationEngine engine = engine(BUSY);
		engine.advanceTo(at);
		assertEquals("WaitingGripper", engine.machine(CONVEYOR_BELT_01).stateName());

		// VacuumGripper02 left P3 at the transfer and is in P4 two seconds later: the belt's condition.
		engine.advanceTo(at + 2 * SECOND);
		assertEquals("P4", engine.machine(VACUUM_GRIPPER_02).stateName());
		engine.advanceTo(at + 35 * SECOND - 1);
		assertEquals("P4", engine.machine(VACUUM_GRIPPER_02).stateName(), "it sees the belt waiting for it");
		assertEquals("WaitingGripper", engine.machine(CONVEYOR_BELT_01).stateName());
		assertEquals(TwinState.OVERHEATED, engine.machine(CONVEYOR_BELT_01).twinState());

		engine.advanceTo(at + 35 * SECOND);
		assertEquals("Running", engine.machine(CONVEYOR_BELT_01).stateName(), "at once when the phases end");
		engine.advanceTo(at + 35 * SECOND + 3_680_000);
		assertEquals("WaitingOutgoing", engine.machine(CONVEYOR_BELT_01).stateName());
	}

	@Test
	void multiProcessing01WaitsOutItsOverheatingAlthoughItsConditionHolds() {
		long at = firstOverheating(BUSY, MULTI_PROCESSING_01);
		SimulationEngine engine = engine(BUSY);
		engine.advanceTo(at);
		assertEquals("WaitingGripper", engine.machine(MULTI_PROCESSING_01).stateName());

		engine.advanceTo(at + 5 * SECOND);
		assertEquals("Idle2", engine.machine(VACUUM_GRIPPER_01).stateName());
		engine.advanceTo(at + 35 * SECOND - 1);
		assertEquals("Idle2", engine.machine(VACUUM_GRIPPER_01).stateName());
		assertEquals("WaitingGripper", engine.machine(MULTI_PROCESSING_01).stateName());
		// A wait state while overheated: still 0 W and then 60 W, not the 24 W of waiting.
		assertEquals(TwinState.OVERHEATED, engine.machine(MULTI_PROCESSING_01).twinState());

		engine.advanceTo(at + 35 * SECOND);
		assertEquals("Running", engine.machine(MULTI_PROCESSING_01).stateName());
	}

	@Test
	void anOverheatingWaitStateDrawsThePowerOfThePhases() {
		long at = firstOverheating(BUSY, CONVEYOR_BELT_01);
		SimulationEngine engine = engine(BUSY);
		engine.advanceTo(at);
		double start = energy(engine, CONVEYOR_BELT_01);

		engine.advanceTo(at + 35 * SECOND);

		// Nothing for 30 s and 300 J in the 5 s of restarting.
		assertEquals(start + 300 / 3600.0, energy(engine, CONVEYOR_BELT_01), ROUNDING);
	}

	@Test
	void aRunEndingDuringAPhaseStaysOverheated() {
		long at = firstOverheating(BUSY, VACUUM_GRIPPER_01);
		SimulationEngine engine = engine(BUSY);
		engine.stop(at + 10 * SECOND);
		List<MachineView> atTheEnd = engine.machines();
		RunResults results = engine.results();

		engine.advanceTo(600 * MINUTE);

		assertTrue(engine.machine(VACUUM_GRIPPER_01).overheated());
		assertEquals(atTheEnd, engine.machines());
		assertEquals(results, engine.results());
	}

	@Test
	void anOverheatingAtExactlyTheStopTimeDoesNotHappen() {
		long at = firstOverheating(BUSY, VACUUM_GRIPPER_01);
		List<Long> reported = new ArrayList<>();
		SimulationEngine engine = new SimulationEngine(BUSY, new Random(1), (machine, time) -> {
			if (machine == VACUUM_GRIPPER_01) {
				reported.add(time);
			}
		});

		engine.stop(at);

		assertEquals(0, engine.results().overheatingCounter().get(VACUUM_GRIPPER_01));
		assertEquals(List.of(), reported);
	}

	// ---- Reports ------------------------------------------------------------

	@Test
	void eachOverheatingIsReportedOnceWithItsTimeAfterTheInstantIsComplete() {
		List<Long> times = new ArrayList<>();
		List<Machine> reported = new ArrayList<>();
		List<List<MachineView>> seen = new ArrayList<>();
		SimulationEngine[] engine = new SimulationEngine[1];
		engine[0] = new SimulationEngine(BUSY, new Random(1), (machine, time) -> {
			assertEquals(time, engine[0].timeMicros());
			MachineView view = engine[0].machine(machine);
			assertTrue(view.overheated(), machine + " at " + time);
			assertEquals(0, view.heatLevel());
			reported.add(machine);
			times.add(time);
			assertEquals(reported.stream().filter(machine::equals).count(), view.overheatingCounter());
			seen.add(engine[0].machines());
		});

		engine[0].advanceTo(600 * MINUTE);

		for (Machine machine : Machine.values()) {
			assertEquals(engine[0].results().overheatingCounter().get(machine),
					(int) reported.stream().filter(machine::equals).count(), machine.machineName());
		}
		assertEquals(0, engine[0].results().overheatingCounter().get(SORTING_LINE_01), "it receives by creation");
		assertTrue(reported.size() > 20, "only " + reported.size() + " overheatings");
		assertEquals(times.stream().sorted().toList(), times, "in the order in which they happen");
		// What the listener saw is the instant as it ends, not a state in the middle of it.
		SimulationEngine again = engine(BUSY);
		for (int i = 0; i < times.size(); i++) {
			again.advanceTo(times.get(i));
			assertEquals(again.machines(), seen.get(i), "report " + i);
		}
	}

	@Test
	void theReportsAreTheSameHoweverTimeIsAdvanced() {
		List<String> atOnce = new ArrayList<>();
		List<String> stepped = new ArrayList<>();
		new SimulationEngine(BUSY, new Random(1), (machine, time) -> atOnce.add(machine + " " + time))
				.advanceTo(600 * MINUTE);
		SimulationEngine engine = new SimulationEngine(BUSY, new Random(1),
				(machine, time) -> stepped.add(machine + " " + time));

		for (long time = 0; !engine.isEnded(); time += 7 * SECOND + 13) {
			engine.advanceTo(time);
		}

		assertEquals(atOnce, stepped);
		assertTrue(atOnce.size() > 20);
	}

	/** When the machine overheats for the first time in a run with these parameters. */
	private static long firstOverheating(EngineParameters parameters, Machine wanted) {
		List<Long> times = new ArrayList<>();
		SimulationEngine engine = new SimulationEngine(parameters, new Random(1), (machine, time) -> {
			if (machine == wanted) {
				times.add(time);
			}
		});
		engine.advanceTo(parameters.durationMinutes() * MINUTE);
		assertFalse(times.isEmpty(), wanted + " never overheats with " + parameters);
		return times.get(0);
	}

	private static List<Integer> heat(SimulationEngine engine) {
		return engine.machines().stream().map(MachineView::heatLevel).toList();
	}

	private static double energy(SimulationEngine engine, Machine machine) {
		return engine.results().energyPerMachine().get(machine);
	}
}
