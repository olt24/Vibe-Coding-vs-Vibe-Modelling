package com.SE.Vibe.Coding_Base.config;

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

/** Reads and validates the machine configuration file. */
public final class MachineConfigLoader {

	private static final ObjectMapper MAPPER = new ObjectMapper();

	private MachineConfigLoader() {
	}

	public static MachineConfig load(String file) {
		Path path = Path.of(file);
		if (!Files.isRegularFile(path)) {
			throw new MachineConfigException(file, "the file does not exist");
		}
		JsonNode root;
		try {
			root = MAPPER.readTree(Files.readAllBytes(path));
		} catch (JsonProcessingException e) {
			throw new MachineConfigException(file, "it is not valid JSON (" + e.getOriginalMessage() + ")");
		} catch (IOException e) {
			throw new MachineConfigException(file, "it cannot be read (" + e.getMessage() + ")");
		}
		return parse(file, root);
	}

	static MachineConfig parse(String file, JsonNode root) {
		if (root == null || !root.isObject()) {
			throw new MachineConfigException(file, "the top level must be a JSON object");
		}
		JsonNode base = root.get("baseTopic");
		if (base == null || !base.isTextual() || base.asText().isEmpty()) {
			throw new MachineConfigException(file, "baseTopic is missing");
		}
		JsonNode typesNode = root.get("types");
		if (typesNode == null || !typesNode.isArray() || typesNode.isEmpty()) {
			throw new MachineConfigException(file, "types must be a non-empty array");
		}
		List<MachineTypeConfig> types = new ArrayList<>();
		Set<String> ids = new HashSet<>();
		for (JsonNode t : typesNode) {
			JsonNode name = t.get("type");
			if (name == null || !name.isTextual() || name.asText().isBlank()) {
				throw new MachineConfigException(file, "a type has no name");
			}
			String type = name.asText();
			double co2 = factor(file, type, t, "co2PerEvent");
			double kwh = factor(file, type, t, "electricityKwhPerEvent");
			JsonNode inst = t.get("instances");
			if (inst == null || !inst.isArray() || inst.isEmpty()) {
				throw new MachineConfigException(file, "type " + type + " has no instances");
			}
			List<String> suffixes = new ArrayList<>();
			for (JsonNode i : inst) {
				if (!i.isTextual() || i.asText().isBlank()) {
					throw new MachineConfigException(file, "type " + type + " has an instance that is not a text");
				}
				String suffix = i.asText();
				String id = machineId(suffix);
				if (!id.matches(".*\\d+$")) {
					throw new MachineConfigException(file,
							"machine ID " + id + " of type " + type + " must end with a number");
				}
				if (!ids.add(id)) {
					throw new MachineConfigException(file, "machine ID " + id + " is listed twice");
				}
				suffixes.add(suffix);
			}
			types.add(new MachineTypeConfig(type, co2, kwh, List.copyOf(suffixes)));
		}
		return new MachineConfig(base.asText(), List.copyOf(types));
	}

	/** The machine ID is the last segment of the instance suffix. */
	public static String machineId(String suffix) {
		return suffix.substring(suffix.lastIndexOf('/') + 1);
	}

	private static double factor(String file, String type, JsonNode t, String field) {
		JsonNode v = t.get(field);
		if (v == null || !v.isNumber()) {
			throw new MachineConfigException(file, "type " + type + " has no number " + field);
		}
		if (v.asDouble() < 0) {
			throw new MachineConfigException(file, "type " + type + " has a negative " + field);
		}
		return v.asDouble();
	}
}
