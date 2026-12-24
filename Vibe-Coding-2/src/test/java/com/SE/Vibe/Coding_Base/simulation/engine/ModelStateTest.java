package com.SE.Vibe.Coding_Base.simulation.engine;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.EnumMap;
import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.twin.Machine;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

class ModelStateTest {

	/** SRS Table 4.2: machine, state and, for an activity, its duration in seconds. */
	private static final List<String> TABLE_4_2 = List.of(
			"SortingLine01 WaitingIncoming", "SortingLine01 Running 5.28", "SortingLine01 WaitingOutgoingRed",
			"SortingLine01 WaitingOutgoingBlue", "SortingLine01 WaitingOutgoingWhite",
			"VacuumGripper02 P1", "VacuumGripper02 P1toP2 12", "VacuumGripper02 P2", "VacuumGripper02 P2toP3 16",
			"VacuumGripper02 P3", "VacuumGripper02 P3toP4 2", "VacuumGripper02 P4", "VacuumGripper02 P4toP2 3",
			"ConveyorBelt01 WaitingIncoming", "ConveyorBelt01 WaitingGripper", "ConveyorBelt01 Running 3.68",
			"ConveyorBelt01 WaitingOutgoing",
			"VacuumGripper01 Idle", "VacuumGripper01 IdleToConveyor 7", "VacuumGripper01 Conveyor",
			"VacuumGripper01 ConveyorToMultiIncoming 5", "VacuumGripper01 MultiIncoming",
			"VacuumGripper01 MultiIncomingToIdle2 5", "VacuumGripper01 Idle2", "VacuumGripper01 Idle2ToIdle3 3",
			"VacuumGripper01 Idle3", "VacuumGripper01 Idle3ToMultiOutgoing 15", "VacuumGripper01 MultiOutgoing",
			"VacuumGripper01 MultiOutgoingToHighbay 6", "VacuumGripper01 Highbay", "VacuumGripper01 HighbayToIdle3 3",
			"VacuumGripper01 Idle3ToConveyor 2",
			"MultiProcessing01 WaitingIncoming", "MultiProcessing01 WaitingGripper", "MultiProcessing01 Running 33",
			"MultiProcessing01 WaitingOutgoing",
			"HighBay01 NotReadyToReceive", "HighBay01 GettingReadyToReceive 32", "HighBay01 WaitingForGripperToLoad",
			"HighBay01 StoringPacket 32");

	@Test
	void hasExactlyTheStatesAndDurationsOfTable42() {
		List<String> states = Arrays.stream(ModelState.values())
				.map(state -> state.machine().machineName() + " " + state.stateName()
						+ (state.isActivity() ? " " + seconds(state.baseMicros()) : ""))
				.toList();

		assertThat(states).containsExactlyElementsOf(TABLE_4_2);
	}

	@Test
	void startsEachMachineInItsInitialState() {
		assertThat(Arrays.stream(Machine.values()).map(ModelState::initial).map(ModelState::stateName))
				.containsExactly("WaitingIncoming", "P1", "WaitingIncoming", "Idle", "WaitingIncoming",
						"NotReadyToReceive");
	}

	@Test
	void dividesAnActivityByTheSpeedMultiplier() {
		assertThat(ModelState.SORTING_LINE_RUNNING.durationMicros(10)).isEqualTo(5_280_000);
		assertThat(ModelState.PROCESSING_RUNNING.durationMicros(20)).isEqualTo(16_500_000);
		assertThat(ModelState.PROCESSING_RUNNING.durationMicros(5)).isEqualTo(66_000_000);
		// 5.28 / 0.7 = 7.542857142857...
		assertThat(ModelState.SORTING_LINE_RUNNING.durationMicros(7)).isEqualTo(7_542_857);
		// 3.68 / 1.1 = 3.345454545454...
		assertThat(ModelState.CONVEYOR_RUNNING.durationMicros(11)).isEqualTo(3_345_455);
		assertThatThrownBy(() -> ModelState.GRIPPER_1_IDLE.durationMicros(10)).isInstanceOf(IllegalStateException.class);
	}

	private static Map<Machine, Double> all(double multiplier) {
		Map<Machine, Double> multipliers = new EnumMap<>(Machine.class);
		for (Machine machine : Machine.values()) {
			multipliers.put(machine, multiplier);
		}
		return multipliers;
	}

	@Test
	void holdsDecimalsAsExactTenths() {
		SimulationParameters parameters = SimulationParameters.of(60, 1.5, all(0.7));

		assertThat(parameters.generationIntervalTenths()).isEqualTo(15);
		assertThat(parameters.generationIntervalMicros()).isEqualTo(90_000_000);
		assertThat(parameters.multiplierTenths(Machine.HIGH_BAY_01)).isEqualTo(7);
		assertThat(parameters.durationMicros()).isEqualTo(3_600_000_000L);
		assertThat(SimulationParameters.of(525_600, 5.0, all(2.0)).durationMicros()).isEqualTo(31_536_000_000_000L);
	}

	@ParameterizedTest
	@ValueSource(doubles = { 1.25, 0.30000000000000004, 0, -1.5, Double.NaN, Double.POSITIVE_INFINITY, 1e12 })
	void rejectsAnIntervalOrMultiplierThatIsNoPositiveNumberOfTenths(double value) {
		assertThatThrownBy(() -> SimulationParameters.of(60, value, all(1.0)))
				.isInstanceOf(IllegalArgumentException.class)
				.hasMessageStartingWith("The package generation interval must be");
		Map<Machine, Double> multipliers = all(1.0);
		multipliers.put(Machine.CONVEYOR_BELT_01, value);
		assertThatThrownBy(() -> SimulationParameters.of(60, 1.0, multipliers))
				.isInstanceOf(IllegalArgumentException.class)
				.hasMessageStartingWith("The speed multiplier of ConveyorBelt01 must be");
	}

	@ParameterizedTest
	@ValueSource(ints = { 0, -5 })
	void rejectsADurationThatIsNotPositive(int minutes) {
		assertThatThrownBy(() -> SimulationParameters.of(minutes, 1.0, all(1.0)))
				.hasMessage("The duration must be positive");
	}

	@Test
	void rejectsAMissingMultiplier() {
		Map<Machine, Double> multipliers = all(1.0);
		multipliers.remove(Machine.HIGH_BAY_01);

		assertThatThrownBy(() -> SimulationParameters.of(60, 1.0, multipliers))
				.hasMessage("No speed multiplier for HighBay01");
	}

	private static String seconds(long micros) {
		return BigDecimal.valueOf(micros, 6).stripTrailingZeros().toPlainString();
	}
}
