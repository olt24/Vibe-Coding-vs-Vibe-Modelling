package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.always;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.engine;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.minutes;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.parameters;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.seconds;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.traced;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Random;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.EnumSource;

/** The rules of the model, against times worked out by hand from Table 4.2. */
class SimulationEngineTest {

	@Test
	void aRunStartsInTheInitialStatesWithTheFirstPackageAtTheSortingLine() {
		SimulationEngine engine = engine(5, 5);

		assertEquals(List.of("Running", "P1", "WaitingIncoming", "Idle", "WaitingIncoming", "NotReadyToReceive"),
				engine.machines().stream().map(MachineStatus::stateName).toList());
		assertEquals(0, engine.timeMicros());
		assertEquals(1, engine.packages().size());
		SimulatedPackage first = engine.packages().get(0);
		assertEquals(0, first.id());
		assertEquals(0, first.createdAtMicros());
		assertEquals(first, engine.machine(Machine.SORTING_LINE_01).heldPackage());
		for (Machine machine : List.of(Machine.VACUUM_GRIPPER_02, Machine.CONVEYOR_BELT_01,
				Machine.VACUUM_GRIPPER_01, Machine.MULTI_PROCESSING_01, Machine.HIGH_BAY_01)) {
			assertNull(engine.machine(machine).heldPackage(), machine.machineName());
		}
	}

	/** Every state change of AC-2, worked out row by row from Table 4.2 and Table 4.1. */
	@Test
	void onePackageGoesThroughTheLineExactlyAsTheTablesSay() {
		List<String> changes = new ArrayList<>();
		SimulationEngine engine = traced(parameters(5, 5), always(PackageColor.BLUE),
				change -> changes.add(String.format(Locale.ROOT, "%.2f %s %s", change.atMicros() / 1e6,
						change.to().machine().machineName(), change.to().tableName())));

		engine.advanceTo(minutes(5));

		assertEquals(List.of(
				"0.00 SortingLine01 Running",
				"5.28 SortingLine01 WaitingOutgoingBlue",
				"5.28 VacuumGripper02 P1toP2",
				"17.28 VacuumGripper02 P2",
				"17.28 VacuumGripper02 P2toP3",
				"33.28 VacuumGripper02 P3",
				"33.28 ConveyorBelt01 WaitingGripper",
				"33.28 VacuumGripper02 P3toP4",
				"35.28 VacuumGripper02 P4",
				"35.28 ConveyorBelt01 Running",
				"35.28 VacuumGripper01 IdleToConveyor",
				"38.96 ConveyorBelt01 WaitingOutgoing",
				"42.28 VacuumGripper01 Conveyor",
				"42.28 VacuumGripper01 ConveyorToMultiIncoming",
				"42.28 ConveyorBelt01 WaitingIncoming",
				// The sorting line is empty, but still in its WaitingOutgoing state: the gripper moves back.
				"42.28 VacuumGripper02 P4toP2",
				"45.28 VacuumGripper02 P2",
				"47.28 VacuumGripper01 MultiIncoming",
				"47.28 MultiProcessing01 WaitingGripper",
				"47.28 VacuumGripper01 MultiIncomingToIdle2",
				"52.28 VacuumGripper01 Idle2",
				"52.28 MultiProcessing01 Running",
				"85.28 MultiProcessing01 WaitingOutgoing",
				"85.28 VacuumGripper01 Idle2ToIdle3",
				"88.28 VacuumGripper01 Idle3",
				"88.28 HighBay01 GettingReadyToReceive",
				"120.28 HighBay01 WaitingForGripperToLoad",
				"120.28 VacuumGripper01 Idle3ToMultiOutgoing",
				"135.28 VacuumGripper01 MultiOutgoing",
				"135.28 VacuumGripper01 MultiOutgoingToHighbay",
				"135.28 MultiProcessing01 WaitingIncoming",
				"141.28 VacuumGripper01 Highbay",
				"141.28 HighBay01 StoringPacket",
				"141.28 VacuumGripper01 HighbayToIdle3",
				"144.28 VacuumGripper01 Idle3",
				"173.28 HighBay01 NotReadyToReceive"), changes);
		assertEquals(seconds(173.28), engine.packages().get(0).completedAtMicros());
		assertTrue(engine.ended());
	}

	@Test
	void thePackageIsAtEachMachineFromTheMomentTheTimesSay() {
		SimulationEngine engine = engine(5, 5);

		assertHeldAfter(engine, 17.28, Machine.SORTING_LINE_01, Machine.VACUUM_GRIPPER_02);
		assertHeldAfter(engine, 47.28, Machine.VACUUM_GRIPPER_01, Machine.MULTI_PROCESSING_01);

		engine.advanceTo(seconds(173.28));
		assertTrue(!engine.packages().get(0).completed(), "an event at the new time has not happened yet");
		engine.advanceTo(seconds(173.28) + 1);
		assertEquals(seconds(173.28), engine.packages().get(0).completedAtMicros());
		assertNull(engine.machine(Machine.HIGH_BAY_01).heldPackage());
		assertEquals("NotReadyToReceive", engine.machine(Machine.HIGH_BAY_01).stateName());
	}

	/** At the given time the package is still at the first machine, a moment later at the second. */
	private static void assertHeldAfter(SimulationEngine engine, double at, Machine from, Machine to) {
		engine.advanceTo(seconds(at));
		assertEquals(0, engine.machine(from).heldPackage().id(), from.machineName() + " at " + at);
		assertNull(engine.machine(to).heldPackage());
		engine.advanceTo(seconds(at) + 1);
		assertNull(engine.machine(from).heldPackage(), from.machineName() + " after " + at);
		assertEquals(0, engine.machine(to).heldPackage().id());
	}

	@Test
	void aDuePackageWaitsForAnEmptySortingLineAndTheNextCountsFromItsCreation() {
		// g is 6 s, far less than the sorting line needs to pass a package on.
		SimulationEngine engine = engine(1, 0.1);

		engine.advanceTo(minutes(1));

		// Package 1 waits for E1 at 17.28 s. Package 2 is then due at 23.28 s, but waits until the
		// gripper has brought package 1 away, at 45.28 s.
		assertEquals(List.of(0L, seconds(17.28), seconds(45.28)),
				engine.packages().stream().map(SimulatedPackage::createdAtMicros).limit(3).toList());
	}

	@Test
	void aPackageIsCreatedWhenItIsDueIfTheSortingLineIsEmpty() {
		SimulationEngine engine = engine(3, 0.5);

		engine.advanceTo(minutes(3));

		// Package 1 is due at 30 s with an empty sorting line. Package 2, due at 60 s, comes on time too:
		// the sorting line passed package 1 on at 45.28 s.
		assertEquals(List.of(0L, seconds(30), seconds(60)),
				engine.packages().stream().map(SimulatedPackage::createdAtMicros).limit(3).toList());
	}

	@Test
	void anActivityLastsItsDurationDividedByTheMultiplier() {
		List<String> changes = new ArrayList<>();
		SimulationEngine engine = traced(
				parameters(5, 5).withMultiplier(Machine.SORTING_LINE_01, 2.0)
						.withMultiplier(Machine.VACUUM_GRIPPER_02, 0.5),
				always(PackageColor.RED),
				change -> changes.add(change.atMicros() + " " + change.to().tableName()));

		engine.advanceTo(minutes(2));

		// 5.28 / 2, then 12 / 0.5 and 16 / 0.5 later.
		assertTrue(changes.containsAll(List.of(seconds(2.64) + " WaitingOutgoingRed", seconds(26.64) + " P2",
				seconds(58.64) + " P3")), changes.toString());
	}

	@ParameterizedTest
	@EnumSource(PackageColor.class)
	void theSortingLineWaitsInTheStateOfThePackagesColourAndStaysThereAfterEjecting(PackageColor colour) {
		SimulationEngine engine = new SimulationEngine(parameters(5, 5), always(colour));
		String expected = "WaitingOutgoing" + colour.name().charAt(0)
				+ colour.name().substring(1).toLowerCase(Locale.ROOT);

		engine.advanceTo(seconds(10));
		assertEquals(expected, engine.machine(Machine.SORTING_LINE_01).stateName());
		assertEquals(colour, engine.machine(Machine.SORTING_LINE_01).heldPackage().colour());

		engine.advanceTo(seconds(100));
		assertEquals(expected, engine.machine(Machine.SORTING_LINE_01).stateName());
		assertNull(engine.machine(Machine.SORTING_LINE_01).heldPackage());
		assertEquals(1, engine.results().packagesPerColour().get(colour));
	}

	@Test
	void theColoursComeFromTheGivenRandomOneDrawPerPackage() {
		Random expected = new Random(42);
		SimulationEngine engine = new SimulationEngine(parameters(600, 2), new Random(42));

		engine.advanceTo(minutes(600));

		List<PackageColor> colours = engine.packages().stream().map(SimulatedPackage::colour).toList();
		assertTrue(colours.size() > 200);
		assertEquals(colours.stream().map(colour -> PackageColor.values()[expected.nextInt(3)]).toList(), colours);
		for (PackageColor colour : PackageColor.values()) {
			long count = colours.stream().filter(colour::equals).count();
			assertTrue(count > colours.size() / 5, colour + ": " + count);
		}
	}

	@Test
	void aMachineIsRunningDuringAnActivityAndIdleOtherwise() {
		SimulationEngine engine = engine(5, 5);

		for (int second = 0; second < 300; second++) {
			engine.advanceTo(seconds(second + 0.5));
			for (MachineStatus status : engine.machines()) {
				ModelState state = java.util.Arrays.stream(ModelState.values())
						.filter(s -> s.machine() == status.machine() && s.tableName().equals(status.stateName()))
						.findFirst().orElseThrow();
				assertEquals(state.isActivity() ? MachineState.RUNNING : MachineState.IDLE, status.state(),
						status.toString());
			}
		}
		// Holding a package does not make a waiting machine run.
		SimulationEngine waiting = engine(5, 5);
		waiting.advanceTo(seconds(34));
		assertEquals("WaitingGripper", waiting.machine(Machine.CONVEYOR_BELT_01).stateName());
		assertEquals(MachineState.IDLE, waiting.machine(Machine.CONVEYOR_BELT_01).state());
	}
}
