package com.SE.Vibe.Coding_Base.scheduling;

import com.fasterxml.jackson.databind.JsonNode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.function.Supplier;

/** Reads and checks the fields of a new schedule (SCH-1). All are required; nothing is guessed. */
final class ScheduleRequestParser {

	/** The schedule keys of the six machines in line order (Table 1.2). */
	static final List<String> MACHINES = List.of("sortingLine", "vacuumGripper1", "conveyorBelt", "vacuumGripper2",
			"multiProcessing", "highBay");
	static final List<String> DURATION_UNITS = List.of("minutes", "hours");
	static final List<String> REPEAT_UNITS = List.of("hours", "days", "weeks", "months", "years");

	private ScheduleRequestParser() {
	}

	/** A new schedule starts at 00:00 of its date, unconfirmed and not applied (SCH-1, I-18). */
	static Schedule parseNew(JsonNode body) {
		requireObject(body);
		return fields(body, 0, () -> parseDate(text(body, "startDate"), "startDate").atStartOfDay(), false, false);
	}

	/**
	 * The new values of an edited schedule (SCH-5). Whether it is confirmed depends on the stored schedule, so the
	 * result is unconfirmed here and {@link ScheduleService} decides.
	 */
	static Schedule parseUpdate(JsonNode body, long scheduleId) {
		requireObject(body);
		JsonNode apply = body.get("applyToMonitoring");
		if (apply == null || !apply.isBoolean()) {
			throw new InvalidScheduleException("applyToMonitoring must be true or false");
		}
		return fields(body, scheduleId, () -> parseTime(text(body, "startTime")), false, apply.asBoolean());
	}

	/** Whether the user picked a suggested slot during this edit (I-19); absent means no. */
	static boolean timePicked(JsonNode body) {
		JsonNode picked = body.get("timePicked");
		if (picked != null && !picked.isBoolean()) {
			throw new InvalidScheduleException("timePicked must be true or false");
		}
		return picked != null && picked.asBoolean();
	}

	private static void requireObject(JsonNode body) {
		if (body == null || !body.isObject()) {
			throw new InvalidScheduleException("The request must be a JSON object");
		}
	}

	private static Schedule fields(JsonNode body, long id, Supplier<LocalDateTime> start, boolean confirmed, boolean applied) {
		String description = text(body, "description");
		if (description.isBlank()) {
			throw new InvalidScheduleException("description must not be blank");
		}
		return new Schedule(id, description, oneOf(body, "machine", MACHINES), positive(body, "duration"),
				oneOf(body, "durationUnit", DURATION_UNITS), positive(body, "repeatEvery"),
				oneOf(body, "repeatUnit", REPEAT_UNITS), start.get(), confirmed, applied);
	}

	private static LocalDateTime parseTime(String value) {
		if (value.matches("\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}")) {
			try {
				return LocalDateTime.parse(value);
			} catch (DateTimeParseException e) {
				// reported below
			}
		}
		throw new InvalidScheduleException("startTime must be written as yyyy-MM-ddTHH:mm");
	}

	/** A time of day written as HH:mm. */
	static LocalTime parseTimeOfDay(String value, String name) {
		if (value != null && value.matches("([01]\\d|2[0-3]):[0-5]\\d")) {
			return LocalTime.parse(value);
		}
		throw new InvalidScheduleException(name + " must be a time written as HH:mm");
	}

	/** A date written as yyyy-MM-dd. */
	static LocalDate parseDate(String value, String name) {
		if (value != null && value.matches("\\d{4}-\\d{2}-\\d{2}")) {
			try {
				return LocalDate.parse(value);
			} catch (DateTimeParseException e) {
				// reported below
			}
		}
		throw new InvalidScheduleException(name + " must be a date written as yyyy-MM-dd");
	}

	private static String text(JsonNode body, String key) {
		JsonNode n = body.get(key);
		if (n == null || !n.isTextual()) {
			throw new InvalidScheduleException(key + " is required");
		}
		return n.asText();
	}

	private static String oneOf(JsonNode body, String key, List<String> allowed) {
		String value = text(body, key);
		if (!allowed.contains(value)) {
			throw new InvalidScheduleException(key + " must be one of " + String.join(", ", allowed));
		}
		return value;
	}

	private static int positive(JsonNode body, String key) {
		JsonNode n = body.get(key);
		if (n == null || !n.isIntegralNumber() || !n.canConvertToInt() || n.asInt() < 1) {
			throw new InvalidScheduleException(key + " must be a positive whole number");
		}
		return n.asInt();
	}
}
