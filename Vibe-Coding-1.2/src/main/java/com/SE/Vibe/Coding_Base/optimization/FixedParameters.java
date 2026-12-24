package com.SE.Vibe.Coding_Base.optimization;

import java.io.IOException;
import java.util.Collections;
import java.util.EnumSet;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.stream.Stream;

import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/**
 * Which values a suggestion keeps at the run's (SRS OPT-2): the body of a request,
 * {@code {"fixG": boolean, "fixedMachines": [machine names]}}.
 */
public record FixedParameters(boolean fixG, Set<Machine> machines) {

	/** Far more than the body needs; it keeps odd input from costing much work. */
	static final int MAX_LENGTH = 10_000;

	private static final ObjectMapper JSON = new ObjectMapper()
			.enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS)
			.enable(JsonParser.Feature.STRICT_DUPLICATE_DETECTION);

	public FixedParameters {
		Set<Machine> copy = EnumSet.noneOf(Machine.class);
		copy.addAll(machines);
		machines = Collections.unmodifiableSet(copy);
	}

	/**
	 * Reads and checks a request's body.
	 *
	 * @throws InvalidRequestException naming what is wrong, without repeating the input
	 */
	public static FixedParameters parse(String body) {
		JsonNode document = read(body);
		JsonNode fixG = document.get("fixG");
		JsonNode fixedMachines = document.get("fixedMachines");
		if (document.size() != 2 || fixG == null || fixedMachines == null) {
			throw new InvalidRequestException("The request must have exactly the fields fixG and fixedMachines");
		}
		if (!fixG.isBoolean()) {
			throw new InvalidRequestException("fixG must be true or false");
		}
		if (!fixedMachines.isArray()) {
			throw new InvalidRequestException("fixedMachines must be a list of machine names");
		}
		Set<Machine> machines = EnumSet.noneOf(Machine.class);
		for (JsonNode name : fixedMachines) {
			Optional<Machine> machine = name.isTextual() ? Machine.byName(name.textValue()) : Optional.empty();
			machines.add(machine.orElseThrow(() -> new InvalidRequestException(
					"fixedMachines names an unknown machine; the machines are " + machineNames())));
		}
		return new FixedParameters(fixG.booleanValue(), machines);
	}

	private static JsonNode read(String body) {
		if (body.length() > MAX_LENGTH) {
			throw new InvalidRequestException("The request is longer than " + MAX_LENGTH + " characters");
		}
		try {
			JsonNode document = JSON.readTree(body);
			if (document != null && document.isObject()) {
				return document;
			}
		}
		catch (IOException | NumberFormatException e) {
			// Reported below; the parser's own message would repeat the input.
		}
		throw new InvalidRequestException("The request must be a JSON object");
	}

	private static String machineNames() {
		return Stream.of(Machine.values()).map(Machine::machineName).collect(Collectors.joining(", "));
	}
}
