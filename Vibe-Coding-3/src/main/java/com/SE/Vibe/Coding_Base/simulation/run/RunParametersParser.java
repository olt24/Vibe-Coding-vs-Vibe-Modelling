package com.SE.Vibe.Coding_Base.simulation.run;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.EnumMap;
import java.util.Iterator;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/**
 * Reads the parameters of a run from a request body and checks them against SRS Table 3.2 as PLAN.md
 * I-12 reads it.
 *
 * <p>The ordinary binding of a request would turn 1.5 days into 1 day and the string "2" into a number,
 * and binary floating point cannot tell whether a number has one decimal. So the body is read as it
 * was written, with exact decimals.
 */
public final class RunParametersParser {

	/** A body that is not usable; the message says why and may be shown to the user. */
	public static final class InvalidParametersException extends RuntimeException {

		private static final long serialVersionUID = 1;

		InvalidParametersException(String message) {
			super(message);
		}
	}

	/** Far more than any sensible body; it also bounds how deeply the JSON can be nested. */
	static final int LONGEST_BODY = 4_096;

	private static final int LONGEST_DURATION_MINUTES = 365 * 24 * 60;

	private static final String DAYS = "simulationDays";
	private static final String HOURS = "simulationHours";
	private static final String MINUTES = "simulationMinutes";
	private static final String SPEED = "speedMultiplier";
	private static final String INTERVAL = "packageGenerationInterval";
	private static final String MULTIPLIERS = "machinePowerMultipliers";
	private static final List<String> FIELDS = List.of(DAYS, HOURS, MINUTES, SPEED, INTERVAL, MULTIPLIERS);

	private static final ObjectMapper JSON = new ObjectMapper()
			.enable(DeserializationFeature.USE_BIG_DECIMAL_FOR_FLOATS)
			.enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS)
			.enable(JsonParser.Feature.STRICT_DUPLICATE_DETECTION);

	private RunParametersParser() {
	}

	/** @throws InvalidParametersException if the body is not a usable set of parameters */
	public static RunParameters parse(String body) {
		JsonNode root = read(body);
		requireFields(root, "The parameters", FIELDS);

		int days = whole(root.get(DAYS), DAYS, 0, LONGEST_DURATION_MINUTES / (24 * 60));
		int hours = whole(root.get(HOURS), HOURS, 0, LONGEST_DURATION_MINUTES / 60);
		int minutes = whole(root.get(MINUTES), MINUTES, 0, LONGEST_DURATION_MINUTES);
		// Each part is within the limit, so the sum cannot overflow.
		int total = days * 24 * 60 + hours * 60 + minutes;
		if (total < 1 || total > LONGEST_DURATION_MINUTES) {
			throw new InvalidParametersException(DAYS + ", " + HOURS + " and " + MINUTES + " must add up to 1 to "
					+ LONGEST_DURATION_MINUTES + " minutes (365 days)");
		}
		int speed = whole(root.get(SPEED), SPEED, 1, 500);
		int interval = tenths(root.get(INTERVAL), INTERVAL, 10, 50);

		JsonNode given = root.get(MULTIPLIERS);
		requireFields(given, MULTIPLIERS,
				List.of(Machine.values()).stream().map(Machine::machineName).toList());
		Map<Machine, Integer> multipliers = new EnumMap<>(Machine.class);
		for (Machine machine : Machine.values()) {
			multipliers.put(machine, tenths(given.get(machine.machineName()),
					MULTIPLIERS + "." + machine.machineName(), 5, 20));
		}
		return new RunParameters(days, hours, minutes, speed, interval, multipliers);
	}

	private static JsonNode read(String body) {
		if (body == null || body.isBlank()) {
			throw new InvalidParametersException("The request body must be a JSON object with the run parameters");
		}
		if (body.length() > LONGEST_BODY) {
			throw new InvalidParametersException("The request body is longer than " + LONGEST_BODY + " characters");
		}
		try {
			return JSON.readTree(body);
		}
		catch (IOException | RuntimeException | StackOverflowError ex) {
			// The parser's own text may quote the body.
			throw new InvalidParametersException(
					"The request body is not valid JSON, or names a field twice");
		}
	}

	/** An object with exactly these fields. */
	private static void requireFields(JsonNode node, String what, List<String> names) {
		if (node == null || !node.isObject()) {
			throw new InvalidParametersException(what + " must be a JSON object with " + String.join(", ", names));
		}
		Set<String> missing = new LinkedHashSet<>(names);
		for (Iterator<String> present = node.fieldNames(); present.hasNext();) {
			String name = present.next();
			if (!missing.remove(name)) {
				String shown = name.length() > 40 ? name.substring(0, 40) + "..." : name;
				throw new InvalidParametersException(what + " must not have a field '" + shown + "'; expected "
						+ String.join(", ", names));
			}
		}
		if (!missing.isEmpty()) {
			throw new InvalidParametersException(what + " must also have "
					+ missing.stream().collect(Collectors.joining(", ")));
		}
	}

	private static int whole(JsonNode node, String name, int min, int max) {
		BigDecimal value = within(node, name, BigDecimal.valueOf(min), BigDecimal.valueOf(max));
		if (value.stripTrailingZeros().scale() > 0) {
			throw new InvalidParametersException(name + " must be a whole number");
		}
		return value.intValueExact();
	}

	/** A number with at most one decimal, returned in tenths; the limits are in tenths too. */
	private static int tenths(JsonNode node, String name, int min, int max) {
		BigDecimal value = within(node, name, RunParameters.decimal(min), RunParameters.decimal(max));
		if (value.stripTrailingZeros().scale() > 1) {
			throw new InvalidParametersException(name + " must have at most one decimal");
		}
		return value.movePointRight(1).intValueExact();
	}

	/**
	 * The number, checked against its limits before anything else is done with it: a value such as
	 * 1e999999999 must never be written out.
	 */
	private static BigDecimal within(JsonNode node, String name, BigDecimal min, BigDecimal max) {
		if (node == null || !node.isNumber()) {
			throw new InvalidParametersException(name + " must be a number");
		}
		// A number too large for a double comes from the parser as an infinite one, although exact
		// decimals were asked for. It has no exact value, and it is out of range anyway.
		if (node.isDouble() && !Double.isFinite(node.doubleValue())) {
			throw outOfRange(name, min, max);
		}
		BigDecimal value = node.decimalValue();
		if (value.compareTo(min) < 0 || value.compareTo(max) > 0) {
			throw outOfRange(name, min, max);
		}
		return value;
	}

	private static InvalidParametersException outOfRange(String name, BigDecimal min, BigDecimal max) {
		return new InvalidParametersException(name + " must be from " + min.toPlainString() + " to "
				+ max.toPlainString());
	}
}
