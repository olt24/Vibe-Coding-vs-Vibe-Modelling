package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.always;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.engine;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.minutes;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.parameters;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.seconds;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Random;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

/**
 * Heat, cooling and overheating (SRS MOD-5 and MOD-6). Most tests follow the one package of AC-2 (T = 5
 * min, g = 5), whose times are known by hand, and make one of its transfers overheat a machine by
 * setting that machine's heat level to the threshold beforehand. The first cooling is at 180 s.
 */
class ThermalTest {

	private static final double EXACT = 1e-9;

	private static SimulationEngine onePackage(Machine hot) {
		SimulationEngine engine = engine(5, 5);
		engine.presetHeat(hot, ModelConstants.HEAT_THRESHOLD);
		return engine;
	}

	private static List<Integer> heatLevels(SimulationEngine engine) {
		return engine.machines().stream().map(MachineStatus::heatLevel).toList();
	}

	/** Brings the engine just past a time, so that what is due then has happened. */
	private static void passTo(SimulationEngine engine, double second) {
		engine.advanceTo(seconds(second) + 1);
	}

	private static void assertMachine(SimulationEngine engine, Machine machine, MachineState state, String name) {
		MachineStatus status = engine.machine(machine);
		assertEquals(state + " " + name, status.state() + " " + status.stateName(),
				machine.machineName() + " at " + engine.timeMicros() / 1e6);
	}

	/** The machine's energy so far, in joules. */
	private static double joules(SimulationEngine engine, Machine machine) {
		return engine.results().energyPerMachineWh().get(machine) * 3600;
	}

	// ---- Heat ----

	@Test
	void eachReceiptByTransferAddsOneAndCoolingTakesOneAtEveryMultipleOf180Seconds() {
		// Only one package: the next would be due after the end.
		SimulationEngine engine = engine(10, 10);
		assertEquals(List.of(0, 0, 0, 0, 0, 0), heatLevels(engine));

		engine.advanceTo(seconds(180));
		// SortingLine01 got its package by creation; VacuumGripper01 got it twice.
		assertEquals(List.of(0, 1, 1, 2, 1, 1), heatLevels(engine), "the cooling at 180 s has not happened yet");
		passTo(engine, 180);
		assertEquals(List.of(0, 0, 0, 1, 0, 0), heatLevels(engine));
		passTo(engine, 360);
		assertEquals(List.of(0, 0, 0, 0, 0, 0), heatLevels(engine));
		passTo(engine, 540);
		assertEquals(List.of(0, 0, 0, 0, 0, 0), heatLevels(engine), "never below 0");
	}

	@Test
	void coolingDueAtTheEndDoesNotHappen() {
		SimulationEngine atT = engine(3, 3);
		atT.advanceTo(minutes(3));
		SimulationEngine stopped = engine(10, 10);
		stopped.endAt(seconds(180));

		for (SimulationEngine engine : List.of(atT, stopped)) {
			assertEquals(List.of(0, 1, 1, 2, 1, 1), heatLevels(engine));
		}
	}

	@Test
	void theCreationOfAPackageAddsNoHeat() {
		// With g = 6 s the next packages are created as soon as the sorting line is free.
		SimulationEngine engine = engine(2, 0.1);
		engine.presetHeat(Machine.SORTING_LINE_01, ModelConstants.HEAT_THRESHOLD);

		engine.advanceTo(minutes(2));

		assertTrue(engine.results().processedSteps().get(Machine.SORTING_LINE_01) >= 3);
		assertEquals(20, engine.machine(Machine.SORTING_LINE_01).heatLevel());
		assertEquals(0, engine.machine(Machine.SORTING_LINE_01).overheatingCounter());
	}

	@ParameterizedTest
	@CsvSource({ "0, 0.0", "7, 35.0", "20, 100.0" })
	void theOverloadIsTheHeatAsAShareOfTheThreshold(int heat, double percent) {
		SimulationEngine engine = engine(5, 5);
		engine.presetHeat(Machine.HIGH_BAY_01, heat);

		assertEquals(percent, engine.machine(Machine.HIGH_BAY_01).overloadPercentage(), EXACT);
	}

	/**
	 * The transfer E1 is made to fall on 180 s: the sorting line takes 168 s and the gripper's move to it
	 * 12 s. A heat level of 20 is then first cooled to 19 and then raised to 20. A second earlier, the
	 * same transfer overheats.
	 */
	@ParameterizedTest
	@CsvSource({ "168, 20, 0", "167, 0, 1" })
	void coolingComesBeforeATransferAtTheSameInstant(int sortingSeconds, int heatAfter, int events) {
		SimulationEngine engine = new SimulationEngine(
				parameters(5, 5).withMultiplier(Machine.SORTING_LINE_01, 5.28 / sortingSeconds), new Random(1));
		engine.presetHeat(Machine.VACUUM_GRIPPER_02, 20);

		passTo(engine, sortingSeconds + 12);

		MachineStatus gripper = engine.machine(Machine.VACUUM_GRIPPER_02);
		assertEquals("P2toP3", gripper.stateName());
		assertEquals(0, gripper.heldPackage().id());
		assertEquals(events, gripper.overheatingCounter());
		assertEquals(heatAfter, gripper.heatLevel());
	}

	// ---- Overheating ----

	@Test
	void overheatingNeedsAHeatLevelAboveTheThreshold() {
		SimulationEngine below = engine(5, 5);
		below.presetHeat(Machine.VACUUM_GRIPPER_02, 19);
		SimulationEngine above = onePackage(Machine.VACUUM_GRIPPER_02);

		passTo(below, 17.28);
		passTo(above, 17.28);

		assertMachine(below, Machine.VACUUM_GRIPPER_02, MachineState.RUNNING, "P2toP3");
		assertEquals(20, below.machine(Machine.VACUUM_GRIPPER_02).heatLevel());
		assertEquals(0, below.machine(Machine.VACUUM_GRIPPER_02).overheatingCounter());
		assertMachine(above, Machine.VACUUM_GRIPPER_02, MachineState.OVERHEATED, "P2toP3");
		assertEquals(0, above.machine(Machine.VACUUM_GRIPPER_02).heatLevel(), "reset at once");
		assertEquals(1, above.machine(Machine.VACUUM_GRIPPER_02).overheatingCounter());
		assertEquals(0, above.machine(Machine.VACUUM_GRIPPER_02).heldPackage().id());
		assertNull(above.machine(Machine.SORTING_LINE_01).heldPackage(), "the source has passed it on");
	}

	@Test
	void itStandsAt0WFor30SecondsRestartsAt60WFor5AndOnlyThenDoesItsActivity() {
		SimulationEngine engine = onePackage(Machine.VACUUM_GRIPPER_02);
		Machine gripper = Machine.VACUUM_GRIPPER_02;

		engine.advanceTo(seconds(17.28));
		// 17.28 s waiting power, and the 12 s of P1toP2 on top of it.
		double atReceipt = 17.28 * 24 + 12 * 96;
		assertEquals(atReceipt, joules(engine, gripper), EXACT);

		engine.advanceTo(seconds(47.28));
		assertEquals(atReceipt, joules(engine, gripper), EXACT, "no power while overheated");
		assertMachine(engine, gripper, MachineState.OVERHEATED, "P2toP3");

		engine.advanceTo(seconds(52.28));
		assertEquals(atReceipt + 5 * 60, joules(engine, gripper), EXACT, "the restart");
		assertMachine(engine, gripper, MachineState.OVERHEATED, "P2toP3");

		engine.advanceTo(seconds(68.28));
		assertEquals(atReceipt + 5 * 60 + 16 * 120, joules(engine, gripper), EXACT, "the activity, in full");
		assertMachine(engine, gripper, MachineState.RUNNING, "P2toP3");
		passTo(engine, 68.28);
		assertEquals("P3toP4", engine.machine(gripper).stateName());

		engine.advanceTo(minutes(5));
		// Everything after it comes 35 s later than in AC-2, and the gripper is active for 33 s as there.
		assertEquals(seconds(208.28), engine.packages().get(0).completedAtMicros());
		assertEquals((300 - 33 - 35) * 24 + 33 * 120 + 5 * 60, joules(engine, gripper), 1e-6);
		assertEquals(List.of(0, 1, 0, 0, 0, 0), List.copyOf(engine.results().overheatingEvents().values()));
	}

	@Test
	void aFasterMachineOverheatsAndRestartsInShorterTime() {
		SimulationEngine engine = new SimulationEngine(
				parameters(5, 5).withMultiplier(Machine.VACUUM_GRIPPER_02, 2.0), new Random(1));
		engine.presetHeat(Machine.VACUUM_GRIPPER_02, 20);
		Machine gripper = Machine.VACUUM_GRIPPER_02;
		// It receives after 5.28 s and its first move of 12 / 2 s.
		engine.advanceTo(seconds(11.28));
		double atReceipt = joules(engine, gripper);

		engine.advanceTo(seconds(11.28 + 15));
		assertEquals(atReceipt, joules(engine, gripper), EXACT);
		engine.advanceTo(seconds(11.28 + 15 + 2.5));
		assertEquals(atReceipt + 2.5 * 60, joules(engine, gripper), EXACT);
		passTo(engine, 11.28 + 15 + 2.5 + 8);
		assertEquals("P3toP4", engine.machine(gripper).stateName());
	}

	@Test
	void anActivityEnteredByTransferStartsItsTimerOnlyAfterThePhases() {
		SimulationEngine engine = onePackage(Machine.HIGH_BAY_01);

		// HighBay01 receives at 141.28 s; without overheating the package would be stored at 173.28 s.
		engine.advanceTo(seconds(208.28));
		assertFalse(engine.packages().get(0).completed());
		assertMachine(engine, Machine.HIGH_BAY_01, MachineState.RUNNING, "StoringPacket");
		passTo(engine, 208.28);

		assertEquals(seconds(208.28), engine.packages().get(0).completedAtMicros());
	}

	@Test
	void afterTheRestartAWaitStateIsShownAsIdle() {
		// Thirty times as fast, so that the belt has restarted at 34.45 s, before the gripper is at P4.
		SimulationEngine engine = new SimulationEngine(
				parameters(5, 5).withMultiplier(Machine.CONVEYOR_BELT_01, 30), new Random(1));
		engine.presetHeat(Machine.CONVEYOR_BELT_01, 20);

		passTo(engine, 33.28);
		assertMachine(engine, Machine.CONVEYOR_BELT_01, MachineState.OVERHEATED, "WaitingGripper");
		engine.advanceTo(seconds(35));

		assertMachine(engine, Machine.CONVEYOR_BELT_01, MachineState.IDLE, "WaitingGripper");
	}

	// ---- The others ----

	@Test
	void anOverheatingBeltIsSeenInItsNewStateButTakesNoWhenExitUntilItHasRestarted() {
		List<String> changes = new ArrayList<>();
		SimulationEngine engine = Engines.traced(parameters(5, 5), always(PackageColor.RED),
				change -> changes.add(String.format(Locale.ROOT, "%.2f %s %s", change.atMicros() / 1e6,
						change.to().machine().machineName(), change.to().tableName())));
		engine.presetHeat(Machine.CONVEYOR_BELT_01, 20);

		// The belt receives at 33.28 s; the condition of its exit, the gripper at P4, holds from 35.28 s.
		engine.advanceTo(seconds(60));
		assertMachine(engine, Machine.CONVEYOR_BELT_01, MachineState.OVERHEATED, "WaitingGripper");
		// The gripper does not move back: it sees that the belt is no longer waiting for a package.
		assertMachine(engine, Machine.VACUUM_GRIPPER_02, MachineState.IDLE, "P4");
		engine.advanceTo(minutes(5));

		assertEquals(List.of("68.28 ConveyorBelt01 Running", "68.28 VacuumGripper01 IdleToConveyor"),
				changes.stream().filter(change -> change.startsWith("68.28")).toList());
		assertEquals(seconds(173.28 + 33), engine.packages().get(0).completedAtMicros(),
				"33 s later: the belt started 33 s after its condition held");
	}

	@Test
	void anOverheatingMultiProcessingStationStartsOnlyAfterItsRestart() {
		SimulationEngine engine = onePackage(Machine.MULTI_PROCESSING_01);

		// It receives at 47.28 s; VacuumGripper01 is at Idle2, its condition, from 52.28 s.
		engine.advanceTo(seconds(82.28));
		assertMachine(engine, Machine.MULTI_PROCESSING_01, MachineState.OVERHEATED, "WaitingGripper");
		assertMachine(engine, Machine.VACUUM_GRIPPER_01, MachineState.IDLE, "Idle2");
		passTo(engine, 82.28);

		assertMachine(engine, Machine.MULTI_PROCESSING_01, MachineState.RUNNING, "Running");
	}

	// ---- Ending and reporting ----

	@Test
	void aRunEndedDuringAPhaseStaysAsItIs() {
		SimulationEngine engine = onePackage(Machine.VACUUM_GRIPPER_02);

		// The time the restart would end: it does not.
		engine.endAt(seconds(52.28));
		double used = joules(engine, Machine.VACUUM_GRIPPER_02);
		engine.advanceTo(minutes(5));

		assertMachine(engine, Machine.VACUUM_GRIPPER_02, MachineState.OVERHEATED, "P2toP3");
		assertEquals(used, joules(engine, Machine.VACUUM_GRIPPER_02));
		assertEquals(seconds(52.28), engine.timeMicros());
	}

	@Test
	void eachEventIsReportedOnceInOrderWithItsMachineAndTime() {
		List<String> reports = new ArrayList<>();
		SimulationEngine[] engine = new SimulationEngine[1];
		engine[0] = new SimulationEngine(parameters(5, 5), new Random(1), (machine, at) -> {
			// The line is complete for that instant when the listener hears of it.
			assertEquals(at, engine[0].timeMicros());
			assertEquals(MachineState.OVERHEATED, engine[0].machine(machine).state());
			reports.add(machine.machineName() + " " + at / 1e6);
		});
		engine[0].presetHeat(Machine.VACUUM_GRIPPER_02, 20);
		engine[0].presetHeat(Machine.CONVEYOR_BELT_01, 20);

		engine[0].advanceTo(minutes(5));

		// The belt receives 35 s later than without the gripper's overheating.
		assertEquals(List.of("VacuumGripper02 17.28", "ConveyorBelt01 68.28"), reports);
	}

	@Test
	void aFailingListenerDoesNotDisturbTheLine() {
		SimulationEngine failing = new SimulationEngine(parameters(5, 5), always(PackageColor.WHITE),
				(machine, at) -> {
					throw new IllegalStateException("cannot take the report");
				});
		SimulationEngine other = new SimulationEngine(parameters(5, 5), always(PackageColor.WHITE));
		failing.presetHeat(Machine.VACUUM_GRIPPER_02, 20);
		other.presetHeat(Machine.VACUUM_GRIPPER_02, 20);

		assertThrows(IllegalStateException.class, () -> failing.advanceTo(minutes(5)));
		failing.advanceTo(minutes(5));
		other.advanceTo(minutes(5));

		assertEquals(other.machines(), failing.machines());
		assertEquals(other.packages(), failing.packages());
		assertEquals(other.results(), failing.results());
	}
}
