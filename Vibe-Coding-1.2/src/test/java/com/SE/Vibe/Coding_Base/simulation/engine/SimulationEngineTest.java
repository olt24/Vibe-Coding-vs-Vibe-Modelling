package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.MINUTE;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.SECOND;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.engine;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import com.SE.Vibe.Coding_Base.twin.TwinState;

import org.junit.jupiter.api.Test;

/** The model's behaviour: its states over time, package creation, durations and what can be read. */
class SimulationEngineTest {

	/**
	 * One package with T = 5 min, g = 5 and every m = 1, traced by hand through Tables 4.1 and 4.2: at
	 * each instant, in seconds, the machines whose state differs from before it, in process order. States
	 * passed through within the instant, such as P2 at 17.28, do not show.
	 */
	private static final String ONE_PACKAGE = """
			0.000000 SortingLine01=Running VacuumGripper02=P1 ConveyorBelt01=WaitingIncoming VacuumGripper01=Idle MultiProcessing01=WaitingIncoming HighBay01=NotReadyToReceive
			5.280000 SortingLine01=WaitingOutgoingRed VacuumGripper02=P1toP2
			17.280000 VacuumGripper02=P2toP3
			33.280000 VacuumGripper02=P3toP4 ConveyorBelt01=WaitingGripper
			35.280000 VacuumGripper02=P4 ConveyorBelt01=Running VacuumGripper01=IdleToConveyor
			38.960000 ConveyorBelt01=WaitingOutgoing
			42.280000 VacuumGripper02=P4toP2 ConveyorBelt01=WaitingIncoming VacuumGripper01=ConveyorToMultiIncoming
			45.280000 VacuumGripper02=P2
			47.280000 VacuumGripper01=MultiIncomingToIdle2 MultiProcessing01=WaitingGripper
			52.280000 VacuumGripper01=Idle2 MultiProcessing01=Running
			85.280000 VacuumGripper01=Idle2ToIdle3 MultiProcessing01=WaitingOutgoing
			88.280000 VacuumGripper01=Idle3 HighBay01=GettingReadyToReceive
			120.280000 VacuumGripper01=Idle3ToMultiOutgoing HighBay01=WaitingForGripperToLoad
			135.280000 VacuumGripper01=MultiOutgoingToHighbay MultiProcessing01=WaitingIncoming
			141.280000 VacuumGripper01=HighbayToIdle3 HighBay01=StoringPacket
			144.280000 VacuumGripper01=Idle3
			173.280000 HighBay01=NotReadyToReceive
			""";

	@Test
	void onePackageGoesThroughTheLineAsTheTablesSay() {
		SimulationEngine engine = new SimulationEngine(EngineParameters.of(5, 50), new Engines.CyclingRandom());

		assertEquals(ONE_PACKAGE.lines().toList(), timeline(engine, 5 * MINUTE));

		PackageView only = engine.packages().get(0);
		assertEquals(1, engine.packages().size());
		assertEquals(0, only.createdAtMicros());
		assertEquals(173_280_000, only.completedAtMicros());
	}

	@Test
	void theViewShowsWhereThePackageIsWithBothVisitsToVacuumGripper01() {
		SimulationEngine engine = engine(EngineParameters.of(5, 50));
		// Time in ms, position on the path, the machine that holds the package.
		long[] times = { 0, 17_280, 33_280, 42_280, 47_280, 135_280, 141_280 };
		Machine[] holders = { Machine.SORTING_LINE_01, Machine.VACUUM_GRIPPER_02, Machine.CONVEYOR_BELT_01,
				Machine.VACUUM_GRIPPER_01, Machine.MULTI_PROCESSING_01, Machine.VACUUM_GRIPPER_01,
				Machine.HIGH_BAY_01 };
		for (int position = 0; position < times.length; position++) {
			if (position > 0) {
				engine.advanceTo(times[position] * 1_000 - 1);
				assertEquals(position - 1, engine.packages().get(0).pathPosition(), "just before " + times[position]);
			}
			engine.advanceTo(times[position] * 1_000);
			assertEquals(position, engine.packages().get(0).pathPosition(), "at " + times[position]);
			for (MachineView view : engine.machines()) {
				if (view.machine() == holders[position]) {
					assertEquals(engine.packages().get(0), view.heldPackage());
				}
				else {
					assertNull(view.heldPackage(), view.machine() + " at " + times[position]);
				}
			}
		}
		engine.advanceTo(173_280_000);
		PackageView stored = engine.packages().get(0);
		assertEquals(6, stored.pathPosition());
		assertEquals(true, stored.isCompleted());
		engine.machines().forEach(view -> assertNull(view.heldPackage(), view.machine().toString()));
		assertEquals(List.of(Machine.values()), engine.machines().stream().map(MachineView::machine).toList());
		assertEquals(TwinState.IDLE, engine.machine(Machine.HIGH_BAY_01).twinState());
		assertEquals("NotReadyToReceive", engine.machine(Machine.HIGH_BAY_01).stateName());
	}

	@Test
	void vacuumGripper02GoesOnFromP4WhileSortingLine01IsEmpty() {
		SimulationEngine engine = engine(EngineParameters.of(5, 50));

		engine.advanceTo(42_280_000);

		// The line ejected at 17.28 s and holds nothing, but stays in its WaitingOutgoing state.
		assertNull(engine.machine(Machine.SORTING_LINE_01).heldPackage());
		assertEquals(true, engine.machine(Machine.SORTING_LINE_01).stateName().startsWith("WaitingOutgoing"));
		assertEquals("P4toP2", engine.machine(Machine.VACUUM_GRIPPER_02).stateName());
		assertEquals(TwinState.RUNNING, engine.machine(Machine.VACUUM_GRIPPER_02).twinState());
	}

	@Test
	void aDuePackageWaitsForSortingLine01AndTheIntervalCountsFromItsCreation() {
		// g = 0.1 min = 6 s, much shorter than the line can take them.
		SimulationEngine engine = engine(EngineParameters.of(2, 1));

		engine.advanceTo(2 * MINUTE);

		List<Long> created = engine.packages().stream().map(PackageView::createdAtMicros).toList();
		// Due at 6 s, made when SortingLine01 ejects at 17.28 s; the next is due 6 s after that and again
		// waits, until VacuumGripper02 is back in P2 at 45.28 s.
		assertEquals(List.of(0L, 17_280_000L, 45_280_000L), created.subList(0, 3));
		assertEquals(List.of(0, 1, 2), engine.packages().stream().limit(3).map(PackageView::id).toList());
	}

	@Test
	void aPackageIsCreatedExactlyGMinutesAfterTheLastWhenSortingLine01IsEmpty() {
		SimulationEngine engine = engine(EngineParameters.of(60, 50));

		engine.advanceTo(5 * MINUTE - 1);
		assertEquals(1, engine.packages().size());
		engine.advanceTo(5 * MINUTE);

		assertEquals(5 * MINUTE, engine.packages().get(1).createdAtMicros());
		assertEquals("Running", engine.machine(Machine.SORTING_LINE_01).stateName());
	}

	@Test
	void everyActivityLastsItsDurationDividedByM() {
		EngineParameters parameters = EngineParameters.of(5, 50);
		for (Machine machine : Machine.values()) {
			parameters = parameters.withSpeed(machine, 20);
		}
		SimulationEngine engine = engine(parameters);

		engine.advanceTo(5 * MINUTE);

		// With every machine twice as fast, everything happens in half the time.
		assertEquals(86_640_000, engine.packages().get(0).completedAtMicros());
	}

	@Test
	void mChangesOnlyItsOwnMachineAndIsRoundedToTheNearestMicrosecond() {
		SimulationEngine engine = engine(EngineParameters.of(5, 50).withSpeed(Machine.VACUUM_GRIPPER_01, 15));

		engine.advanceTo(35_280_000);
		assertEquals("IdleToConveyor", engine.machine(Machine.VACUUM_GRIPPER_01).stateName());
		// 7 s / 1.5 = 4.666666666... s, which is 4,666,667 microseconds.
		engine.advanceTo(35_280_000 + 4_666_666);
		assertEquals("IdleToConveyor", engine.machine(Machine.VACUUM_GRIPPER_01).stateName());
		engine.advanceTo(35_280_000 + 4_666_667);
		assertEquals("ConveyorToMultiIncoming", engine.machine(Machine.VACUUM_GRIPPER_01).stateName());
		// ConveyorBelt01 kept its own speed: it was waiting since 38.96 s.
		assertEquals("WaitingIncoming", engine.machine(Machine.CONVEYOR_BELT_01).stateName());
	}

	@Test
	void aColourIsDrawnForEachPackageAndShownBySortingLine01() {
		Engines.CyclingRandom random = new Engines.CyclingRandom();
		SimulationEngine engine = new SimulationEngine(EngineParameters.of(20, 50), random);
		List<String> shown = new ArrayList<>();
		for (int i = 0; i < 4; i++) {
			engine.advanceTo(i * 5 * MINUTE + 6 * SECOND);
			shown.add(engine.machine(Machine.SORTING_LINE_01).stateName());
		}

		assertEquals(List.of("WaitingOutgoingRed", "WaitingOutgoingBlue", "WaitingOutgoingWhite",
				"WaitingOutgoingRed"), shown);
		assertEquals(List.of(PackageColor.RED, PackageColor.BLUE, PackageColor.WHITE, PackageColor.RED),
				engine.packages().stream().map(PackageView::colour).toList());
		assertEquals(4, random.draws);
	}

	/** The states at the start and then, event by event up to the time given, what each instant changed. */
	private static List<String> timeline(SimulationEngine engine, long until) {
		List<String> lines = new ArrayList<>();
		MachineState[] before = new MachineState[Machine.values().length];
		long time = 0;
		while (true) {
			StringBuilder changes = new StringBuilder();
			for (MachineView view : engine.machines()) {
				if (view.state() != before[view.machine().ordinal()]) {
					before[view.machine().ordinal()] = view.state();
					changes.append(' ').append(view.machine().machineName()).append('=').append(view.stateName());
				}
			}
			if (!changes.isEmpty()) {
				lines.add(String.format(Locale.ROOT, "%.6f", time / 1e6) + changes);
			}
			time = engine.nextEventMicros();
			if (time >= until) {
				return lines;
			}
			engine.advanceTo(time);
		}
	}
}
