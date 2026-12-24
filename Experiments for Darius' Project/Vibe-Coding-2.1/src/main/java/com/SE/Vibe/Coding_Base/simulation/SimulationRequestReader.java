package com.SE.Vibe.Coding_Base.simulation;

import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Comparator;
import java.util.List;

import org.springframework.stereotype.Component;

import com.SE.Vibe.Coding_Base.config.InvalidRequestException;
import com.fasterxml.jackson.core.JsonLocation;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/**
 * Checks a run request field by field (SRS SIM-1, Table 3.3). Nothing is converted: a number in quotes or
 * with a fraction is refused. Unknown fields are ignored. A missing field of a request takes the default of
 * Table 3.3, except the name; one of an imported file takes the default of SIM-9.
 */
@Component
public class SimulationRequestReader {

	private final ObjectMapper mapper = new ObjectMapper().enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS);

	public SimulationRequest read(String body) {
		return check(object(body, "request"), 1, 10);
	}

	/**
	 * Reads the content of a configuration file in UTF-8 (SRS SIM-9). Its defaults differ from those of a
	 * request: a missing speed is 0 and therefore refused, and a missing recovery time is 0.
	 */
	public SimulationRequest readFile(byte[] content) {
		String text = content == null ? "" : new String(content, StandardCharsets.UTF_8);
		// Some editors begin a file with a byte order mark.
		return check(object(text.startsWith("\uFEFF") ? text.substring(1) : text, "file"), 0, 0);
	}

	private static SimulationRequest check(JsonNode json, int speedIfMissing, int recoveryIfMissing) {
		String name = text(json, "simulationName", "");
		require(!name.isBlank(), "simulationName must not be blank");
		int speed = integer(json, "simulationSpeed", speedIfMissing, 1, Integer.MAX_VALUE);
		require(speed >= 1, "simulationSpeed is missing; it must be at least 1");
		boolean allMachines = flag(json, "allMachines", false);
		String machineKeys = text(json, "machineKeys", "");
		int errorChance = integer(json, "errorChancePercent", 0, 0, 100);
		int nonRecoverableChance = integer(json, "nonRecoverableErrorChancePercent", 0, 0, 100);
		int retries = integer(json, "maxRetriesPerPackage", 2, 0, Integer.MAX_VALUE);
		int recovery = integer(json, "errorRecoveryTimeSec", recoveryIfMissing, 0, Integer.MAX_VALUE);
		int red = integer(json, "redPackagesCount", 1, 0, Integer.MAX_VALUE);
		int blue = integer(json, "bluePackagesCount", 1, 0, Integer.MAX_VALUE);
		require((long) red + blue >= 1, "At least one workpiece is needed: redPackagesCount + bluePackagesCount");
		require((long) red + blue <= Integer.MAX_VALUE,
				"redPackagesCount + bluePackagesCount must be at most " + Integer.MAX_VALUE);
		PackageOrder order = order(text(json, "packageOrder", PackageOrder.COLOR_SORTED.name()));
		int seed = integer(json, "randomSeed", 0, 0, Integer.MAX_VALUE);
		boolean verbose = flag(json, "verboseLog", false);
		List<SlotType> slots = allMachines ? List.of(SlotType.values()) : selected(machineKeys);
		return new SimulationRequest(name, speed, allMachines, machineKeys, slots, errorChance, nonRecoverableChance,
				retries, recovery, red, blue, order, seed, verbose);
	}

	private JsonNode object(String body, String what) {
		try {
			JsonNode json = body == null ? null : mapper.readTree(body);
			require(json != null && json.isObject(), "The " + what + " must be a JSON object");
			return json;
		} catch (JsonProcessingException problem) {
			// The parser's own text is meant for programmers; the place is what helps.
			JsonLocation place = problem.getLocation();
			throw new InvalidRequestException("The " + what + " is not valid JSON"
					+ (place == null ? "" : " (line " + place.getLineNr() + ", column " + place.getColumnNr() + ")"));
		}
	}

	/** The slots named by comma-separated keys, in line order. */
	private static List<SlotType> selected(String machineKeys) {
		require(!machineKeys.isBlank(), "A partial run needs at least one machine in machineKeys");
		List<SlotType> slots = new ArrayList<>();
		for (String key : machineKeys.split(",", -1)) {
			SlotType slot = SlotType.byKey(key.trim())
					.orElseThrow(() -> new InvalidRequestException("Unknown machine in machineKeys: \"" + key + "\""));
			require(!slots.contains(slot), "Machine named twice in machineKeys: " + slot.key());
			slots.add(slot);
		}
		slots.sort(Comparator.comparingInt(SlotType::lineIndex));
		return List.copyOf(slots);
	}

	private static PackageOrder order(String name) {
		return Arrays.stream(PackageOrder.values()).filter(order -> order.name().equals(name)).findFirst()
				.orElseThrow(() -> new InvalidRequestException("packageOrder must be COLOR_SORTED or RANDOM"));
	}

	private static int integer(JsonNode json, String name, int fallback, int minimum, int maximum) {
		JsonNode node = json.get(name);
		if (node == null) {
			return fallback;
		}
		require(node.isIntegralNumber() && node.canConvertToInt() && node.intValue() >= minimum
				&& node.intValue() <= maximum, name + " must be an integer from " + minimum + " to " + maximum);
		return node.intValue();
	}

	private static boolean flag(JsonNode json, String name, boolean fallback) {
		JsonNode node = json.get(name);
		if (node == null) {
			return fallback;
		}
		require(node.isBoolean(), name + " must be true or false");
		return node.booleanValue();
	}

	private static String text(JsonNode json, String name, String fallback) {
		JsonNode node = json.get(name);
		if (node == null) {
			return fallback;
		}
		require(node.isTextual(), name + " must be a text");
		return node.textValue();
	}

	private static void require(boolean condition, String message) {
		if (!condition) {
			throw new InvalidRequestException(message);
		}
	}
}
