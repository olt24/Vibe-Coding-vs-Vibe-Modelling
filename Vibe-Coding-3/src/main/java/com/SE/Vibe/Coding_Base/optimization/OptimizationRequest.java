package com.SE.Vibe.Coding_Base.optimization;

import java.io.IOException;
import java.util.Collections;
import java.util.EnumSet;
import java.util.HashSet;
import java.util.Set;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/**
 * What the user keeps at the run's values (SRS OPT-2), read from a request body. As with run parameters,
 * the body is read as it was written: ordinary binding would take the text "false" or a missing field
 * for a boolean.
 */
record OptimizationRequest(boolean fixG, Set<Machine> fixedMachines) {

	/** A body that is not usable; the message says why and may be shown to the user. */
	static final class InvalidRequestException extends RuntimeException {

		private static final long serialVersionUID = 1;

		InvalidRequestException(String message) {
			super(message);
		}
	}

	/** Far more than any sensible body; it also bounds how deeply the JSON can be nested. */
	static final int LONGEST_BODY = 4_096;

	private static final String FIX_G = "fixG";
	private static final String FIXED_MACHINES = "fixedMachines";
	private static final String SHAPE = "The request body must be a JSON object with a boolean " + FIX_G
			+ " and an array " + FIXED_MACHINES + " of machine names";

	private static final ObjectMapper JSON = new ObjectMapper()
			.enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS)
			.enable(JsonParser.Feature.STRICT_DUPLICATE_DETECTION);

	/** @throws InvalidRequestException if the body is not a usable request */
	static OptimizationRequest parse(String body) {
		JsonNode root = read(body);
		// Two fields, and both of these: no other.
		if (root == null || !root.isObject() || root.size() != 2 || !root.path(FIX_G).isBoolean()
				|| !root.path(FIXED_MACHINES).isArray()) {
			throw new InvalidRequestException(SHAPE);
		}
		// A machine named twice is fixed once.
		Set<Machine> fixed = EnumSet.noneOf(Machine.class);
		Set<String> unknown = new HashSet<>();
		for (JsonNode name : root.get(FIXED_MACHINES)) {
			if (!name.isTextual()) {
				throw new InvalidRequestException(SHAPE);
			}
			Machine.byName(name.textValue()).ifPresentOrElse(fixed::add, () -> unknown.add(name.textValue()));
		}
		if (!unknown.isEmpty()) {
			String first = unknown.stream().sorted().findFirst().orElseThrow();
			throw new InvalidRequestException(
					"Unknown machine '" + (first.length() > 40 ? first.substring(0, 40) + "..." : first) + "'");
		}
		return new OptimizationRequest(root.get(FIX_G).booleanValue(), Collections.unmodifiableSet(fixed));
	}

	private static JsonNode read(String body) {
		if (body == null || body.length() > LONGEST_BODY) {
			throw new InvalidRequestException(SHAPE + ", of at most " + LONGEST_BODY + " characters");
		}
		try {
			return JSON.readTree(body);
		}
		catch (IOException | RuntimeException | StackOverflowError ex) {
			// The parser's own text may quote the body.
			throw new InvalidRequestException("The request body is not valid JSON, or names a field twice");
		}
	}
}
