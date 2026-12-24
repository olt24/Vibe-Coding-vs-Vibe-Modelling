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

/** The states and edges against a second copy of SRS Tables 4.2 and 4.1, typed from the document. */
class ModelTablesTest {

	// Machine, state, duration in simulated seconds at m = 1 or "-" for a wait state.
	private static final String TABLE_4_2 = """
			SortingLine01 WaitingIncoming -
			SortingLine01 Running 5.28
			SortingLine01 WaitingOutgoingRed -
			SortingLine01 WaitingOutgoingBlue -
			SortingLine01 WaitingOutgoingWhite -
			VacuumGripper02 P1 -
			VacuumGripper02 P1toP2 12
			VacuumGripper02 P2 -
			VacuumGripper02 P2toP3 16
			VacuumGripper02 P3 -
			VacuumGripper02 P3toP4 2
			VacuumGripper02 P4 -
			VacuumGripper02 P4toP2 3
			ConveyorBelt01 WaitingIncoming -
			ConveyorBelt01 WaitingGripper -
			ConveyorBelt01 Running 3.68
			ConveyorBelt01 WaitingOutgoing -
			VacuumGripper01 Idle -
			VacuumGripper01 IdleToConveyor 7
			VacuumGripper01 Conveyor -
			VacuumGripper01 ConveyorToMultiIncoming 5
			VacuumGripper01 MultiIncoming -
			VacuumGripper01 MultiIncomingToIdle2 5
			VacuumGripper01 Idle2 -
			VacuumGripper01 Idle2ToIdle3 3
			VacuumGripper01 Idle3 -
			VacuumGripper01 Idle3ToMultiOutgoing 15
			VacuumGripper01 MultiOutgoing -
			VacuumGripper01 MultiOutgoingToHighbay 6
			VacuumGripper01 Highbay -
			VacuumGripper01 HighbayToIdle3 3
			VacuumGripper01 Idle3ToConveyor 2
			MultiProcessing01 WaitingIncoming -
			MultiProcessing01 WaitingGripper -
			MultiProcessing01 Running 33
			MultiProcessing01 WaitingOutgoing -
			HighBay01 NotReadyToReceive -
			HighBay01 GettingReadyToReceive 32
			HighBay01 WaitingForGripperToLoad -
			HighBay01 StoringPacket 32
			""";

	// Edge, source, source states, target, target state.
	private static final String TABLE_4_1 = """
			E1 SortingLine01 WaitingOutgoingRed,WaitingOutgoingBlue,WaitingOutgoingWhite VacuumGripper02 P2
			E2 VacuumGripper02 P3 ConveyorBelt01 WaitingIncoming
			E3 ConveyorBelt01 WaitingOutgoing VacuumGripper01 Conveyor
			E4 VacuumGripper01 MultiIncoming MultiProcessing01 WaitingIncoming
			E5 MultiProcessing01 WaitingOutgoing VacuumGripper01 MultiOutgoing
			E6 VacuumGripper01 Highbay HighBay01 WaitingForGripperToLoad
			""";

	@Test
	void theStatesAreThoseOfTable42WithTheirNamesAndDurations() {
		List<String> actual = Arrays.stream(MachineState.values())
				.map(state -> state.machine().machineName() + " " + state.stateName() + " "
						+ (state.isActivity() ? seconds(state.durationMicros()) : "-"))
				.toList();

		assertEquals(TABLE_4_2.lines().toList(), actual);
		assertEquals(40, actual.size());
	}

	@Test
	void aTwinIsRunningDuringAnActivityAndIdleInAWaitState() {
		for (MachineState state : MachineState.values()) {
			assertEquals(state.isActivity() ? "RUNNING" : "IDLE", state.twinState().name(), state.name());
		}
	}

	@Test
	void theEdgesAreThoseOfTable41() {
		List<String> actual = Arrays.stream(TransferEdge.values())
				.map(edge -> {
					edge.sourceStates().forEach(state -> assertEquals(edge.source(), state.machine()));
					return edge.name() + " " + edge.source().machineName() + " "
							+ edge.sourceStates().stream().map(MachineState::stateName).collect(Collectors.joining(","))
							+ " " + edge.target().machineName() + " " + edge.targetState().stateName();
				})
				.toList();

		assertEquals(TABLE_4_1.lines().toList(), actual);
	}

	@Test
	void unusableParametersAreRefused() {
		for (int[] bad : new int[][] { { 0, 10 }, { -1, 10 }, { 525_601, 10 }, { 5, 0 }, { 5, -10 },
				{ 5, 100_001 } }) {
			assertThrows(IllegalArgumentException.class, () -> EngineParameters.of(bad[0], bad[1]),
					Arrays.toString(bad));
		}
		for (Machine machine : Machine.values()) {
			assertThrows(IllegalArgumentException.class, () -> EngineParameters.of(5, 10).withSpeed(machine, 0));
			assertThrows(IllegalArgumentException.class, () -> EngineParameters.of(5, 10).withSpeed(machine, 1_001));
		}
		Map<Machine, Integer> missingOne = new EnumMap<>(EngineParameters.of(5, 10).speedTenths());
		missingOne.remove(Machine.HIGH_BAY_01);
		IllegalArgumentException refused = assertThrows(IllegalArgumentException.class,
				() -> new EngineParameters(5, 10, missingOne));
		assertTrue(refused.getMessage().contains("HighBay01"), refused.getMessage());
	}

	@Test
	void parametersCannotBeChangedFromOutside() {
		Map<Machine, Integer> speeds = new EnumMap<>(EngineParameters.of(5, 10).speedTenths());
		EngineParameters parameters = new EngineParameters(5, 10, speeds);

		speeds.put(Machine.HIGH_BAY_01, 20);

		assertEquals(10, parameters.speedTenths().get(Machine.HIGH_BAY_01));
		assertThrows(UnsupportedOperationException.class,
				() -> parameters.speedTenths().put(Machine.HIGH_BAY_01, 20));
	}

	private static String seconds(long micros) {
		return micros % 1_000_000 == 0 ? Long.toString(micros / 1_000_000) : Double.toString(micros / 1e6);
	}
}
