package com.SE.Vibe.Coding_Base.simulation.run;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.math.BigDecimal;
import java.time.Duration;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

import com.SE.Vibe.Coding_Base.simulation.run.RunParametersParser.InvalidParametersException;
import com.SE.Vibe.Coding_Base.twin.Machine;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

/** SRS Table 3.2 as PLAN.md I-12 reads it. */
class RunParametersParserTest {

	/** The defaults of Table 3.2. */
	private static final String DEFAULTS = Runs.body("0", "2", "30", "2", "1.0", "1.0");

	@Test
	void readsTheDefaultsOfTable32() {
		RunParameters parameters = RunParametersParser.parse(DEFAULTS);

		assertEquals(150, parameters.durationMinutes());
		assertEquals(2, parameters.speedMultiplier());
		assertEquals(10, parameters.packageIntervalTenths());
		assertEquals(List.of(10, 10, 10, 10, 10, 10), List.copyOf(parameters.multiplierTenths().values()));
		assertEquals(150, parameters.engineParameters().durationMinutes());
	}

	@ParameterizedTest(name = "days {0}, hours {1}, minutes {2}, s {3}, g {4}, m {5}")
	@CsvSource({
			"0, 0, 1, 1, 1.0, 0.5", "365, 0, 0, 500, 5.0, 2.0", "0, 8760, 0, 1, 1, 1",
			"0, 0, 525600, 500, 5, 2", "364, 23, 60, 250, 2.5, 1.3",
			// A whole number may be written with a decimal point, and one decimal with zeros after it.
			"0.0, 2.0, 30.0, 2.0, 1.50, 1.20", "0, 0, 1e1, 5e2, 1.5E0, 5e-1" })
	void acceptsEveryValueWithinTheRanges(String days, String hours, String minutes, String speed,
			String interval, String multiplier) {
		RunParameters parameters = RunParametersParser.parse(
				Runs.body(days, hours, minutes, speed, interval, multiplier));

		assertTrue(parameters.durationMinutes() >= 1 && parameters.durationMinutes() <= 525_600);
		assertEquals(new BigDecimal(speed).intValueExact(), parameters.speedMultiplier());
		assertEquals(new BigDecimal(interval).movePointRight(1).intValueExact(),
				parameters.packageIntervalTenths());
	}

	@ParameterizedTest(name = "{0} = {1}")
	@CsvSource({
			"simulationDays, -1", "simulationDays, 366", "simulationHours, -1", "simulationHours, 8761",
			"simulationMinutes, -1", "simulationMinutes, 525601",
			"speedMultiplier, 0", "speedMultiplier, 501", "speedMultiplier, -2",
			"packageGenerationInterval, 0.9", "packageGenerationInterval, 5.1", "packageGenerationInterval, 0",
			"machinePowerMultipliers.HighBay01, 0.4", "machinePowerMultipliers.HighBay01, 2.1" })
	void rejectsAValueOutOfRangeNamingTheParameter(String name, String value) {
		assertRejected(with(name, value), name + " must be from ");
	}

	@ParameterizedTest(name = "{0} = {1}")
	@CsvSource({
			"simulationDays, 1.5", "simulationHours, 0.1", "simulationMinutes, 30.000000000000000001",
			"speedMultiplier, 2.5", "speedMultiplier, 1.0000000000000000000001" })
	void rejectsAFractionWhereAWholeNumberIsNeeded(String name, String value) {
		assertRejected(with(name, value), name + " must be a whole number");
	}

	@ParameterizedTest(name = "{0} = {1}")
	@CsvSource({
			"packageGenerationInterval, 1.25", "packageGenerationInterval, 1.00000000000000000001",
			"machinePowerMultipliers.SortingLine01, 0.55",
			// As a binary floating-point number this would be exactly 1.3.
			"machinePowerMultipliers.SortingLine01, 1.30000000000000004" })
	void rejectsMoreThanOneDecimal(String name, String value) {
		assertRejected(with(name, value), name + " must have at most one decimal");
	}

	@ParameterizedTest(name = "{0} = {1}")
	@CsvSource(quoteCharacter = '~', value = {
			"simulationDays, \"1\"", "speedMultiplier, true", "speedMultiplier, null",
			"packageGenerationInterval, \"1.0\"", "simulationMinutes, [30]", "simulationHours, {}",
			"machinePowerMultipliers.ConveyorBelt01, \"1\"" })
	void rejectsWhatIsNotANumber(String name, String value) {
		assertRejected(with(name, value), name + " must be a number");
	}

	/** Such a number must be checked without ever being written out in full. */
	@ParameterizedTest
	@ValueSource(strings = { "1e999999999", "-1e999999999", "1e-999999999", "9999999999999999999999999",
			"1e2147483647", "1e99999999999999999999" })
	void hugeAndTinyExponentsAreRejectedAtOnce(String value) {
		for (String name : List.of("simulationDays", "speedMultiplier", "packageGenerationInterval")) {
			assertTimeoutPreemptively(Duration.ofSeconds(5), () -> assertThrows(InvalidParametersException.class,
					() -> RunParametersParser.parse(with(name, value)), name + " = " + value));
		}
	}

	@ParameterizedTest(name = "days {0}, hours {1}, minutes {2}")
	@CsvSource({ "0, 0, 0", "365, 0, 1", "364, 24, 1", "365, 8760, 525600" })
	void rejectsADurationOutsideOneMinuteTo365Days(String days, String hours, String minutes) {
		assertRejected(Runs.body(days, hours, minutes, "2", "1.0", "1.0"),
				"simulationDays, simulationHours and simulationMinutes must add up to 1 to 525600 minutes");
	}

	@ParameterizedTest
	@ValueSource(strings = { "", "   ", "null", "[]", "\"text\"", "42", "{", "{}x", "not json", "{\"a\":}" })
	void rejectsABodyThatIsNotAnObjectOfParameters(String body) {
		assertThrows(InvalidParametersException.class, () -> RunParametersParser.parse(body));
	}

	@Test
	void rejectsNoBodyAtAll() {
		assertThrows(InvalidParametersException.class, () -> RunParametersParser.parse(null));
	}

	@Test
	void namesAMissingAndAnUnknownField() {
		assertRejected(DEFAULTS.replace("\"speedMultiplier\":2,", ""), "must also have speedMultiplier");
		assertRejected(DEFAULTS.replace("\"speedMultiplier\"", "\"speed\""), "must not have a field 'speed'");
		assertRejected(DEFAULTS.replace("{\"simulationDays\"", "{\"extra\":1,\"simulationDays\""),
				"must not have a field 'extra'");
		// A very long name is not repeated in full.
		String long1 = "x".repeat(500);
		InvalidParametersException error = assertThrows(InvalidParametersException.class,
				() -> RunParametersParser.parse(DEFAULTS.replace("\"speedMultiplier\"", "\"" + long1 + "\"")));
		assertTrue(error.getMessage().length() < 300, error.getMessage());
	}

	@Test
	void needsExactlyTheSixMachines() {
		assertRejected(DEFAULTS.replace(",\"HighBay01\":1.0", ""), "must also have HighBay01");
		assertRejected(DEFAULTS.replace("HighBay01", "highbay01"), "must not have a field 'highbay01'");
		assertRejected(DEFAULTS.replace("\"HighBay01\":1.0", "\"HighBay01\":1.0,\"PunchingMachine01\":1.0"),
				"must not have a field 'PunchingMachine01'");
		assertRejected(DEFAULTS.substring(0, DEFAULTS.indexOf("{\"SortingLine01\"")) + "1.0}",
				"machinePowerMultipliers must be a JSON object");
	}

	@Test
	void rejectsAFieldNamedTwice() {
		assertRejected(DEFAULTS.replace("\"speedMultiplier\":2", "\"speedMultiplier\":2,\"speedMultiplier\":500"),
				"names a field twice");
		assertRejected(DEFAULTS.replace("\"HighBay01\":1.0", "\"HighBay01\":1.0,\"HighBay01\":2.0"),
				"names a field twice");
	}

	@Test
	void rejectsOverLongAndDeeplyNestedBodies() {
		assertRejected(DEFAULTS + " ".repeat(5_000), "longer than 4096 characters");
		assertThrows(InvalidParametersException.class, () -> RunParametersParser.parse("[".repeat(4_000)));
		assertThrows(InvalidParametersException.class,
				() -> RunParametersParser.parse("{\"a\":".repeat(800) + "1" + "}".repeat(800)));
	}

	@Test
	void theParameterVectorIsGThenTheMultipliersInItsOwnOrder() {
		String multipliers = Arrays.stream(Machine.values())
				// In process order: 0.5, 0.6, ..., 1.0.
				.map(machine -> "\"" + machine.machineName() + "\":" + (5 + machine.ordinal()) / 10.0)
				.collect(Collectors.joining(","));
		String body = DEFAULTS.substring(0, DEFAULTS.indexOf("{\"SortingLine01\"")) + "{" + multipliers + "}}";

		RunParameters parameters = RunParametersParser.parse(body);

		// g, SortingLine01, ConveyorBelt01, VacuumGripper01, VacuumGripper02, MultiProcessing01, HighBay01.
		assertEquals("[1.0, 0.5, 0.7, 0.8, 0.6, 0.9, 1.0]", parameters.vector().toString());
		assertEquals("[SortingLine01, VacuumGripper02, ConveyorBelt01, VacuumGripper01, MultiProcessing01, "
				+ "HighBay01]", parameters.view().machinePowerMultipliers().keySet().toString());
		assertEquals(0.6, parameters.engineParameters().multiplier(Machine.VACUUM_GRIPPER_02));
	}

	/** The defaults with one value replaced; a multiplier is named as in the messages. */
	private static String with(String name, String value) {
		String body = DEFAULTS;
		String field = name.startsWith("machinePowerMultipliers.") ? name.substring(name.indexOf('.') + 1) : name;
		int start = body.indexOf("\"" + field + "\":") + field.length() + 3;
		int end = start;
		while (body.charAt(end) != ',' && body.charAt(end) != '}') {
			end++;
		}
		return body.substring(0, start) + value + body.substring(end);
	}

	private static void assertRejected(String body, String partOfTheMessage) {
		InvalidParametersException error = assertThrows(InvalidParametersException.class,
				() -> RunParametersParser.parse(body), body);
		assertTrue(error.getMessage().contains(partOfTheMessage), error.getMessage());
	}
}
