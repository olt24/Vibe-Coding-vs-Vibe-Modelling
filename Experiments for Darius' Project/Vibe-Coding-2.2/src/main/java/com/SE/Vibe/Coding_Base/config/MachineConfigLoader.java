package com.SE.Vibe.Coding_Base.config;

import com.SE.Vibe.Coding_Base.config.MachineConfig.TypeConfig;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.regex.Pattern;

/** Reads and validates the machine configuration file. */
public final class MachineConfigLoader {

	public static final Set<String> SUPPORTED_TYPES = Set.of("ConveyorBelt", "HighBay", "MultiProcessingwithOven",
			"SortingLine", "VacuumGripper");

	private static final Pattern SUFFIX = Pattern.compile("[^/\\s]+/[^/\\s]*\\d+");

	private MachineConfigLoader() {
	}

	public static MachineConfig load(Path file) {
		String where = "Machine configuration " + file.toAbsolutePath() + ": ";
		JsonNode root;
		try {
			root = new ObjectMapper().readTree(Files.readString(file));
		} catch (java.nio.file.NoSuchFileException e) {
			throw new MachineConfigException(where + "file not found");
		} catch (JsonProcessingException e) {
			throw new MachineConfigException(where + "not valid JSON (" + e.getOriginalMessage() + ")", e);
		} catch (IOException e) {
			throw new MachineConfigException(where + "cannot be read (" + e.getMessage() + ")", e);
		}
		if (root == null || !root.isObject()) {
			throw new MachineConfigException(where + "the top level must be a JSON object");
		}
		String baseTopic = text(root, "baseTopic", where, "baseTopic");
		JsonNode types = root.get("types");
		if (types == null || !types.isArray() || types.isEmpty()) {
			throw new MachineConfigException(where + "'types' must be a non-empty array");
		}
		List<TypeConfig> result = new ArrayList<>();
		Set<String> machineIds = new HashSet<>();
		for (int i = 0; i < types.size(); i++) {
			JsonNode t = types.get(i);
			String at = "types[" + i + "]";
			if (!t.isObject()) {
				throw new MachineConfigException(where + at + " must be an object");
			}
			String type = text(t, "type", where, at + ".type");
			if (!SUPPORTED_TYPES.contains(type)) {
				throw new MachineConfigException(where + at + ".type '" + type + "' is not supported (supported: "
						+ String.join(", ", new java.util.TreeSet<>(SUPPORTED_TYPES)) + ")");
			}
			double co2 = factor(t, "co2PerEvent", where, at);
			double kwh = factor(t, "electricityKwhPerEvent", where, at);
			JsonNode inst = t.get("instances");
			if (inst == null || !inst.isArray() || inst.isEmpty()) {
				throw new MachineConfigException(where + at + ".instances must be a non-empty array");
			}
			List<String> suffixes = new ArrayList<>();
			for (int j = 0; j < inst.size(); j++) {
				JsonNode s = inst.get(j);
				if (!s.isTextual() || !SUFFIX.matcher(s.asText()).matches()) {
					throw new MachineConfigException(where + at + ".instances[" + j
							+ "] must be a topic suffix like 'VacuumGripper/VacuumGripper01'");
				}
				String id = machineId(s.asText());
				if (!machineIds.add(id)) {
					throw new MachineConfigException(where + "machine ID '" + id + "' is configured twice");
				}
				suffixes.add(s.asText());
			}
			result.add(new TypeConfig(type, co2, kwh, List.copyOf(suffixes)));
		}
		return new MachineConfig(baseTopic, List.copyOf(result));
	}

	/** The machine ID is the last segment of the topic suffix. */
	public static String machineId(String suffix) {
		return suffix.substring(suffix.lastIndexOf('/') + 1);
	}

	private static String text(JsonNode node, String field, String where, String path) {
		JsonNode v = node.get(field);
		if (v == null || !v.isTextual() || v.asText().isBlank()) {
			throw new MachineConfigException(where + "'" + path + "' must be a non-empty string");
		}
		return v.asText();
	}

	private static double factor(JsonNode node, String field, String where, String at) {
		JsonNode v = node.get(field);
		if (v == null || !v.isNumber() || v.asDouble() < 0) {
			throw new MachineConfigException(where + at + "." + field + " must be a number >= 0");
		}
		return v.asDouble();
	}
}
