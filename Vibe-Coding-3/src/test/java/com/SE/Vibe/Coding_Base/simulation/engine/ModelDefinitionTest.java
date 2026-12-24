package com.SE.Vibe.Coding_Base.simulation.engine;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Arrays;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

/** The model's data against the tables of the SRS, written here a second time from its pages. */
class ModelDefinitionTest {

	@ParameterizedTest
	@CsvSource(delimiter = '|', value = {
			"SortingLine01 | WaitingIncoming, Running=5.28, WaitingOutgoingRed, WaitingOutgoingBlue, "
					+ "WaitingOutgoingWhite",
			"VacuumGripper02 | P1, P1toP2=12, P2, P2toP3=16, P3, P3toP4=2, P4, P4toP2=3",
			"ConveyorBelt01 | WaitingIncoming, WaitingGripper, Running=3.68, WaitingOutgoing",
			"VacuumGripper01 | Idle, IdleToConveyor=7, Conveyor, ConveyorToMultiIncoming=5, MultiIncoming, "
					+ "MultiIncomingToIdle2=5, Idle2, Idle2ToIdle3=3, Idle3, Idle3ToMultiOutgoing=15, MultiOutgoing, "
					+ "MultiOutgoingToHighbay=6, Highbay, HighbayToIdle3=3, Idle3ToConveyor=2",
			"MultiProcessing01 | WaitingIncoming, WaitingGripper, Running=33, WaitingOutgoing",
			"HighBay01 | NotReadyToReceive, GettingReadyToReceive=32, WaitingForGripperToLoad, StoringPacket=32" })
	void everyStateHasTheNameAndDurationOfTable42(String machineName, String expected) {
		Machine machine = Machine.byName(machineName).orElseThrow();

		String actual = Arrays.stream(ModelState.values())
				.filter(state -> state.machine() == machine)
				.map(state -> state.isActivity()
						? state.tableName() + "=" + seconds(state.durationMillis())
						: state.tableName())
				.collect(Collectors.joining(", "));

		assertEquals(expected, actual);
		// The first row of a machine is the one marked initial.
		assertEquals(expected.split(", ")[0], ModelState.initial(machine).tableName());
	}

	@Test
	void theEdgesAreThoseOfTable41() {
		List<String> edges = Arrays.stream(TransferEdge.values())
				.map(edge -> edge.name() + " " + edge.source().machineName() + " "
						+ edge.sourceStates().stream().sorted().map(ModelState::tableName)
								.collect(Collectors.joining("/"))
						+ " > " + edge.target().machineName() + " " + edge.targetState().tableName())
				.toList();

		assertEquals(List.of(
				"E1 SortingLine01 WaitingOutgoingRed/WaitingOutgoingBlue/WaitingOutgoingWhite > VacuumGripper02 P2",
				"E2 VacuumGripper02 P3 > ConveyorBelt01 WaitingIncoming",
				"E3 ConveyorBelt01 WaitingOutgoing > VacuumGripper01 Conveyor",
				"E4 VacuumGripper01 MultiIncoming > MultiProcessing01 WaitingIncoming",
				"E5 MultiProcessing01 WaitingOutgoing > VacuumGripper01 MultiOutgoing",
				"E6 VacuumGripper01 Highbay > HighBay01 WaitingForGripperToLoad"), edges);
		assertTrue(Arrays.stream(TransferEdge.values())
				.allMatch(edge -> edge.sourceStates().stream().allMatch(state -> state.machine() == edge.source())));
	}

	@Test
	void theConstantsAreThoseOfTable13() {
		assertEquals(24, ModelConstants.IDLE_ENERGY_USAGE);
		assertEquals(120, ModelConstants.ACTIVE_ENERGY_USAGE);
		assertEquals(60, ModelConstants.RESTART_ENERGY_USAGE);
		assertEquals(20, ModelConstants.HEAT_THRESHOLD);
		assertEquals(180_000, ModelConstants.COOLING_INTERVAL_MS);
		assertEquals(30_000, ModelConstants.OVERHEAT_TIMEOUT);
		assertEquals(5_000, ModelConstants.RESTART_TIME);
		assertEquals(100, ModelConstants.MAX_PACKETS);
	}

	@ParameterizedTest
	@CsvSource({ "0, 10", "-1, 10", "5256001, 10", "10, 0", "10, -5" })
	void unusableDurationsAndIntervalsAreRejected(int minutes, int intervalTenths) {
		assertThrows(IllegalArgumentException.class,
				() -> SimulationParameters.withDefaultMultipliers(minutes, intervalTenths));
	}

	@ParameterizedTest
	@ValueSource(doubles = { 0, -1, 0.0009, 1001, Double.NaN, Double.POSITIVE_INFINITY })
	void unusableMultipliersAreRejected(double multiplier) {
		SimulationParameters parameters = SimulationParameters.withDefaultMultipliers(5, 50);

		IllegalArgumentException error = assertThrows(IllegalArgumentException.class,
				() -> parameters.withMultiplier(Machine.HIGH_BAY_01, multiplier));

		assertTrue(error.getMessage().contains("HighBay01"), error.getMessage());
	}

	@Test
	void everyMachineNeedsAMultiplier() {
		Map<Machine, Double> five = new EnumMap<>(Machine.class);
		five.putAll(SimulationParameters.withDefaultMultipliers(5, 50).powerMultipliers());
		five.remove(Machine.CONVEYOR_BELT_01);

		assertThrows(IllegalArgumentException.class, () -> new SimulationParameters(5, 50, five));
		assertThrows(IllegalArgumentException.class, () -> new SimulationParameters(5, 50, Map.of()));
	}

	private static String seconds(int millis) {
		return millis % 1_000 == 0 ? Integer.toString(millis / 1_000)
				: Double.toString(millis / 1_000.0);
	}
}
