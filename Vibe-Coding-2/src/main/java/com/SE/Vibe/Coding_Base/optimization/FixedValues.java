package com.SE.Vibe.Coding_Base.optimization;

import java.io.IOException;
import java.util.Collections;
import java.util.EnumSet;
import java.util.Set;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.ObjectReader;

/**
 * What a request keeps at the run's values (SRS OPT-2): g, and the multipliers of
 * any machines.
 */
public record FixedValues(boolean fixG, Set<Machine> fixedMachines) {

	private static final String FIX_G = "fixG";
	private static final String MACHINES = "fixedMachines";

	private static final ObjectReader JSON = new ObjectMapper()
			.readerFor(JsonNode.class)
			.with(DeserializationFeature.FAIL_ON_TRAILING_TOKENS)
			.with(JsonParser.Feature.STRICT_DUPLICATE_DETECTION);

	/**
	 * Reads a request as strictly as the parameters of a run are read: exactly the two
	 * fields, and nothing is turned into another kind of value to make it fit.
	 *
	 * @throws InvalidOptimizationRequestException with a message naming what is wrong
	 */
	public static FixedValues parse(String body) {
		JsonNode object = object(body);
		object.fieldNames().forEachRemaining(name -> {
			if (!name.equals(FIX_G) && !name.equals(MACHINES)) {
				throw new InvalidOptimizationRequestException("Unknown field: " + shortened(name));
			}
		});
		JsonNode fixG = field(object, FIX_G);
		if (!fixG.isBoolean()) {
			throw new InvalidOptimizationRequestException(FIX_G + " must be true or false");
		}
		JsonNode names = field(object, MACHINES);
		if (!names.isArray()) {
			throw new InvalidOptimizationRequestException(MACHINES + " must be a list of machine names");
		}
		Set<Machine> machines = EnumSet.noneOf(Machine.class);
		for (JsonNode name : names) {
			if (!name.isTextual()) {
				throw new InvalidOptimizationRequestException(MACHINES + " must be a list of machine names");
			}
			machines.add(Machine.byName(name.textValue()).orElseThrow(() -> new InvalidOptimizationRequestException(
					"Unknown machine in " + MACHINES + ": " + shortened(name.textValue()))));
		}
		return new FixedValues(fixG.booleanValue(), Collections.unmodifiableSet(machines));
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
		throw new InvalidOptimizationRequestException(
				"The body must be one JSON object with " + FIX_G + " and " + MACHINES);
	}

	private static JsonNode field(JsonNode object, String name) {
		JsonNode value = object.get(name);
		if (value == null) {
			throw new InvalidOptimizationRequestException(name + " is missing");
		}
		return value;
	}

	/** A name from a request, cut so that a message stays short. */
	private static String shortened(String name) {
		return name.length() > 60 ? name.substring(0, 60) + "…" : name;
	}
}
