package com.SE.Vibe.Coding_Base.simulation;

import com.fasterxml.jackson.databind.JsonNode;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/**
 * Checks a run request strictly (SIM-1, I-9): types are not coerced, unknown keys are ignored, and missing keys take
 * the SIM-9 defaults (2 retries, 1 red, 1 blue, COLOR_SORTED, everything else 0, false or empty).
 */
public final class RunRequestParser {

	private RunRequestParser() {
	}

	public static RunRequest parse(JsonNode root) {
		if (root == null || !root.isObject()) {
			throw new InvalidRequestException("The request must be a JSON object");
		}
		String name = text(root, "simulationName");
		if (name.isBlank()) {
			throw new InvalidRequestException("simulationName must not be blank");
		}
		int speed = integer(root, "simulationSpeed", 0, 1, Integer.MAX_VALUE);
		boolean full = bool(root, "allMachines");
		String machineKeys = text(root, "machineKeys");
		int errorChance = integer(root, "errorChancePercent", 0, 0, 100);
		int nonRecoverable = integer(root, "nonRecoverableErrorChancePercent", 0, 0, 100);
		int retries = integer(root, "maxRetriesPerPackage", 2, 0, Integer.MAX_VALUE);
		int recovery = integer(root, "errorRecoveryTimeSec", 0, 0, Integer.MAX_VALUE);
		int red = integer(root, "redPackagesCount", 1, 0, Integer.MAX_VALUE);
		int blue = integer(root, "bluePackagesCount", 1, 0, Integer.MAX_VALUE);
		if (red + (long) blue < 1) {
			throw new InvalidRequestException("redPackagesCount and bluePackagesCount must not both be 0");
		}
		PackageOrder order = order(root);
		int seed = integer(root, "randomSeed", 0, 0, Integer.MAX_VALUE);
		boolean verbose = bool(root, "verboseLog");
		List<String> slotKeys = full ? List.of() : slotKeys(machineKeys);
		return new RunRequest(name, speed, full, machineKeys, slotKeys, errorChance, nonRecoverable, retries, recovery,
				red, blue, order, seed, verbose);
	}

	private static JsonNode value(JsonNode root, String key) {
		JsonNode node = root.get(key);
		return node == null || node.isNull() ? null : node;
	}

	private static String text(JsonNode root, String key) {
		JsonNode node = value(root, key);
		if (node == null) {
			return "";
		}
		if (!node.isTextual()) {
			throw new InvalidRequestException(key + " must be text");
		}
		return node.asText();
	}

	private static boolean bool(JsonNode root, String key) {
		JsonNode node = value(root, key);
		if (node == null) {
			return false;
		}
		if (!node.isBoolean()) {
			throw new InvalidRequestException(key + " must be true or false");
		}
		return node.asBoolean();
	}

	private static int integer(JsonNode root, String key, int fallback, int min, int max) {
		JsonNode node = value(root, key);
		if (node == null) {
			return check(key, fallback, min, max);
		}
		if (!node.isIntegralNumber() || !node.canConvertToInt()) {
			throw new InvalidRequestException(key + " must be an integer" + range(min, max));
		}
		return check(key, node.asInt(), min, max);
	}

	private static int check(String key, int value, int min, int max) {
		if (value < min || value > max) {
			throw new InvalidRequestException(key + " must be an integer" + range(min, max));
		}
		return value;
	}

	private static String range(int min, int max) {
		if (max == Integer.MAX_VALUE) {
			return min == Integer.MIN_VALUE ? "" : " of at least " + min;
		}
		return " from " + min + " to " + max;
	}

	private static PackageOrder order(JsonNode root) {
		JsonNode node = value(root, "packageOrder");
		if (node == null) {
			return PackageOrder.COLOR_SORTED;
		}
		if (node.isTextual()) {
			for (PackageOrder o : PackageOrder.values()) {
				if (o.name().equals(node.asText())) {
					return o;
				}
			}
		}
		throw new InvalidRequestException("packageOrder must be COLOR_SORTED or RANDOM");
	}

	/** The selected slots of a partial run in line order; each key must be known and named once. */
	private static List<String> slotKeys(String machineKeys) {
		if (machineKeys.isBlank()) {
			throw new InvalidRequestException("machineKeys must name at least one slot for a partial run");
		}
		Set<String> seen = new HashSet<>();
		for (String raw : machineKeys.split(",", -1)) {
			String key = raw.trim();
			if (key.isEmpty()) {
				throw new InvalidRequestException("machineKeys must not contain an empty slot key");
			}
			try {
				Slots.byKey(key);
			} catch (IllegalArgumentException e) {
				throw new InvalidRequestException("machineKeys names an unknown slot: " + key);
			}
			if (!seen.add(key)) {
				throw new InvalidRequestException("machineKeys names the slot " + key + " twice");
			}
		}
		List<String> inLineOrder = new ArrayList<>();
		for (SlotDefinition def : Slots.ALL) {
			if (seen.contains(def.key())) {
				inLineOrder.add(def.key());
			}
		}
		return inLineOrder;
	}
}
