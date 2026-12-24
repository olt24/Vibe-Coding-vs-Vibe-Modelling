package com.SE.Vibe.Coding_Base.simulation.run;

import com.SE.Vibe.Coding_Base.simulation.PackageOrder;
import com.SE.Vibe.Coding_Base.simulation.SlotKey;
import com.fasterxml.jackson.databind.JsonNode;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

/**
 * Reads and validates a run configuration (SIM-1, SIM-9, I-9). Missing keys take the SIM-9 defaults,
 * unknown keys are ignored, anything of the wrong type or outside Table 3.3 is refused with a message
 * that names the problem.
 */
public final class SimulationRequestParser {

	/** The keys of Table 3.3. */
	private static final List<String> KEYS = List.of("simulationName", "simulationSpeed", "allMachines", "machineKeys",
			"errorChancePercent", "nonRecoverableErrorChancePercent", "maxRetriesPerPackage", "errorRecoveryTimeSec",
			"redPackagesCount", "bluePackagesCount", "packageOrder", "randomSeed", "verboseLog");

	private SimulationRequestParser() {
	}

	/**
	 * Reads an imported configuration file (SIM-9). Unlike a start request, a missing speed counts as 0 and is
	 * therefore refused, and a key that is present with null is a value outside Table 3.3.
	 */
	public static RunConfig parseImport(JsonNode file) {
		if (file == null || !file.isObject()) {
			throw new ValidationException("The file must hold a JSON object");
		}
		for (String key : KEYS) {
			if (file.has(key) && file.get(key).isNull()) {
				throw new ValidationException(key + " must not be null");
			}
		}
		RunConfig config = parse(file);
		if (!file.has("simulationSpeed")) {
			throw new ValidationException("simulationSpeed is missing: the speed must be at least 1");
		}
		return config;
	}

	public static RunConfig parse(JsonNode body) {
		if (body == null || !body.isObject()) {
			throw new ValidationException("The request must be a JSON object");
		}
		String name = name(body);
		int speed = integer(body, "simulationSpeed", 1, 1, Integer.MAX_VALUE);
		boolean full = bool(body, "allMachines", false);
		String keysAsSent = "";
		List<SlotKey> slots;
		if (full) {
			JsonNode k = body.get("machineKeys");
			keysAsSent = k != null && k.isTextual() ? k.asText() : "";
			slots = List.of(SlotKey.values());
		} else {
			keysAsSent = text(body, "machineKeys", "");
			slots = selected(keysAsSent);
		}
		int errorChance = integer(body, "errorChancePercent", 0, 0, 100);
		int nonRecoverable = integer(body, "nonRecoverableErrorChancePercent", 0, 0, 100);
		int retries = integer(body, "maxRetriesPerPackage", 2, 0, Integer.MAX_VALUE);
		int recovery = integer(body, "errorRecoveryTimeSec", 0, 0, Integer.MAX_VALUE / 1000);
		int red = integer(body, "redPackagesCount", 1, 0, Integer.MAX_VALUE);
		int blue = integer(body, "bluePackagesCount", 1, 0, Integer.MAX_VALUE);
		if ((long) red + blue == 0) {
			throw new ValidationException("A run needs at least one workpiece: redPackagesCount and bluePackagesCount are both 0");
		}
		PackageOrder order = order(body);
		int seed = integer(body, "randomSeed", 0, 0, Integer.MAX_VALUE);
		boolean verbose = bool(body, "verboseLog", false);
		return new RunConfig(name, speed, full, keysAsSent, slots, errorChance, nonRecoverable, retries, recovery, red, blue,
				order, seed, verbose);
	}

	private static String name(JsonNode body) {
		JsonNode n = body.get("simulationName");
		if (n == null || n.isNull()) {
			throw new ValidationException("simulationName is missing: the name must not be blank");
		}
		if (!n.isTextual()) {
			throw new ValidationException("simulationName must be text");
		}
		if (n.asText().isBlank()) {
			throw new ValidationException("simulationName must not be blank");
		}
		return n.asText();
	}

	private static List<SlotKey> selected(String keys) {
		if (keys.isBlank()) {
			throw new ValidationException("A partial run needs at least one machine: machineKeys is empty");
		}
		Set<SlotKey> chosen = new HashSet<>();
		for (String part : keys.split(",", -1)) {
			String key = part.trim();
			if (key.isEmpty()) {
				throw new ValidationException("machineKeys has an empty entry");
			}
			SlotKey slot;
			try {
				slot = SlotKey.fromKey(key);
			} catch (IllegalArgumentException e) {
				throw new ValidationException("Unknown machine key '" + key + "' in machineKeys");
			}
			if (!chosen.add(slot)) {
				throw new ValidationException("Machine key '" + key + "' appears twice in machineKeys");
			}
		}
		List<SlotKey> slots = new ArrayList<>(chosen);
		slots.sort(Comparator.comparingInt(SlotKey::lineIndex));
		return List.copyOf(slots);
	}

	private static PackageOrder order(JsonNode body) {
		JsonNode n = body.get("packageOrder");
		if (n == null || n.isNull()) {
			return PackageOrder.COLOR_SORTED;
		}
		if (n.isTextual()) {
			for (PackageOrder o : PackageOrder.values()) {
				if (o.name().equals(n.asText())) {
					return o;
				}
			}
		}
		throw new ValidationException("packageOrder must be COLOR_SORTED or RANDOM");
	}

	private static int integer(JsonNode body, String key, int fallback, int min, int max) {
		JsonNode n = body.get(key);
		if (n == null || n.isNull()) {
			return fallback;
		}
		if (!n.isIntegralNumber() || !n.canConvertToInt()) {
			throw new ValidationException(key + " must be a whole number" + (n.isNumber() ? " within 32 bits" : ""));
		}
		int v = n.asInt();
		if (v < min || v > max) {
			String range = max == Integer.MAX_VALUE ? "at least " + min : "from " + min + " to " + max;
			throw new ValidationException(key + " must be " + range + " but was " + v);
		}
		return v;
	}

	private static boolean bool(JsonNode body, String key, boolean fallback) {
		JsonNode n = body.get(key);
		if (n == null || n.isNull()) {
			return fallback;
		}
		if (!n.isBoolean()) {
			throw new ValidationException(key + " must be true or false");
		}
		return n.asBoolean();
	}

	private static String text(JsonNode body, String key, String fallback) {
		JsonNode n = body.get(key);
		if (n == null || n.isNull()) {
			return fallback;
		}
		if (!n.isTextual()) {
			throw new ValidationException(key + " must be text");
		}
		return n.asText();
	}
}
