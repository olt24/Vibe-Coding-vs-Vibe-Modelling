package com.SE.Vibe.Coding_Base.simulation.engine;

import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.minutes;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.mixedParameters;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.parameters;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.seconds;
import static com.SE.Vibe.Coding_Base.simulation.engine.Engines.traced;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.Set;
import java.util.TreeSet;
import java.util.function.Predicate;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.MachineState;

import org.junit.jupiter.api.Test;

/** Long runs with all kinds of multipliers: what must hold at every moment. */
class SimulationLongRunTest {

	/** Every exit of Table 4.2, written here from its pages: machine, from, to. */
	private static final String EXITS = """
			SortingLine01 WaitingIncoming Running
			SortingLine01 Running WaitingOutgoingRed
			SortingLine01 Running WaitingOutgoingBlue
			SortingLine01 Running WaitingOutgoingWhite
			SortingLine01 WaitingOutgoingRed Running
			SortingLine01 WaitingOutgoingBlue Running
			SortingLine01 WaitingOutgoingWhite Running
			VacuumGripper02 P1 P1toP2
			VacuumGripper02 P1toP2 P2
			VacuumGripper02 P2 P2toP3
			VacuumGripper02 P2toP3 P3
			VacuumGripper02 P3 P3toP4
			VacuumGripper02 P3toP4 P4
			VacuumGripper02 P4 P4toP2
			VacuumGripper02 P4toP2 P2
			ConveyorBelt01 WaitingIncoming WaitingGripper
			ConveyorBelt01 WaitingGripper Running
			ConveyorBelt01 Running WaitingOutgoing
			ConveyorBelt01 WaitingOutgoing WaitingIncoming
			VacuumGripper01 Idle IdleToConveyor
			VacuumGripper01 IdleToConveyor Conveyor
			VacuumGripper01 Conveyor ConveyorToMultiIncoming
			VacuumGripper01 ConveyorToMultiIncoming MultiIncoming
			VacuumGripper01 MultiIncoming MultiIncomingToIdle2
			VacuumGripper01 MultiIncomingToIdle2 Idle2
			VacuumGripper01 Idle2 Idle2ToIdle3
			VacuumGripper01 Idle2ToIdle3 Idle3
			VacuumGripper01 Idle3 Idle3ToMultiOutgoing
			VacuumGripper01 Idle3 Idle3ToConveyor
			VacuumGripper01 Idle3 IdleToConveyor
			VacuumGripper01 Idle3ToMultiOutgoing MultiOutgoing
			VacuumGripper01 MultiOutgoing MultiOutgoingToHighbay
			VacuumGripper01 MultiOutgoingToHighbay Highbay
			VacuumGripper01 Highbay HighbayToIdle3
			VacuumGripper01 HighbayToIdle3 Idle3
			VacuumGripper01 Idle3ToConveyor Conveyor
			MultiProcessing01 WaitingIncoming WaitingGripper
			MultiProcessing01 WaitingGripper Running
			MultiProcessing01 Running WaitingOutgoing
			MultiProcessing01 WaitingOutgoing WaitingIncoming
			HighBay01 NotReadyToReceive GettingReadyToReceive
			HighBay01 GettingReadyToReceive WaitingForGripperToLoad
			HighBay01 WaitingForGripperToLoad StoringPacket
			HighBay01 StoringPacket NotReadyToReceive
			""";

	/** The path position that goes with each holder; VacuumGripper01 has two. */
	private static final Map<Machine, Set<Integer>> POSITIONS = Map.of(
			Machine.SORTING_LINE_01, Set.of(0),
			Machine.VACUUM_GRIPPER_02, Set.of(1),
			Machine.CONVEYOR_BELT_01, Set.of(2),
			Machine.VACUUM_GRIPPER_01, Set.of(3, 5),
			Machine.MULTI_PROCESSING_01, Set.of(4),
			Machine.HIGH_BAY_01, Set.of(6));

	@Test
	void machinesChangeStateOnlyAlongTheExitsOfTable42AndTakeEveryOne() {
		Set<String> seen = new TreeSet<>();
		for (long seed = 0; seed < 60; seed++) {
			double interval = 0.5 + new Random(seed + 1_000).nextInt(26) / 10.0;
			SimulationEngine engine = traced(mixedParameters(300, interval, seed), new Random(seed),
					change -> seen.add(change.to().machine().machineName() + " " + change.from().tableName() + " "
							+ change.to().tableName()));
			engine.advanceTo(minutes(300));
		}

		assertEquals(new TreeSet<>(EXITS.lines().toList()), seen);
	}

	/**
	 * The conditions of the "when" exits, written here from Table 4.2: for each exit, what must hold of
	 * the other machines. For Idle3 each also excludes exit (a), which is listed first; (b) and (c) ask
	 * for different states of the belt.
	 */
	private static final Map<String, Predicate<Map<String, String>>> CONDITIONS = Map.ofEntries(
			when("VacuumGripper02 P1 P1toP2", states -> beltAndSortingLineReady(states)),
			when("VacuumGripper02 P4 P4toP2", states -> beltAndSortingLineReady(states)),
			when("ConveyorBelt01 WaitingGripper Running", states -> in(states, "VacuumGripper02", "P4")),
			when("VacuumGripper01 Idle IdleToConveyor", states -> in(states, "ConveyorBelt01", "Running")
					&& in(states, "MultiProcessing01", "WaitingIncoming")),
			when("VacuumGripper01 Idle2 Idle2ToIdle3",
					states -> in(states, "MultiProcessing01", "WaitingOutgoing")),
			when("VacuumGripper01 Idle3 Idle3ToMultiOutgoing", states -> idle3a(states)),
			when("VacuumGripper01 Idle3 Idle3ToConveyor", states -> !idle3a(states)
					&& in(states, "ConveyorBelt01", "WaitingOutgoing")
					&& in(states, "MultiProcessing01", "WaitingIncoming")),
			when("VacuumGripper01 Idle3 IdleToConveyor", states -> !idle3a(states)
					&& in(states, "ConveyorBelt01", "Running")
					&& in(states, "MultiProcessing01", "WaitingIncoming")),
			when("MultiProcessing01 WaitingGripper Running", states -> in(states, "VacuumGripper01", "Idle2")),
			when("HighBay01 NotReadyToReceive GettingReadyToReceive", states -> in(states, "VacuumGripper01",
					"Idle3") && in(states, "MultiProcessing01", "WaitingOutgoing")));

	private static Map.Entry<String, Predicate<Map<String, String>>> when(String exit,
			Predicate<Map<String, String>> condition) {
		return Map.entry(exit, condition);
	}

	private static boolean in(Map<String, String> states, String machine, String state) {
		return states.get(machine).equals(state);
	}

	private static boolean beltAndSortingLineReady(Map<String, String> states) {
		return in(states, "ConveyorBelt01", "WaitingIncoming")
				&& states.get("SortingLine01").startsWith("WaitingOutgoing");
	}

	private static boolean idle3a(Map<String, String> states) {
		return in(states, "MultiProcessing01", "WaitingOutgoing")
				&& in(states, "HighBay01", "WaitingForGripperToLoad");
	}

	@Test
	void everyWhenExitIsTakenOnlyWhileItsConditionHolds() {
		Set<String> checked = new TreeSet<>();
		List<String> wrong = new ArrayList<>();
		for (long seed = 0; seed < 60; seed++) {
			Map<String, String> states = new HashMap<>();
			for (Machine machine : Machine.values()) {
				states.put(machine.machineName(), ModelState.initial(machine).tableName());
			}
			double interval = 0.5 + new Random(seed + 1_000).nextInt(26) / 10.0;
			SimulationEngine engine = traced(mixedParameters(300, interval, seed), new Random(seed),
					change -> {
						String machine = change.to().machine().machineName();
						String exit = machine + " " + change.from().tableName() + " " + change.to().tableName();
						assertEquals(change.from().tableName(), states.get(machine));
						Predicate<Map<String, String>> condition = CONDITIONS.get(exit);
						if (condition != null) {
							checked.add(exit);
							if (!condition.test(states)) {
								wrong.add(exit + " with " + states);
							}
						}
						states.put(machine, change.to().tableName());
					});
			engine.advanceTo(minutes(300));
		}

		assertEquals(List.of(), wrong);
		assertEquals(new TreeSet<>(CONDITIONS.keySet()), checked);
	}

	/** PLAN.md I-11: first the activities that end at an instant, in process order, then the rest. */
	@Test
	void activitiesThatEndAtTheSameInstantFinishFirstAndInProcessOrder() {
		int together = 0;
		for (int run = 0; run < 40; run++) {
			List<SimulationEngine.StateChange> changes = new ArrayList<>();
			// Equal multipliers: the whole seconds of the table often make activities end together.
			SimulationEngine engine = traced(parameters(300, 0.5 + run / 10.0), new Random(run),
					changes::add);
			engine.advanceTo(minutes(300));

			for (int i = 1; i < changes.size(); i++) {
				SimulationEngine.StateChange before = changes.get(i - 1);
				SimulationEngine.StateChange change = changes.get(i);
				// Only the end of an activity leaves one, so within an instant these must come first.
				if (change.atMicros() == before.atMicros() && change.from().isActivity()) {
					assertTrue(before.from().isActivity(), before + " came before " + change);
					assertTrue(before.to().machine().ordinal() < change.to().machine().ordinal(),
							before + " came before " + change);
					together++;
				}
			}
		}
		assertTrue(together > 0, "no two activities ever ended together");
	}

	/**
	 * SRS MOD-2: every package is created when it is due, g after the actual creation of the one before,
	 * or, if the sorting line is still occupied then, at the moment it empties.
	 *
	 * <p>Counting g from the time a package was due, instead of from its actual creation, gives other
	 * times only where a late package is followed by one that the sorting line is free for before it is
	 * due. Without overheating that never happened in such runs; the test requires that it does here.
	 */
	@Test
	void everyPackageIsCreatedWhenDueOrWhenTheSortingLineEmpties() {
		int onTime = 0;
		int late = 0;
		int onTimeAfterALateOne = 0;
		for (long seed = 0; seed < 100; seed++) {
			double interval = 0.5 + new Random(seed + 2_000).nextInt(36) / 10.0;
			long g = minutes(interval);
			List<SimulationEngine.StateChange> changes = new ArrayList<>();
			SimulationEngine engine = traced(mixedParameters(300, interval, seed), new Random(seed),
					changes::add);
			engine.advanceTo(minutes(300));
			// When the sorting line passed each package on: E1 is when VacuumGripper02 leaves P2.
			List<Long> passedOn = changes.stream().filter(change -> change.from() == ModelState.VG2_P2)
					.map(SimulationEngine.StateChange::atMicros).toList();
			List<Long> created = engine.packages().stream().map(SimulatedPackage::createdAtMicros).toList();

			boolean previousWasLate = false;
			for (int i = 1; i < created.size(); i++) {
				long due = created.get(i - 1) + g;
				long emptied = passedOn.get(i - 1);
				// At the later of the two: when it is due, or when the sorting line is empty.
				assertEquals(Math.max(due, emptied), created.get(i), "seed " + seed + ", package " + i);
				if (created.get(i) == due) {
					onTime++;
				}
				else {
					late++;
				}
				if (previousWasLate && emptied < due) {
					onTimeAfterALateOne++;
				}
				previousWasLate = created.get(i) > due;
			}
		}
		assertTrue(onTime > 100 && late > 100, "both cases should be common: " + onTime + " and " + late);
		System.out.println("packages on time " + onTime + ", late " + late + ", on time after a late one "
				+ onTimeAfterALateOne);
		assertTrue(onTimeAfterALateOne > 0, "the case that tells the two readings apart never happened");
	}

	/** An overheating event as reported, and the time at which its two phases are over. */
	private record Pause(Machine machine, long from, long to) {
	}

	/**
	 * Over runs in which heat arises by itself: the heat level stays from 0 to the threshold, a machine is
	 * shown as OVERHEATED exactly from each report until both phases are over, its state does not change
	 * meanwhile, and the counters are the numbers of reports.
	 */
	@Test
	void overheatingShowsForExactlyItsTwoPhasesAndNothingElseChangesTheMachineMeanwhile() {
		Random steps = new Random(11);
		int events = 0;
		int stillOverheated = 0;
		for (long seed = 0; seed < 40; seed++) {
			SimulationParameters parameters = mixedParameters(300, 1.0, seed);
			List<Pause> pauses = new ArrayList<>();
			List<SimulationEngine.StateChange> changes = new ArrayList<>();
			SimulationEngine engine = new SimulationEngine(parameters, new Random(seed), (machine, at) -> {
				double m = parameters.multiplier(machine);
				pauses.add(new Pause(machine, at, at + Math.round(30e6 / m) + Math.round(5e6 / m)));
			}, changes::add);

			while (!engine.ended()) {
				engine.advanceTo(engine.timeMicros() + seconds(steps.nextDouble() * 20));
				long now = engine.timeMicros();
				for (MachineStatus status : engine.machines()) {
					assertTrue(status.heatLevel() >= 0 && status.heatLevel() <= 20, status.toString());
					// What is due at a time has not happened when the engine has just been brought there.
					boolean expected = pauses.stream().anyMatch(pause -> pause.machine() == status.machine()
							&& now > pause.from() && now <= pause.to());
					assertEquals(expected, status.state() == MachineState.OVERHEATED,
							"seed " + seed + " at " + now + ": " + status);
					stillOverheated += expected ? 1 : 0;
					assertEquals(pauses.stream().filter(pause -> pause.machine() == status.machine()).count(),
							status.overheatingCounter());
				}
			}

			for (Pause pause : pauses) {
				List<SimulationEngine.StateChange> until = changes.stream()
						.filter(change -> change.to().machine() == pause.machine()
								&& change.atMicros() >= pause.from() && change.atMicros() < pause.to())
						.toList();
				// The receipt that caused it is the machine's last change until both phases are over: no "when"
				// exit and no end of an activity follows it. An activity may have ended just before it, at the
				// same instant.
				SimulationEngine.StateChange last = until.get(until.size() - 1);
				assertEquals(pause.from(), last.atMicros(), pause + ": " + until);
				assertTrue(Arrays.stream(TransferEdge.values()).anyMatch(edge -> edge.targetState() == last.from()),
						pause + " did not start with a receipt: " + until);
			}
			assertEquals(engine.machines().stream().mapToInt(MachineStatus::overheatingCounter).sum(),
					pauses.size());
			assertEquals(engine.results().overheatingEvents().values().stream().mapToInt(Integer::intValue).sum(),
					pauses.size());
			events += pauses.size();
		}
		assertTrue(events > 100 && stillOverheated > 100, "too little overheating to mean anything: " + events);
	}

	@Test
	void noMachineHoldsTwoPackagesAndNoPackageIsLost() {
		Random steps = new Random(7);
		boolean sawSecondVisit = false;
		for (long seed = 0; seed < 12; seed++) {
			SimulationEngine engine = new SimulationEngine(mixedParameters(120, 1.0, seed), new Random(seed));
			Map<Integer, Integer> lastPosition = new HashMap<>();
			while (!engine.ended()) {
				engine.advanceTo(engine.timeMicros() + seconds(steps.nextDouble() * 8));

				Map<Integer, Machine> holders = new HashMap<>();
				for (MachineStatus status : engine.machines()) {
					SimulatedPackage held = status.heldPackage();
					if (held != null) {
						assertEquals(null, holders.put(held.id(), status.machine()), "held twice: " + held);
						assertTrue(POSITIONS.get(status.machine()).contains(held.pathPosition()),
								status.toString());
						sawSecondVisit |= held.pathPosition() == 5;
					}
				}
				List<SimulatedPackage> packages = engine.packages();
				List<Integer> unfinished = new ArrayList<>();
				for (int id = 0; id < packages.size(); id++) {
					SimulatedPackage parcel = packages.get(id);
					assertEquals(id, parcel.id());
					assertTrue(parcel.pathPosition() >= lastPosition.getOrDefault(id, 0), "went back: " + parcel);
					lastPosition.put(id, parcel.pathPosition());
					if (!parcel.completed()) {
						unfinished.add(id);
					}
				}
				// Every package that is not completed is held by exactly one machine, and only those are held.
				assertEquals(unfinished, holders.keySet().stream().sorted().toList());
			}
			assertTrue(engine.results().completedPackages() > 20, "the line should have been busy");
		}
		assertTrue(sawSecondVisit);
	}
}
