package com.SE.Vibe.Coding_Base.simulation.engine;

import static org.assertj.core.api.Assertions.assertThat;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.TreeMap;
import java.util.function.BiPredicate;
import java.util.function.Function;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.SE.Vibe.Coding_Base.twin.PackageColor;
import org.junit.jupiter.api.Test;

/**
 * The exits of SRS Table 4.2 and the edges of Table 4.1. The expected values are
 * written with the machine and state names of the SRS.
 */
class ModelRulesTest {

	private static final String SL = "SortingLine01";
	private static final String VG2 = "VacuumGripper02";
	private static final String CB = "ConveyorBelt01";
	private static final String VG1 = "VacuumGripper01";
	private static final String MP = "MultiProcessing01";
	private static final String HB = "HighBay01";

	private static ModelState state(String machine, String name) {
		return Arrays.stream(ModelState.values())
				.filter(s -> s.machine().machineName().equals(machine) && s.stateName().equals(name))
				.findFirst().orElseThrow(() -> new AssertionError(machine + " " + name));
	}

	private static String describe(ModelState s) {
		return s.machine().machineName() + " " + s.stateName();
	}

	@Test
	void leavesEveryActivityAsTheTableSays() {
		List<String> exits = new ArrayList<>();
		for (ModelState activity : ModelState.values()) {
			if (activity.isActivity() && activity != ModelState.SORTING_LINE_RUNNING) {
				exits.add(describe(activity) + " > " + ModelRules.afterActivity(activity, null).stateName());
			}
		}

		assertThat(exits).containsExactly(
				VG2 + " P1toP2 > P2", VG2 + " P2toP3 > P3", VG2 + " P3toP4 > P4", VG2 + " P4toP2 > P2",
				CB + " Running > WaitingOutgoing",
				VG1 + " IdleToConveyor > Conveyor", VG1 + " ConveyorToMultiIncoming > MultiIncoming",
				VG1 + " MultiIncomingToIdle2 > Idle2", VG1 + " Idle2ToIdle3 > Idle3",
				VG1 + " Idle3ToMultiOutgoing > MultiOutgoing", VG1 + " MultiOutgoingToHighbay > Highbay",
				VG1 + " HighbayToIdle3 > Idle3", VG1 + " Idle3ToConveyor > Conveyor",
				MP + " Running > WaitingOutgoing",
				HB + " GettingReadyToReceive > WaitingForGripperToLoad", HB + " StoringPacket > NotReadyToReceive");
	}

	@Test
	void sendsTheSortingLineToTheOutgoingStateOfTheColour() {
		assertThat(Arrays.stream(PackageColor.values())
				.map(colour -> ModelRules.afterActivity(ModelState.SORTING_LINE_RUNNING, colour).stateName()))
				.containsExactly("WaitingOutgoingRed", "WaitingOutgoingBlue", "WaitingOutgoingWhite");
	}

	@Test
	void completesAPackageOnlyAfterStoringIt() {
		assertThat(Arrays.stream(ModelState.values()).filter(ModelRules::completesPackage))
				.containsExactly(state(HB, "StoringPacket"));
	}

	@Test
	void receivesOnlyWhereTheTableHasAnOnReceiveExit() {
		assertThat(exits(ModelRules::onReceive)).containsExactly(
				SL + " WaitingIncoming > Running", SL + " WaitingOutgoingRed > Running",
				SL + " WaitingOutgoingBlue > Running", SL + " WaitingOutgoingWhite > Running",
				VG2 + " P2 > P2toP3",
				CB + " WaitingIncoming > WaitingGripper",
				VG1 + " Conveyor > ConveyorToMultiIncoming", VG1 + " MultiOutgoing > MultiOutgoingToHighbay",
				MP + " WaitingIncoming > WaitingGripper",
				HB + " WaitingForGripperToLoad > StoringPacket");
	}

	@Test
	void ejectsOnlyWhereTheTableHasAnOnEjectExit() {
		assertThat(exits(ModelRules::onEject)).containsExactly(
				SL + " WaitingOutgoingRed > WaitingOutgoingRed", SL + " WaitingOutgoingBlue > WaitingOutgoingBlue",
				SL + " WaitingOutgoingWhite > WaitingOutgoingWhite",
				VG2 + " P3 > P3toP4",
				CB + " WaitingOutgoing > WaitingIncoming",
				VG1 + " MultiIncoming > MultiIncomingToIdle2", VG1 + " Highbay > HighbayToIdle3",
				MP + " WaitingOutgoing > WaitingIncoming");
	}

	private static List<String> exits(Function<ModelState, Optional<ModelState>> rule) {
		return Arrays.stream(ModelState.values())
				.flatMap(s -> rule.apply(s).map(next -> describe(s) + " > " + next.stateName()).stream())
				.toList();
	}

	/**
	 * So an overheating machine, which holds what it has just received, could not
	 * hand it on: only its activity and its "when" exit have to wait.
	 */
	@Test
	void leavesNoMachineAbleToHandOnInTheStateThatAReceiptLeadsTo() {
		Arrays.stream(ModelState.values()).flatMap(s -> ModelRules.onReceive(s).stream()).forEach(received ->
				assertThat(Arrays.stream(TransferEdge.values()).filter(edge -> edge.leaves(received)))
						.as(describe(received)).isEmpty());
	}

	@Test
	void hasTheSixEdgesOfTable41() {
		List<String> edges = new ArrayList<>();
		for (TransferEdge edge : TransferEdge.values()) {
			List<String> from = Arrays.stream(ModelState.values()).filter(edge::leaves).map(ModelState::stateName)
					.toList();
			List<String> to = Arrays.stream(ModelState.values()).filter(edge::arrives).map(ModelState::stateName)
					.toList();
			edges.add(edge + " " + edge.source().machineName() + " " + String.join("|", from) + " > "
					+ edge.target().machineName() + " " + String.join("|", to));
			// A source can hand on, and a target can take, in just those states.
			Arrays.stream(ModelState.values()).filter(edge::leaves)
					.forEach(s -> assertThat(ModelRules.onEject(s)).isPresent());
			Arrays.stream(ModelState.values()).filter(edge::arrives)
					.forEach(s -> assertThat(ModelRules.onReceive(s)).isPresent());
		}

		assertThat(edges).containsExactly(
				"E1 " + SL + " WaitingOutgoingRed|WaitingOutgoingBlue|WaitingOutgoingWhite > " + VG2 + " P2",
				"E2 " + VG2 + " P3 > " + CB + " WaitingIncoming",
				"E3 " + CB + " WaitingOutgoing > " + VG1 + " Conveyor",
				"E4 " + VG1 + " MultiIncoming > " + MP + " WaitingIncoming",
				"E5 " + MP + " WaitingOutgoing > " + VG1 + " MultiOutgoing",
				"E6 " + VG1 + " Highbay > " + HB + " WaitingForGripperToLoad");
	}

	/** The "when" exits of Table 4.2, written as the table words them. */
	private static String expectedWhenExit(ModelState current, Map<Machine, ModelState> states) {
		BiPredicate<String, String> in = (machine, name) ->
				states.get(Machine.byName(machine).orElseThrow()).stateName().equals(name);
		boolean sortingLineOutgoing = states.get(Machine.SORTING_LINE_01).stateName().startsWith("WaitingOutgoing");
		return switch (describe(current)) {
			case VG2 + " P1" -> in.test(CB, "WaitingIncoming") && sortingLineOutgoing ? "P1toP2" : null;
			case VG2 + " P4" -> in.test(CB, "WaitingIncoming") && sortingLineOutgoing ? "P4toP2" : null;
			case CB + " WaitingGripper" -> in.test(VG2, "P4") ? "Running" : null;
			case VG1 + " Idle" -> in.test(CB, "Running") && in.test(MP, "WaitingIncoming") ? "IdleToConveyor" : null;
			case VG1 + " Idle2" -> in.test(MP, "WaitingOutgoing") ? "Idle2ToIdle3" : null;
			case VG1 + " Idle3" -> {
				if (in.test(MP, "WaitingOutgoing") && in.test(HB, "WaitingForGripperToLoad")) {
					yield "Idle3ToMultiOutgoing";
				}
				if (in.test(CB, "WaitingOutgoing") && in.test(MP, "WaitingIncoming")) {
					yield "Idle3ToConveyor";
				}
				yield in.test(CB, "Running") && in.test(MP, "WaitingIncoming") ? "IdleToConveyor" : null;
			}
			case MP + " WaitingGripper" -> in.test(VG1, "Idle2") ? "Running" : null;
			case HB + " NotReadyToReceive" -> in.test(VG1, "Idle3") && in.test(MP, "WaitingOutgoing")
					? "GettingReadyToReceive" : null;
			default -> null;
		};
	}

	@Test
	void takesTheWhenExitsExactlyWhenTheTableSaysForEveryCombinationOfStates() {
		List<List<ModelState>> perMachine = Arrays.stream(Machine.values())
				.map(machine -> Arrays.stream(ModelState.values()).filter(s -> s.machine() == machine).toList())
				.toList();
		int combinations = perMachine.stream().mapToInt(List::size).reduce(1, (a, b) -> a * b);
		Map<String, Integer> taken = new TreeMap<>();
		for (int i = 0; i < combinations; i++) {
			Map<Machine, ModelState> states = new EnumMap<>(Machine.class);
			int rest = i;
			for (List<ModelState> choices : perMachine) {
				ModelState chosen = choices.get(rest % choices.size());
				states.put(chosen.machine(), chosen);
				rest /= choices.size();
			}
			for (ModelState current : states.values()) {
				Optional<ModelState> exit = ModelRules.whenExit(current, states::get);
				String expected = expectedWhenExit(current, states);
				if (!Objects.equals(exit.map(ModelState::stateName).orElse(null), expected)) {
					throw new AssertionError(describe(current) + " with " + states + ": " + exit + ", not " + expected);
				}
				exit.ifPresent(next -> {
					assertThat(next.machine()).isEqualTo(current.machine());
					assertThat(next.isActivity()).as("a when exit starts an activity").isTrue();
					taken.merge(describe(current) + " > " + next.stateName(), 1, Integer::sum);
				});
			}
		}

		assertThat(combinations).isEqualTo(38_400);
		// Every "when" exit of the table was taken in some combination.
		assertThat(taken.keySet()).hasSize(10);
	}

	@Test
	void takesTheFirstExitOfIdle3ThatHolds() {
		// (b) and (a) cannot both hold, as they need MultiProcessing01 in different states; nor (a) and (c).
		assertThat(idle3(state(CB, "WaitingOutgoing"), state(MP, "WaitingOutgoing"),
				state(HB, "WaitingForGripperToLoad"))).contains(state(VG1, "Idle3ToMultiOutgoing"));
		assertThat(idle3(state(CB, "WaitingOutgoing"), state(MP, "WaitingIncoming"),
				state(HB, "WaitingForGripperToLoad"))).contains(state(VG1, "Idle3ToConveyor"));
		assertThat(idle3(state(CB, "Running"), state(MP, "WaitingIncoming"),
				state(HB, "WaitingForGripperToLoad"))).contains(state(VG1, "IdleToConveyor"));
		assertThat(idle3(state(CB, "Running"), state(MP, "Running"), state(HB, "WaitingForGripperToLoad")))
				.isEmpty();
	}

	private static Optional<ModelState> idle3(ModelState conveyor, ModelState processing, ModelState highBay) {
		Map<Machine, ModelState> states = Map.of(Machine.CONVEYOR_BELT_01, conveyor, Machine.MULTI_PROCESSING_01,
				processing, Machine.HIGH_BAY_01, highBay);
		return ModelRules.whenExit(ModelState.GRIPPER_1_IDLE_3,
				machine -> states.getOrDefault(machine, ModelState.initial(machine)));
	}
}
