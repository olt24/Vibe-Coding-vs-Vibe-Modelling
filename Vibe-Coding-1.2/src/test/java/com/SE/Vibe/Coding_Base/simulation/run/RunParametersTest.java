package com.SE.Vibe.Coding_Base.simulation.run;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;

import java.math.BigDecimal;
import java.time.Duration;
import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.simulation.engine.EngineParameters;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

/** The run parameters and the ranges of SRS Table 3.2 (PLAN.md I-12). */
class RunParametersTest {

	/** The defaults of SRS Table 3.2, written as in PLAN.md "Parameter format". */
	private static final String DEFAULTS = "{\"simulationDays\":0,\"simulationHours\":2,\"simulationMinutes\":30,"
			+ "\"speedMultiplier\":2,\"packageGenerationInterval\":1.0,\"machinePowerMultipliers\":{"
			+ "\"SortingLine01\":1.0,\"VacuumGripper02\":1.0,\"ConveyorBelt01\":1.0,\"VacuumGripper01\":1.0,"
			+ "\"MultiProcessing01\":1.0,\"HighBay01\":1.0}}";

	@Test
	void theDefaultsAreAcceptedAndWrittenBackInTheSameForm() throws Exception {
		RunParameters parameters = RunParameters.parse(DEFAULTS);

		assertEquals(150, parameters.durationMinutes());
		assertEquals(DEFAULTS, new ObjectMapper().writeValueAsString(parameters));
		assertEquals(EngineParameters.of(150, 10), parameters.toEngineParameters());
	}

	@ParameterizedTest
	@CsvSource({
			"simulationDays, 0, 365", "simulationHours, 0, 8758", "simulationMinutes, 0, 525480",
			"speedMultiplier, 1, 500", "packageGenerationInterval, 1.0, 5.0",
			"SortingLine01, 0.5, 2.0", "VacuumGripper02, 0.5, 2.0", "ConveyorBelt01, 0.5, 2.0",
			"VacuumGripper01, 0.5, 2.0", "MultiProcessing01, 0.5, 2.0", "HighBay01, 0.5, 2.0"
	})
	void eachValueIsAcceptedAtItsLimits(String field, String smallest, String largest) {
		// Next to the defaults' 2 h 30 min, a duration part's largest value reaches exactly 365 days or less.
		String base = field.equals("simulationDays") ? with(with(DEFAULTS, "simulationHours", "0"),
				"simulationMinutes", "0") : DEFAULTS;
		if (!field.equals("simulationDays")) {
			RunParameters.parse(with(base, field, smallest));
		}
		else {
			RunParameters.parse(with(with(base, "simulationMinutes", "1"), field, smallest));
		}
		RunParameters.parse(with(base, field, largest));
	}

	@Test
	void theDurationMayBeOneMinuteTo365DaysHoweverItIsSplit() {
		String zero = with(with(DEFAULTS, "simulationHours", "0"), "simulationMinutes", "0");

		assertEquals(1, RunParameters.parse(with(zero, "simulationMinutes", "1")).durationMinutes());
		assertEquals(525_600, RunParameters.parse(with(zero, "simulationDays", "365")).durationMinutes());
		assertEquals(525_600, RunParameters.parse(with(zero, "simulationMinutes", "525600")).durationMinutes());
		assertEquals(525_600, RunParameters.parse(with(with(with(zero, "simulationDays", "364"),
				"simulationHours", "23"), "simulationMinutes", "60")).durationMinutes());
		assertMessage(with(with(zero, "simulationDays", "365"), "simulationMinutes", "1"), "simulated duration");
		// A single part that is too long on its own is named.
		assertMessage(with(zero, "simulationMinutes", "525601"), "simulationMinutes");
		assertMessage(zero, "simulated duration");
	}

	@ParameterizedTest
	@CsvSource({
			"simulationDays, -1", "simulationDays, 366000", "simulationHours, -1", "simulationHours, 1.5",
			"simulationMinutes, -30", "simulationMinutes, 525601", "speedMultiplier, 0", "speedMultiplier, 501",
			"speedMultiplier, 2.5", "speedMultiplier, -2", "packageGenerationInterval, 0.9",
			"packageGenerationInterval, 5.1", "packageGenerationInterval, 1.05",
			"packageGenerationInterval, 1.00000000000000001", "packageGenerationInterval, 0",
			"SortingLine01, 0.4", "HighBay01, 2.1", "VacuumGripper01, 1.15", "ConveyorBelt01, 1.9999999999999999999"
	})
	void aValueOutsideItsRangeOrWithTooManyDecimalsIsRefusedByName(String field, String value) {
		assertMessage(with(DEFAULTS, field, value), field);
	}

	@ParameterizedTest
	@ValueSource(strings = { "\"2\"", "true", "null", "[2]", "{}" })
	void aValueThatIsNotANumberIsRefused(String value) {
		for (String field : List.of("simulationHours", "speedMultiplier", "packageGenerationInterval",
				"HighBay01")) {
			assertMessage(with(DEFAULTS, field, value), field);
		}
	}

	@Test
	void numbersCountByTheirValueNotBySpelling() {
		String spelled = with(with(with(with(DEFAULTS, "speedMultiplier", "2.00"), "simulationHours", "2e0"),
				"packageGenerationInterval", "15E-1"), "HighBay01", "2");

		RunParameters parameters = RunParameters.parse(spelled);

		assertEquals(2, parameters.speedMultiplier());
		assertEquals(2, parameters.simulationHours());
		assertEquals(new BigDecimal("1.5"), parameters.packageGenerationInterval());
		assertEquals(new BigDecimal("2.0"), parameters.machinePowerMultipliers().get("HighBay01"));
	}

	@Test
	void enormousNumbersAreRefusedAtOnce() {
		assertTimeoutPreemptively(Duration.ofSeconds(2), () -> {
			for (String huge : List.of("1e999999999", "-1e999999999", "1e-999999999", "9".repeat(900),
					"1." + "0".repeat(900) + "1")) {
				assertThrows(InvalidParametersException.class,
						() -> RunParameters.parse(with(DEFAULTS, "speedMultiplier", huge)), huge);
				assertThrows(InvalidParametersException.class,
						() -> RunParameters.parse(with(DEFAULTS, "packageGenerationInterval", huge)), huge);
			}
		});
	}

	@Test
	void everyFieldAndEveryMachineIsRequiredAndNothingElseAllowed() {
		for (String field : List.of("simulationDays", "simulationHours", "simulationMinutes", "speedMultiplier",
				"packageGenerationInterval", "machinePowerMultipliers")) {
			assertMessage(DEFAULTS.replace("\"" + field + "\"", "\"other\""), field);
		}
		for (Machine machine : Machine.values()) {
			assertMessage(DEFAULTS.replace("\"" + machine.machineName() + "\"", "\"PunchingMachine01\""),
					machine.machineName());
		}
		assertMessage(DEFAULTS.replace("\"simulationDays\":0", "\"simulationDays\":0,\"seed\":1"), "unknown field");
		assertMessage(DEFAULTS.replace("\"HighBay01\":1.0", "\"HighBay01\":1.0,\"Extra\":1.0"), "unknown field");
		assertMessage(DEFAULTS.replaceAll("\"machinePowerMultipliers\":\\{.*\\}\\}",
				"\"machinePowerMultipliers\":1.0}"), "machinePowerMultipliers");
	}

	@ParameterizedTest
	@ValueSource(strings = { "", "   ", "null", "[]", "5", "\"text\"", "{", "{\"simulationDays\":0} extra",
			"{\"simulationDays\":0,\"simulationDays\":1}", "{\"simulationDays\":NaN}" })
	void aBodyThatIsNotOneJsonObjectIsRefused(String body) {
		assertMessage(body, "JSON object");
	}

	@Test
	void aBodyThatIsFarTooLongIsRefusedUnread() {
		assertMessage(DEFAULTS + " ".repeat(10_000), "longer than");
	}

	@Test
	void theVectorIsInTheOrderOfOpt3WhichIsNotProcessOrder() {
		String different = with(with(with(with(with(with(with(DEFAULTS, "packageGenerationInterval", "3.3"),
				"SortingLine01", "0.5"), "VacuumGripper02", "0.6"), "ConveyorBelt01", "0.7"),
				"VacuumGripper01", "0.8"), "MultiProcessing01", "0.9"), "HighBay01", "1.1");

		RunParameters parameters = RunParameters.parse(different);

		assertEquals("[3.3, 0.5, 0.7, 0.8, 0.6, 0.9, 1.1]", parameters.parameterVector().toString());
		Map<Machine, Integer> speeds = parameters.toEngineParameters().speedTenths();
		assertEquals(List.of(5, 6, 7, 8, 9, 11), List.copyOf(speeds.values()), "the engine's are in process order");
		assertEquals(33, parameters.toEngineParameters().packageIntervalTenths());
	}

	private static void assertMessage(String json, String expected) {
		InvalidParametersException refused = assertThrows(InvalidParametersException.class,
				() -> RunParameters.parse(json), json);
		assertTrue(refused.getMessage().contains(expected), refused.getMessage());
	}

	/** The JSON with one value, also one of a machine, replaced by the given text. */
	private static String with(String json, String field, String value) {
		String replaced = json.replaceFirst("(\"" + field + "\":)[^,}]+", "$1" + value.replace("$", "\\$"));
		if (replaced.equals(json) && !json.contains("\"" + field + "\":" + value)) {
			throw new AssertionError("nothing replaced for " + field);
		}
		return replaced;
	}
}
