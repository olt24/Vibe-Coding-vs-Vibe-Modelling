package com.SE.Vibe.Coding_Base.scheduling;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeParseException;
import java.util.Optional;
import java.util.function.Function;
import java.util.function.Supplier;
import java.util.regex.Pattern;

import org.springframework.stereotype.Component;

import com.SE.Vibe.Coding_Base.config.InvalidRequestException;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/**
 * Checks the requests that create or change a schedule (SRS SCH-1, SCH-5). Nothing is converted, and further
 * fields are ignored: a new schedule always starts at 00:00, unconfirmed and not applied (I-18).
 */
@Component
public class ScheduleRequestReader {

	private static final Pattern DATE = Pattern.compile("\\d{4}-\\d{2}-\\d{2}");
	private static final Pattern TIME = Pattern.compile("\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}");

	private final ObjectMapper mapper = new ObjectMapper().enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS);

	/** The new schedule, without an identifier. */
	public Schedule readNew(String body) {
		JsonNode json = object(body);
		return schedule(json, () -> date("startDate", text(json, "startDate")).atStartOfDay(), false);
	}

	/** The new values of an existing schedule (SRS SCH-5). */
	public ScheduleUpdate readUpdate(String body) {
		JsonNode json = object(body);
		Schedule schedule = schedule(json, () -> time("startTime", text(json, "startTime")),
				flag(json, "applyToMonitoring", null));
		return new ScheduleUpdate(schedule, flag(json, "timePicked", false));
	}

	/** The fields that creating and editing share, with the start read in its place among them. */
	private static Schedule schedule(JsonNode json, Supplier<LocalDateTime> start, boolean applyToMonitoring) {
		String description = text(json, "description");
		require(!description.isBlank(), "description must not be blank");
		ScheduleMachine machine = key(json, "machine", ScheduleMachine::byKey);
		LocalDateTime startTime = start.get();
		int duration = positive(json, "duration");
		DurationUnit durationUnit = key(json, "durationUnit", DurationUnit::byKey);
		int repeatEvery = positive(json, "repeatEvery");
		RepeatUnit repeatUnit = key(json, "repeatUnit", RepeatUnit::byKey);
		return new Schedule(null, description, machine, duration, durationUnit, repeatEvery, repeatUnit, startTime,
				false, applyToMonitoring);
	}

	/** A true or false; required if there is no fallback. */
	private static boolean flag(JsonNode json, String name, Boolean fallback) {
		JsonNode node = json.get(name);
		if (node == null && fallback != null) {
			return fallback;
		}
		require(node != null && node.isBoolean(), name + " must be true or false");
		return node.booleanValue();
	}

	/** A local date and time to the minute that exists. */
	private static LocalDateTime time(String name, String value) {
		String message = name + " must be a time as yyyy-MM-ddTHH:mm";
		require(TIME.matcher(value).matches(), message);
		try {
			return LocalDateTime.parse(value);
		} catch (DateTimeParseException noSuchTime) {
			throw new InvalidRequestException(message);
		}
	}

	/** A time of day written as HH:mm. */
	static LocalTime timeOfDay(String name, String value) {
		require(value.matches("([01]\\d|2[0-3]):[0-5]\\d"), name + " must be a time as HH:mm");
		return LocalTime.parse(value);
	}

	/** A date written as yyyy-MM-dd that exists. */
	static LocalDate date(String name, String value) {
		String message = name + " must be a date as yyyy-MM-dd";
		require(DATE.matcher(value).matches(), message);
		try {
			return LocalDate.parse(value);
		} catch (DateTimeParseException noSuchDay) {
			throw new InvalidRequestException(message);
		}
	}

	private JsonNode object(String body) {
		try {
			JsonNode json = body == null ? null : mapper.readTree(body);
			require(json != null && json.isObject(), "The request must be a JSON object");
			return json;
		} catch (JsonProcessingException problem) {
			throw new InvalidRequestException("The request is not valid JSON");
		}
	}

	private static String text(JsonNode json, String name) {
		JsonNode node = json.get(name);
		require(node != null && node.isTextual(), name + " is required, as a text");
		return node.textValue();
	}

	private static int positive(JsonNode json, String name) {
		JsonNode node = json.get(name);
		require(node != null && node.isIntegralNumber() && node.canConvertToInt() && node.intValue() >= 1,
				name + " is required, as a whole number from 1 to " + Integer.MAX_VALUE);
		return node.intValue();
	}

	private static <T> T key(JsonNode json, String name, Function<String, Optional<T>> byKey) {
		return byKey.apply(text(json, name))
				.orElseThrow(() -> new InvalidRequestException("Unknown " + name + ": \"" + json.get(name).textValue() + "\""));
	}

	private static void require(boolean condition, String message) {
		if (!condition) {
			throw new InvalidRequestException(message);
		}
	}
}
