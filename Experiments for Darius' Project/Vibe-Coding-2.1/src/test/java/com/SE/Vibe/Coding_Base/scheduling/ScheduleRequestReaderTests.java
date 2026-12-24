package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.stream.Collectors;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

import com.SE.Vibe.Coding_Base.config.InvalidRequestException;

class ScheduleRequestReaderTests {

	private final ScheduleRequestReader reader = new ScheduleRequestReader();

	/** The fields of the AC-13 schedule, as JSON values. */
	private static Map<String, String> belt() {
		Map<String, String> fields = new LinkedHashMap<>();
		fields.put("description", "\"Belt check\"");
		fields.put("machine", "\"conveyorBelt\"");
		fields.put("startDate", "\"2026-03-04\"");
		fields.put("duration", "30");
		fields.put("durationUnit", "\"minutes\"");
		fields.put("repeatEvery", "1");
		fields.put("repeatUnit", "\"weeks\"");
		return fields;
	}

	private static String body(Map<String, String> fields) {
		return fields.entrySet().stream().map(field -> "\"" + field.getKey() + "\": " + field.getValue())
				.collect(Collectors.joining(", ", "{", "}"));
	}

	@Test
	void startsANewScheduleAtMidnightUnconfirmedAndNotApplied() {
		Map<String, String> fields = belt();
		fields.put("applyToMonitoring", "true");
		fields.put("startTime", "\"2000-01-01T10:00\"");

		assertEquals(new Schedule(null, "Belt check", ScheduleMachine.CONVEYOR_BELT, 30, DurationUnit.MINUTES, 1,
				RepeatUnit.WEEKS, LocalDateTime.of(2026, 3, 4, 0, 0), false, false), reader.readNew(body(fields)));
	}

	@Test
	void knowsEveryMachineAndUnit() {
		for (ScheduleMachine machine : ScheduleMachine.values()) {
			for (RepeatUnit unit : RepeatUnit.values()) {
				Map<String, String> fields = belt();
				fields.put("machine", "\"" + machine.key() + "\"");
				fields.put("repeatUnit", "\"" + unit.key() + "\"");
				fields.put("durationUnit", "\"hours\"");

				assertEquals(machine, reader.readNew(body(fields)).machine());
				assertEquals(unit, reader.readNew(body(fields)).repeatUnit());
			}
		}
	}

	private String refusal(String body) {
		return assertThrows(InvalidRequestException.class, () -> reader.readNew(body)).getMessage();
	}

	@ParameterizedTest
	@ValueSource(strings = { "description", "machine", "startDate", "duration", "durationUnit", "repeatEvery",
			"repeatUnit" })
	void requiresEveryField(String name) {
		Map<String, String> fields = belt();
		fields.remove(name);

		assertTrue(refusal(body(fields)).contains(name));
	}

	@ParameterizedTest
	@CsvSource(delimiter = '|', value = { "description | \"  \"", "description | null", "machine | \"crane\"",
			"machine | \"vacuumGripper-1\"", "startDate | \"2026-02-30\"", "startDate | \"4.3.2026\"",
			"startDate | \"+12026-01-01\"", "duration | 0", "duration | -5", "duration | 1.5", "duration | \"30\"",
			"duration | 2147483648", "durationUnit | \"days\"", "repeatEvery | 0", "repeatUnit | \"Weeks\"" })
	void refusesAValueOutsideTheRules(String name, String value) {
		Map<String, String> fields = belt();
		fields.put(name, value);

		String refusal = refusal(body(fields));

		assertTrue(refusal.contains(name), () -> refusal);
	}

	@ParameterizedTest
	@ValueSource(strings = { "", "x", "[]", "{} x" })
	void refusesWhatIsNoJsonObject(String body) {
		assertTrue(refusal(body).contains("JSON"));
	}
}
