package com.SE.Vibe.Coding_Base.simulation.run;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import java.math.BigDecimal;
import java.util.stream.Stream;

import com.SE.Vibe.Coding_Base.simulation.engine.SimulationParameters;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.MethodSource;
import org.junit.jupiter.params.provider.ValueSource;

class RunParametersTest {

	/** The example of the parameter format in PLAN.md, with different multipliers. */
	private static final String EXAMPLE = """
			{"simulationDays":0,"simulationHours":2,"simulationMinutes":30,"speedMultiplier":2,
			 "packageGenerationInterval":1.0,"machinePowerMultipliers":{"HighBay01":0.6,"SortingLine01":1.1,
			 "VacuumGripper02":1.2,"ConveyorBelt01":1.3,"VacuumGripper01":1.4,"MultiProcessing01":1.5}}""";

	@Test
	void readsTheParameterFormat() {
		RunParameters parameters = RunParameters.parse(EXAMPLE);

		assertThat(parameters.durationMinutes()).isEqualTo(150);
		assertThat(parameters.speedMultiplier()).isEqualTo(2);
		SimulationParameters model = parameters.engineParameters();
		assertThat(model.durationMinutes()).isEqualTo(150);
		assertThat(model.generationIntervalTenths()).isEqualTo(10);
		assertThat(model.multiplierTenths(Machine.VACUUM_GRIPPER_02)).isEqualTo(12);
		assertThat(model.multiplierTenths(Machine.HIGH_BAY_01)).isEqualTo(6);
	}

	@Test
	void givesTheParameterVectorInTheOrderOfOpt3() {
		// g, SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01
		assertThat(RunParameters.parse(EXAMPLE).vector()).extracting(BigDecimal::toPlainString)
				.containsExactly("1.0", "1.1", "1.3", "1.4", "1.2", "1.5", "0.6");
	}

	@Test
	void writesTheSameFormatWithTheMachinesInProcessOrderAndOneDecimal() throws Exception {
		String written = new ObjectMapper().writeValueAsString(
				RunParameters.parse(Runs.body(1, 0, 0, 500, "3", "2")));

		assertThat(written).isEqualTo("{\"simulationDays\":1,\"simulationHours\":0,\"simulationMinutes\":0,"
				+ "\"speedMultiplier\":500,\"packageGenerationInterval\":3.0,\"machinePowerMultipliers\":"
				+ "{\"SortingLine01\":2.0,\"VacuumGripper02\":2.0,\"ConveyorBelt01\":2.0,\"VacuumGripper01\":2.0,"
				+ "\"MultiProcessing01\":2.0,\"HighBay01\":2.0}}");
		assertThat(RunParameters.parse(written)).isEqualTo(RunParameters.parse(Runs.body(1, 0, 0, 500, "3.0", "2.0")));
	}

	@ParameterizedTest
	@CsvSource({
			// days, hours, minutes, speed, g, m, expected minutes
			"0, 0, 1, 1, 1.0, 0.5, 1",
			"365, 0, 0, 500, 5.0, 2.0, 525600",
			"0, 8760, 0, 1, 1.0, 1.0, 525600",
			"0, 0, 525600, 1, 1.0, 1.0, 525600",
			"0, 0, 90, 2, 1.5, 1.9, 90",
			"1, 25, 61, 2, 4.9, 0.7, 3001",
	})
	void acceptsTheValuesOfTable32(int days, int hours, int minutes, int speed, String interval, String multiplier,
			int expected) {
		assertThat(RunParameters.parse(Runs.body(days, hours, minutes, speed, interval, multiplier)).durationMinutes())
				.isEqualTo(expected);
	}

	@Test
	void acceptsAWholeOrTrailingZeroWrittenAsADecimal() {
		RunParameters parameters = RunParameters.parse(EXAMPLE.replace("\"simulationHours\":2", "\"simulationHours\":2.0")
				.replace("\"speedMultiplier\":2", "\"speedMultiplier\":20.00")
				.replace("\"packageGenerationInterval\":1.0", "\"packageGenerationInterval\":1.50"));

		assertThat(parameters.speedMultiplier()).isEqualTo(20);
		assertThat(parameters.packageGenerationInterval()).isEqualTo(new BigDecimal("1.5"));
	}

	static Stream<Arguments> invalid() {
		return Stream.of(
				change("\"simulationDays\":0", "\"simulationDays\":-1", "simulationDays must be a whole number of 0 or more"),
				change("\"simulationHours\":2", "\"simulationHours\":2.5", "simulationHours must be a whole number of 0 or more"),
				change("\"simulationMinutes\":30", "\"simulationMinutes\":\"30\"", "simulationMinutes must be a number"),
				change("\"simulationMinutes\":30", "\"simulationMinutes\":null", "simulationMinutes must be a number"),
				change("\"simulationDays\":0,", "", "simulationDays is missing"),
				change("\"simulationDays\":0", "\"simulationDays\":366", "The duration must be from 1 minute to 365 days"),
				change("\"simulationDays\":0", "\"simulationDays\":1e30", "The duration must be from 1 minute to 365 days"),
				change("\"simulationHours\":2,\"simulationMinutes\":30", "\"simulationHours\":0,\"simulationMinutes\":0",
						"The duration must be from 1 minute to 365 days"),
				change("\"simulationMinutes\":30", "\"simulationMinutes\":525481", "The duration must be from 1 minute to 365 days"),
				change("\"speedMultiplier\":2", "\"speedMultiplier\":0", "speedMultiplier must be a whole number from 1 to 500"),
				change("\"speedMultiplier\":2", "\"speedMultiplier\":501", "speedMultiplier must be a whole number from 1 to 500"),
				change("\"speedMultiplier\":2", "\"speedMultiplier\":2.5", "speedMultiplier must be a whole number from 1 to 500"),
				change("\"speedMultiplier\":2", "\"speedMultiplier\":true", "speedMultiplier must be a number"),
				change("\"packageGenerationInterval\":1.0", "\"packageGenerationInterval\":0.9",
						"packageGenerationInterval must be from 1.0 to 5.0 with at most one decimal"),
				change("\"packageGenerationInterval\":1.0", "\"packageGenerationInterval\":5.1",
						"packageGenerationInterval must be from 1.0 to 5.0 with at most one decimal"),
				change("\"packageGenerationInterval\":1.0", "\"packageGenerationInterval\":1.25",
						"packageGenerationInterval must be from 1.0 to 5.0 with at most one decimal"),
				change("\"packageGenerationInterval\":1.0", "\"packageGenerationInterval\":1.00000000000000000001",
						"packageGenerationInterval must be from 1.0 to 5.0 with at most one decimal"),
				change("\"HighBay01\":0.6", "\"HighBay01\":0.4",
						"machinePowerMultipliers.HighBay01 must be from 0.5 to 2.0 with at most one decimal"),
				change("\"HighBay01\":0.6", "\"HighBay01\":2.1",
						"machinePowerMultipliers.HighBay01 must be from 0.5 to 2.0 with at most one decimal"),
				change("\"SortingLine01\":1.1", "\"SortingLine01\":1.15",
						"machinePowerMultipliers.SortingLine01 must be from 0.5 to 2.0 with at most one decimal"),
				change("\"SortingLine01\":1.1", "\"SortingLine01\":\"1.1\"",
						"machinePowerMultipliers.SortingLine01 must be a number"),
				change("\"HighBay01\":0.6,", "", "machinePowerMultipliers.HighBay01 is missing"),
				change("\"HighBay01\":0.6", "\"HighBay01\":0.6,\"PunchingMachine01\":1.0",
						"Unknown machine in machinePowerMultipliers: PunchingMachine01"),
				change("\"speedMultiplier\":2", "\"speedMultiplier\":2,\"speed\":3", "Unknown field: speed"));
	}

	private static Arguments change(String from, String to, String message) {
		assertThat(EXAMPLE).contains(from);
		return Arguments.of(EXAMPLE.replace(from, to), message);
	}

	@ParameterizedTest
	@MethodSource("invalid")
	void namesWhatIsWrong(String body, String message) {
		assertThatThrownBy(() -> RunParameters.parse(body)).isInstanceOf(InvalidRunParametersException.class)
				.hasMessage(message);
	}

	@ParameterizedTest
	@ValueSource(strings = { "", "[]", "3", "null", "{", "{} {}", "not json",
			"{\"simulationDays\":0,\"simulationDays\":1}" })
	void refusesAnythingButOneJsonObject(String body) {
		assertThatThrownBy(() -> RunParameters.parse(body))
				.hasMessage("The body must be one JSON object with the run parameters");
	}

	@Test
	void refusesNoBodyAndMultipliersThatAreNoObject() {
		assertThatThrownBy(() -> RunParameters.parse(null))
				.hasMessage("The body must be one JSON object with the run parameters");
		assertThatThrownBy(() -> RunParameters.parse(EXAMPLE.replaceAll("\"machinePowerMultipliers\":\\{[^}]*\\}",
				"\"machinePowerMultipliers\":1.0")))
				.hasMessage("machinePowerMultipliers must be an object with a value for each machine");
	}
}
