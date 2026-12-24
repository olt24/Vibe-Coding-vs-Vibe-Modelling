package com.SE.Vibe.Coding_Base.scheduling;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeParseException;

/**
 * Checks a create request strictly (SCH-1): every field is required, types are not coerced, unknown keys are ignored.
 */
public final class ScheduleRequestParser {

	static final int MIN_YEAR = 1970;
	static final int MAX_YEAR = 9999;

	private ScheduleRequestParser() {
	}

	/** A validated update (SCH-5): all fields of SCH-1, the start date and time, and the applied flag. */
	public static ScheduleUpdate parseUpdate(JsonNode root) {
		if (root == null || !root.isObject()) {
			throw new InvalidScheduleException("The request must be a JSON object");
		}
		LocalDateTime start = startTime(text(root, "startTime"));
		ScheduleRequest base = parse(withDate(root));
		boolean applied = bool(root, "applyToMonitoring", true);
		boolean picked = bool(root, "timePicked", false);
		return new ScheduleUpdate(base.description(), base.machine(), start, base.duration(), base.durationUnit(), base.repeatEvery(),
				base.repeatUnit(), applied, picked);
	}

	/** The update's fields checked with the creation rules: a copy that carries the date of the start time. */
	private static JsonNode withDate(JsonNode root) {
		ObjectNode copy = root.deepCopy();
		JsonNode start = root.get("startTime");
		copy.put("startDate", start != null && start.isTextual() && start.asText().length() >= 10 ? start.asText().substring(0, 10) : "");
		return copy;
	}

	private static boolean bool(JsonNode root, String key, boolean required) {
		JsonNode node = root.get(key);
		if (node == null || node.isNull()) {
			if (required) {
				throw new InvalidScheduleException(key + " is required");
			}
			return false;
		}
		if (!node.isBoolean()) {
			throw new InvalidScheduleException(key + " must be true or false");
		}
		return node.asBoolean();
	}

	/** A start written yyyy-MM-ddTHH:mm with a year from 1970 to 9999. */
	static LocalDateTime startTime(String value) {
		LocalDateTime time;
		try {
			if (value.length() != 16) {
				throw new DateTimeParseException("length", value, 0);
			}
			time = LocalDateTime.parse(value, Schedule.MINUTES);
		} catch (DateTimeParseException e) {
			throw new InvalidScheduleException("startTime must be written yyyy-MM-ddTHH:mm");
		}
		if (time.getYear() < MIN_YEAR || time.getYear() > MAX_YEAR) {
			throw new InvalidScheduleException("startTime must be in the years " + MIN_YEAR + " to " + MAX_YEAR);
		}
		return time;
	}

	public static ScheduleRequest parse(JsonNode root) {
		if (root == null || !root.isObject()) {
			throw new InvalidScheduleException("The request must be a JSON object");
		}
		String description = text(root, "description");
		if (description.isBlank()) {
			throw new InvalidScheduleException("description must not be blank");
		}
		String machine = text(root, "machine");
		if (!Schedule.MACHINES.contains(machine)) {
			throw new InvalidScheduleException("machine must be one of " + String.join(", ", Schedule.MACHINES));
		}
		LocalDate date = date(text(root, "startDate"));
		int duration = positive(root, "duration");
		String durationUnit = text(root, "durationUnit");
		if (!Schedule.DURATION_UNITS.contains(durationUnit)) {
			throw new InvalidScheduleException("durationUnit must be one of " + String.join(", ", Schedule.DURATION_UNITS));
		}
		int every = positive(root, "repeatEvery");
		String repeatUnit = text(root, "repeatUnit");
		if (!Schedule.REPEAT_UNITS.contains(repeatUnit)) {
			throw new InvalidScheduleException("repeatUnit must be one of " + String.join(", ", Schedule.REPEAT_UNITS));
		}
		return new ScheduleRequest(description, machine, date, duration, durationUnit, every, repeatUnit);
	}

	/** A required text value. */
	private static String text(JsonNode root, String key) {
		JsonNode node = root.get(key);
		if (node == null || node.isNull()) {
			throw new InvalidScheduleException(key + " is required");
		}
		if (!node.isTextual()) {
			throw new InvalidScheduleException(key + " must be text");
		}
		return node.asText();
	}

	private static int positive(JsonNode root, String key) {
		JsonNode node = root.get(key);
		if (node == null || node.isNull()) {
			throw new InvalidScheduleException(key + " is required");
		}
		if (!node.isIntegralNumber() || !node.canConvertToInt()) {
			throw new InvalidScheduleException(key + " must be a whole number");
		}
		if (node.asInt() < 1) {
			throw new InvalidScheduleException(key + " must be at least 1");
		}
		return node.asInt();
	}

	/** A real date written yyyy-MM-dd, with a year from 1970 to 9999. */
	static LocalDate date(String value) {
		LocalDate date;
		try {
			if (value.length() != 10) {
				throw new DateTimeParseException("length", value, 0);
			}
			date = LocalDate.parse(value);
		} catch (DateTimeParseException e) {
			throw new InvalidScheduleException("startDate must be a date written yyyy-MM-dd");
		}
		if (date.getYear() < MIN_YEAR || date.getYear() > MAX_YEAR) {
			throw new InvalidScheduleException("startDate must be in the years " + MIN_YEAR + " to " + MAX_YEAR);
		}
		return date;
	}
}
