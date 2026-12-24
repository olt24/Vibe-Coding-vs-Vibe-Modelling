package com.SE.Vibe.Coding_Base.simulation.run;

import java.io.IOException;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.Collections;
import java.util.EnumMap;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.StringJoiner;

import com.SE.Vibe.Coding_Base.simulation.engine.EngineParameters;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/**
 * The parameters of a run, SRS Table 3.2, in the form and with the names of PLAN.md "Parameter format".
 * Every instance is within the ranges of the table. g and the multipliers have exactly one decimal.
 *
 * @param machinePowerMultipliers m of each machine, by machine name, in process order
 */
public record RunParameters(int simulationDays, int simulationHours, int simulationMinutes, int speedMultiplier,
		BigDecimal packageGenerationInterval, Map<String, BigDecimal> machinePowerMultipliers) {

	/** The order of the parameter vector after g (SRS OPT-3 step 2). It is not the process order. */
	public static final List<Machine> VECTOR_ORDER = List.of(Machine.SORTING_LINE_01, Machine.CONVEYOR_BELT_01,
			Machine.VACUUM_GRIPPER_01, Machine.VACUUM_GRIPPER_02, Machine.MULTI_PROCESSING_01, Machine.HIGH_BAY_01);

	private static final Set<String> FIELDS = new LinkedHashSet<>(List.of("simulationDays", "simulationHours",
			"simulationMinutes", "speedMultiplier", "packageGenerationInterval", "machinePowerMultipliers"));
	private static final BigDecimal MAX_DURATION = BigDecimal.valueOf(EngineParameters.MAX_DURATION_MINUTES);
	/** Far more than the parameters need; it keeps odd input from costing much work. */
	static final int MAX_LENGTH = 10_000;

	// Decimals are read exactly, so that a number is judged as it was written: as a double,
	// 1.00000000000000001 would pass for a number with one decimal.
	private static final ObjectMapper JSON = new ObjectMapper()
			.enable(DeserializationFeature.USE_BIG_DECIMAL_FOR_FLOATS)
			.enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS)
			.enable(JsonParser.Feature.STRICT_DUPLICATE_DETECTION);

	/**
	 * Reads and checks the parameters.
	 *
	 * @throws InvalidParametersException naming what is wrong
	 */
	public static RunParameters parse(String json) {
		JsonNode document = read(json);
		requireExactFields("The parameters", document, FIELDS);

		int days = wholeNumber(document, "simulationDays", BigDecimal.ZERO, MAX_DURATION);
		int hours = wholeNumber(document, "simulationHours", BigDecimal.ZERO, MAX_DURATION);
		int minutes = wholeNumber(document, "simulationMinutes", BigDecimal.ZERO, MAX_DURATION);
		long total = totalMinutes(days, hours, minutes);
		if (total < 1 || total > EngineParameters.MAX_DURATION_MINUTES) {
			throw new InvalidParametersException("The simulated duration (simulationDays, simulationHours and "
					+ "simulationMinutes) must be from 1 minute to 365 days");
		}
		int speed = wholeNumber(document, "speedMultiplier", BigDecimal.ONE, BigDecimal.valueOf(500));
		BigDecimal interval = oneDecimal(document.get("packageGenerationInterval"), "packageGenerationInterval",
				new BigDecimal("1.0"), new BigDecimal("5.0"));

		JsonNode multipliers = document.get("machinePowerMultipliers");
		Set<String> machineNames = new LinkedHashSet<>();
		for (Machine machine : Machine.values()) {
			machineNames.add(machine.machineName());
		}
		requireExactFields("machinePowerMultipliers", multipliers, machineNames);
		Map<String, BigDecimal> speeds = new LinkedHashMap<>();
		for (String name : machineNames) {
			speeds.put(name, oneDecimal(multipliers.get(name), "machinePowerMultipliers." + name,
					new BigDecimal("0.5"), new BigDecimal("2.0")));
		}
		return new RunParameters(days, hours, minutes, speed, interval, Collections.unmodifiableMap(speeds));
	}

	/** T in minutes. */
	public int durationMinutes() {
		return (int) totalMinutes(simulationDays, simulationHours, simulationMinutes);
	}

	/** All of them on one line, as a person reads them; for the log. */
	String describe() {
		StringJoiner multipliers = new StringJoiner(", ");
		machinePowerMultipliers.forEach((machine, m) -> multipliers.add(machine + " " + m.toPlainString()));
		return "T = " + simulationDays + " d " + simulationHours + " h " + simulationMinutes + " min ("
				+ durationMinutes() + " min), s = " + speedMultiplier + ", g = " + packageGenerationInterval.toPlainString()
				+ ", m: " + multipliers;
	}

	/** What the engine simulates with; s is not part of it. */
	public EngineParameters toEngineParameters() {
		Map<Machine, Integer> speeds = new EnumMap<>(Machine.class);
		for (Machine machine : Machine.values()) {
			speeds.put(machine, tenths(machinePowerMultipliers.get(machine.machineName())));
		}
		return new EngineParameters(durationMinutes(), tenths(packageGenerationInterval), speeds);
	}

	/** g followed by the six m in the order of OPT-3 step 2. */
	public List<BigDecimal> parameterVector() {
		List<BigDecimal> vector = new ArrayList<>();
		vector.add(packageGenerationInterval);
		for (Machine machine : VECTOR_ORDER) {
			vector.add(machinePowerMultipliers.get(machine.machineName()));
		}
		return List.copyOf(vector);
	}

	private static long totalMinutes(long days, long hours, long minutes) {
		return days * 24 * 60 + hours * 60 + minutes;
	}

	private static int tenths(BigDecimal value) {
		return value.movePointRight(1).intValueExact();
	}

	private static JsonNode read(String json) {
		if (json.length() > MAX_LENGTH) {
			throw new InvalidParametersException("The parameters are longer than " + MAX_LENGTH + " characters");
		}
		try {
			JsonNode document = JSON.readTree(json);
			if (document != null && document.isObject()) {
				return document;
			}
		}
		catch (IOException | NumberFormatException e) {
			// Reported below; the parser's own message would repeat the input.
		}
		throw new InvalidParametersException("The parameters must be a JSON object");
	}

	private static void requireExactFields(String what, JsonNode object, Set<String> expected) {
		if (object == null || !object.isObject()) {
			throw new InvalidParametersException(what + " must be a JSON object");
		}
		for (String name : expected) {
			if (!object.has(name)) {
				throw new InvalidParametersException(what + ": " + name + " is missing");
			}
		}
		for (Iterator<String> names = object.fieldNames(); names.hasNext();) {
			if (!expected.contains(names.next())) {
				// The unknown name is not repeated: it is outside input of any content.
				throw new InvalidParametersException(what + ": there is an unknown field; expected only "
						+ String.join(", ", expected));
			}
		}
	}

	private static int wholeNumber(JsonNode object, String name, BigDecimal min, BigDecimal max) {
		BigDecimal value = number(object.get(name), name, min, max);
		if (value.stripTrailingZeros().scale() > 0) {
			throw new InvalidParametersException(name + " must be a whole number");
		}
		return value.intValueExact();
	}

	private static BigDecimal oneDecimal(JsonNode node, String name, BigDecimal min, BigDecimal max) {
		BigDecimal value = number(node, name, min, max);
		if (value.stripTrailingZeros().scale() > 1) {
			throw new InvalidParametersException(name + " must have at most one decimal");
		}
		return value.setScale(1, RoundingMode.UNNECESSARY);
	}

	// The range is checked first: comparing is cheap for a number of any size, other work on it is not.
	private static BigDecimal number(JsonNode node, String name, BigDecimal min, BigDecimal max) {
		if (node == null || !node.isNumber()) {
			throw new InvalidParametersException(name + " must be a number");
		}
		// Even when asked for exact decimals, Jackson gives a number beyond the range of a double as an
		// infinity, which has no decimal value.
		boolean infinite = node.isDouble() && !Double.isFinite(node.doubleValue());
		BigDecimal value = infinite ? null : node.decimalValue();
		if (infinite || value.compareTo(min) < 0 || value.compareTo(max) > 0) {
			throw new InvalidParametersException(
					name + " must be from " + min.toPlainString() + " to " + max.toPlainString());
		}
		return value;
	}
}
