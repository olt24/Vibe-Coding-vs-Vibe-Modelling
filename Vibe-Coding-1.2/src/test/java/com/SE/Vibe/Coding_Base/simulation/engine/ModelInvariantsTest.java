package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.MINUTE;
import static com.SE.Vibe.Coding_Base.simulation.engine.MachineState.*;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.EnumMap;
import java.util.EnumSet;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.Set;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.TwinState;

import org.junit.jupiter.api.Test;

/**
 * Long runs with many different speeds and intervals, looked at after every instant: what must hold at
 * any time, and the exits that a run with one or two packages does not reach.
 */
class ModelInvariantsTest {

	private static final int RUNS = 150;
	private static final int MINUTES = 600;
	/** Where on the package path a machine is; VacuumGripper01 is there twice. */
	private static final Map<Machine, List<Integer>> POSITIONS = new EnumMap<>(Map.of(
			Machine.SORTING_LINE_01, List.of(0), Machine.VACUUM_GRIPPER_02, List.of(1),
			Machine.CONVEYOR_BELT_01, List.of(2), Machine.VACUUM_GRIPPER_01, List.of(3, 5),
			Machine.MULTI_PROCESSING_01, List.of(4), Machine.HIGH_BAY_01, List.of(6)));

	/**
	 * States that last no time, by the model's own rules. SortingLine01 receives the first package at time
	 * 0. A gripper sets out for a hand-over only when the other machine already waits for it, and that
	 * machine goes on waiting, so the transfer happens the moment the gripper arrives.
	 */
	private static final EnumSet<MachineState> PASSED_THROUGH = EnumSet.of(SORTING_WAITING_INCOMING, GRIPPER_2_P3,
			GRIPPER_1_MULTI_INCOMING, GRIPPER_1_MULTI_OUTGOING, GRIPPER_1_HIGHBAY);

	private final Set<MachineState> visited = EnumSet.noneOf(MachineState.class);
	private final Map<MachineState, Integer> exitsOfIdle3 = new EnumMap<>(MachineState.class);
	/** The states a receipt by transfer leads to; only in one of these can a machine be overheated. */
	private static final EnumSet<MachineState> AFTER_A_TRANSFER = EnumSet.of(GRIPPER_2_P2_TO_P3,
			CONVEYOR_WAITING_GRIPPER, GRIPPER_1_CONVEYOR_TO_MULTI_INCOMING, GRIPPER_1_MULTI_OUTGOING_TO_HIGHBAY,
			MULTI_WAITING_GRIPPER, HIGH_BAY_STORING_PACKET);
	private final Map<Machine, Integer> overheatings = new EnumMap<>(Machine.class);

	@Test
	void noPackageIsLostOrOvertakenAndTheLineNeverStops() {
		Random choice = new Random(42);
		for (int run = 0; run < RUNS; run++) {
			EngineParameters parameters = EngineParameters.of(MINUTES, run == 0 ? 10 : 10 + choice.nextInt(41));
			for (Machine machine : Machine.values()) {
				// The first run has every m = 1; the others take any m of Table 3.2.
				parameters = parameters.withSpeed(machine, run == 0 ? 10 : 5 + choice.nextInt(16));
			}
			watch(new SimulationEngine(parameters, new Random(run)), parameters.toString());
		}

		assertEquals(EnumSet.complementOf(PASSED_THROUGH), visited, "the states a machine is ever seen in");
		// Each exit of Idle3 is taken: (a), (b) and (c).
		for (MachineState target : List.of(GRIPPER_1_IDLE_3_TO_MULTI_OUTGOING, GRIPPER_1_IDLE_3_TO_CONVEYOR,
				GRIPPER_1_IDLE_TO_CONVEYOR)) {
			assertTrue(exitsOfIdle3.getOrDefault(target, 0) > 0, "never from Idle3 to " + target);
		}
		System.out.println("EXITS_OF_IDLE_3 " + exitsOfIdle3);
		// These runs overheat often, at every machine that receives by transfer, so the above covers that too.
		for (Machine machine : Machine.values()) {
			if (machine == Machine.SORTING_LINE_01) {
				assertEquals(0, overheatings.getOrDefault(machine, 0));
			}
			else {
				assertTrue(overheatings.getOrDefault(machine, 0) > 50, machine + ": " + overheatings.get(machine));
			}
		}
		System.out.println("OVERHEATINGS " + overheatings);
	}

	private void watch(SimulationEngine engine, String run) {
		engine.machines().forEach(view -> visited.add(view.state()));
		MachineState gripperBefore = engine.machine(Machine.VACUUM_GRIPPER_01).state();
		long lastCompletionAt = 0;
		int completedBefore = 0;
		for (long time = engine.nextEventMicros(); time < MINUTES * MINUTE; time = engine.nextEventMicros()) {
			engine.advanceTo(time);
			String where = run + " at " + time;
			List<MachineView> machines = engine.machines();

			List<Integer> held = new ArrayList<>();
			for (MachineView view : machines) {
				visited.add(view.state());
				assertEquals(view.machine(), view.state().machine(), where);
				TwinState expected = view.overheated() ? TwinState.OVERHEATED
						: view.state().isActivity() ? TwinState.RUNNING : TwinState.IDLE;
				assertEquals(expected, view.twinState(), where);
				assertTrue(view.heatLevel() >= 0 && view.heatLevel() <= 20, where + ": " + view);
				if (view.overheated()) {
					// It keeps the package it received, in the state that followed, until both phases are over.
					assertTrue(view.heldPackage() != null && AFTER_A_TRANSFER.contains(view.state()),
							where + ": " + view);
					assertEquals(0, view.heatLevel(), where);
				}
				if (view.heldPackage() != null) {
					held.add(view.heldPackage().id());
					assertTrue(POSITIONS.get(view.machine()).contains(view.heldPackage().pathPosition()),
							where + ": " + view);
					assertTrue(!view.heldPackage().isCompleted(), where);
				}
			}

			// Packages complete in the order of creation and never overtake; each one that is not
			// completed is held by exactly one machine.
			List<PackageView> packages = engine.packages();
			int completed = 0;
			while (completed < packages.size() && packages.get(completed).isCompleted()) {
				completed++;
			}
			List<Integer> inTheLine = new ArrayList<>();
			for (int i = completed; i < packages.size(); i++) {
				assertTrue(!packages.get(i).isCompleted(), where + ": completed out of order");
				assertTrue(i == completed || packages.get(i).pathPosition() <= packages.get(i - 1).pathPosition(),
						where + ": overtaken");
				inTheLine.add(i);
			}
			held.sort(null);
			assertEquals(inTheLine, held, where);

			if (completed > completedBefore) {
				completedBefore = completed;
				lastCompletionAt = time;
			}
			checkVacuumGripper01(engine, gripperBefore, where);
			gripperBefore = engine.machine(Machine.VACUUM_GRIPPER_01).state();
		}
		engine.results().overheatingCounter()
				.forEach((machine, count) -> overheatings.merge(machine, count, Integer::sum));
		// The line has not come to a halt: even the slowest completes a package every few minutes.
		assertTrue(lastCompletionAt > (MINUTES - 30) * MINUTE, run + ": last completion at " + lastCompletionAt);
	}

	/** When VacuumGripper01 has just started for the belt or for MultiProcessing01, its condition held. */
	private void checkVacuumGripper01(SimulationEngine engine, MachineState before, String where) {
		MachineState now = engine.machine(Machine.VACUUM_GRIPPER_01).state();
		if (now == before) {
			return;
		}
		boolean fromIdle3 = before == GRIPPER_1_IDLE_3 || before == GRIPPER_1_HIGHBAY_TO_IDLE_3
				|| before == GRIPPER_1_IDLE_2_TO_IDLE_3;
		if (now == GRIPPER_1_IDLE_3_TO_MULTI_OUTGOING) {
			assertState(engine, MULTI_WAITING_OUTGOING, where);
			assertState(engine, HIGH_BAY_WAITING_FOR_GRIPPER_TO_LOAD, where);
			assertTrue(fromIdle3, where + ": from " + before);
			exitsOfIdle3.merge(now, 1, Integer::sum);
		}
		else if (now == GRIPPER_1_IDLE_3_TO_CONVEYOR) {
			assertState(engine, CONVEYOR_WAITING_OUTGOING, where);
			assertState(engine, MULTI_WAITING_INCOMING, where);
			assertTrue(fromIdle3, where + ": from " + before);
			exitsOfIdle3.merge(now, 1, Integer::sum);
		}
		else if (now == GRIPPER_1_IDLE_TO_CONVEYOR) {
			assertState(engine, CONVEYOR_RUNNING, where);
			assertState(engine, MULTI_WAITING_INCOMING, where);
			assertTrue(fromIdle3 || before == GRIPPER_1_IDLE, where + ": from " + before);
			if (fromIdle3) {
				exitsOfIdle3.merge(now, 1, Integer::sum);
			}
		}
	}

	private static void assertState(SimulationEngine engine, MachineState expected, String where) {
		assertEquals(expected, engine.machine(expected.machine()).state(), where);
	}
}
