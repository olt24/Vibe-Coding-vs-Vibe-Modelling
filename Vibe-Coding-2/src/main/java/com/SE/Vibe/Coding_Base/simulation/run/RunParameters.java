package com.SE.Vibe.Coding_Base.simulation.run;

import java.io.IOException;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.EnumMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

import com.SE.Vibe.Coding_Base.simulation.engine.SimulationParameters;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.ObjectReader;

/**
 * The parameters of a run, as SRS Table 3.2 allows them and in the form of
 * PLAN.md "Parameter format". Its JSON is that form again. Whole numbers and
 * decimals are read as written: nothing is rounded or turned from text into a
 * number to make it fit.
 *
 * @param machinePowerMultipliers the speed multiplier of each machine, by name in
 *                                process order
 */
public record RunParameters(int simulationDays, int simulationHours, int simulationMinutes, int speedMultiplier,
		BigDecimal packageGenerationInterval, Map<String, BigDecimal> machinePowerMultipliers) {

	/** The order of the parameter vector of SRS OPT-3, after g; it is not process order. */
	private static final List<Machine> VECTOR_ORDER = List.of(Machine.SORTING_LINE_01, Machine.CONVEYOR_BELT_01,
			Machine.VACUUM_GRIPPER_01, Machine.VACUUM_GRIPPER_02, Machine.MULTI_PROCESSING_01, Machine.HIGH_BAY_01);

	/** @return the machines of {@link #vector()} after g, in its order */
	public static List<Machine> vectorOrder() {
		return VECTOR_ORDER;
	}

	private static final String DAYS = "simulationDays";
	private static final String HOURS = "simulationHours";
	private static final String MINUTES = "simulationMinutes";
	private static final String SPEED = "speedMultiplier";
	private static final String INTERVAL = "packageGenerationInterval";
	private static final String MULTIPLIERS = "machinePowerMultipliers";
	private static final Set<String> FIELDS = Set.of(DAYS, HOURS, MINUTES, SPEED, INTERVAL, MULTIPLIERS);

	private static final int LONGEST_MINUTES = 365 * 24 * 60;

	private static final ObjectReader JSON = new ObjectMapper()
			.readerFor(JsonNode.class)
			// Decimals exactly as written, so that 1.00000000000000000001 is not 1.0.
			.with(DeserializationFeature.USE_BIG_DECIMAL_FOR_FLOATS)
			.with(DeserializationFeature.FAIL_ON_TRAILING_TOKENS)
			.with(JsonParser.Feature.STRICT_DUPLICATE_DETECTION);

	/**
	 * @param body the JSON text of a request
	 * @throws InvalidRunParametersException with a message naming what is wrong
	 */
	public static RunParameters parse(String body) {
		JsonNode object = object(body);
		object.fieldNames().forEachRemaining(name -> {
			if (!FIELDS.contains(name)) {
				throw new InvalidRunParametersException("Unknown field: " + shortened(name));
			}
		});
		int days = durationPart(object, DAYS);
		int hours = durationPart(object, HOURS);
		int minutes = durationPart(object, MINUTES);
		long total = days * 24L * 60 + hours * 60L + minutes;
		if (total < 1 || total > LONGEST_MINUTES) {
			throw new InvalidRunParametersException("The duration must be from 1 minute to 365 days");
		}
		BigDecimal speed = number(object, SPEED, SPEED);
		if (!isWhole(speed) || speed.compareTo(BigDecimal.ONE) < 0 || speed.compareTo(BigDecimal.valueOf(500)) > 0) {
			throw new InvalidRunParametersException(SPEED + " must be a whole number from 1 to 500");
		}
		BigDecimal interval = tenths(number(object, INTERVAL, INTERVAL), INTERVAL, "1.0", "5.0");
		return new RunParameters(days, hours, minutes, speed.intValueExact(), interval, multipliers(object));
	}

	/** @return T in minutes */
	public int durationMinutes() {
		return simulationDays * 24 * 60 + simulationHours * 60 + simulationMinutes;
	}

	/** @return what the model runs with; the speed multiplier is no part of it */
	public SimulationParameters engineParameters() {
		Map<Machine, Integer> multipliers = new EnumMap<>(Machine.class);
		for (Machine machine : Machine.values()) {
			multipliers.put(machine, inTenths(multiplier(machine)));
		}
		return new SimulationParameters(durationMinutes(), inTenths(packageGenerationInterval), multipliers);
	}

	/** @return g and the six multipliers in the order of SRS OPT-3 */
	public List<BigDecimal> vector() {
		List<BigDecimal> vector = new ArrayList<>();
		vector.add(packageGenerationInterval);
		VECTOR_ORDER.forEach(machine -> vector.add(multiplier(machine)));
		return vector;
	}

	private BigDecimal multiplier(Machine machine) {
		return machinePowerMultipliers.get(machine.machineName());
	}

	private static int inTenths(BigDecimal value) {
		return value.movePointRight(1).intValueExact();
	}

	private static JsonNode object(String body) {
		try {
			JsonNode root = body == null ? null : JSON.readValue(body);
			if (root != null && root.isObject()) {
				return root;
			}
		} catch (IOException notJson) {
			// Said below, without Jackson's description of the text.
		}
		throw new InvalidRunParametersException("The body must be one JSON object with the run parameters");
	}

	private static JsonNode field(JsonNode object, String name, String shownName) {
		JsonNode value = object.get(name);
		if (value == null) {
			throw new InvalidRunParametersException(shownName + " is missing");
		}
		return value;
	}

	private static BigDecimal number(JsonNode object, String name, String shownName) {
		JsonNode value = field(object, name, shownName);
		if (!value.isNumber()) {
			throw new InvalidRunParametersException(shownName + " must be a number");
		}
		return value.decimalValue();
	}

	private static boolean isWhole(BigDecimal value) {
		return value.signum() == 0 || value.stripTrailingZeros().scale() <= 0;
	}

	/** A whole number of 0 or more; how large the parts may be follows from their total. */
	private static int durationPart(JsonNode object, String name) {
		BigDecimal value = number(object, name, name);
		if (!isWhole(value) || value.signum() < 0) {
			throw new InvalidRunParametersException(name + " must be a whole number of 0 or more");
		}
		if (value.compareTo(BigDecimal.valueOf(LONGEST_MINUTES)) > 0) {
			throw new InvalidRunParametersException("The duration must be from 1 minute to 365 days");
		}
		return value.intValueExact();
	}

	/** @return the value with one decimal, if it is in the range and needs no more */
	private static BigDecimal tenths(BigDecimal value, String name, String lowest, String highest) {
		if (value.compareTo(new BigDecimal(lowest)) < 0 || value.compareTo(new BigDecimal(highest)) > 0
				|| value.stripTrailingZeros().scale() > 1) {
			throw new InvalidRunParametersException(
					name + " must be from " + lowest + " to " + highest + " with at most one decimal");
		}
		return value.setScale(1);
	}

	private static Map<String, BigDecimal> multipliers(JsonNode object) {
		JsonNode values = field(object, MULTIPLIERS, MULTIPLIERS);
		if (!values.isObject()) {
			throw new InvalidRunParametersException(MULTIPLIERS + " must be an object with a value for each machine");
		}
		values.fieldNames().forEachRemaining(name -> {
			if (Machine.byName(name).isEmpty()) {
				throw new InvalidRunParametersException("Unknown machine in " + MULTIPLIERS + ": " + shortened(name));
			}
		});
		Map<String, BigDecimal> multipliers = new LinkedHashMap<>();
		for (Machine machine : Machine.values()) {
			String name = MULTIPLIERS + "." + machine.machineName();
			multipliers.put(machine.machineName(),
					tenths(number(values, machine.machineName(), name), name, "0.5", "2.0"));
		}
		return Collections.unmodifiableMap(multipliers);
	}

	/** A name from a request, cut so that a message stays short. */
	private static String shortened(String name) {
		return name.length() > 60 ? name.substring(0, 60) + "…" : name;
	}
}
