package com.SE.Vibe.Coding_Base.config;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

import com.SE.Vibe.Coding_Base.config.MachineConfiguration.ConfiguredMachine;
import com.SE.Vibe.Coding_Base.monitoring.MachineType;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.DeserializationFeature;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/** Reads and checks the machine configuration file. Every problem names the file and the place. */
public final class MachineConfigurationLoader {

	/** Longest machine ID and topic the database holds; see {@code schema.sql}. */
	static final int MAX_MACHINE_ID_LENGTH = 100;
	static final int MAX_TOPIC_LENGTH = 500;

	private static final Pattern ENDING_NUMBER = Pattern.compile("(\\d+)$");

	private final ObjectMapper mapper = new ObjectMapper()
			.enable(DeserializationFeature.FAIL_ON_TRAILING_TOKENS)
			.enable(JsonParser.Feature.STRICT_DUPLICATE_DETECTION);

	public MachineConfiguration load(Path file) {
		Path absolute = file.toAbsolutePath();
		if (!Files.isRegularFile(absolute)) {
			throw new MachineConfigurationException("Machine configuration file " + absolute + " does not exist", null);
		}
		try {
			return read(mapper.readTree(Files.readString(absolute)));
		} catch (JsonProcessingException problem) {
			throw invalid(absolute, "it is not valid JSON: " + problem.getOriginalMessage() + " (line "
					+ problem.getLocation().getLineNr() + ")", problem);
		} catch (IOException problem) {
			throw invalid(absolute, "it cannot be read: " + problem, problem);
		} catch (Invalid problem) {
			throw invalid(absolute, problem.getMessage(), problem);
		}
	}

	private static MachineConfigurationException invalid(Path file, String reason, Throwable cause) {
		return new MachineConfigurationException("Machine configuration file " + file + " is invalid: " + reason,
				cause);
	}

	private static MachineConfiguration read(JsonNode root) {
		requireObject(root, "the file", Set.of("baseTopic", "types"));
		String baseTopic = text(root.get("baseTopic"), "baseTopic");
		JsonNode types = array(root.get("types"), "types");

		List<ConfiguredMachine> machines = new ArrayList<>();
		Set<String> machineIds = new HashSet<>();
		for (int typeIndex = 0; typeIndex < types.size(); typeIndex++) {
			String place = "types[" + typeIndex + "]";
			JsonNode entry = types.get(typeIndex);
			requireObject(entry, place, Set.of("type", "co2PerEvent", "electricityKwhPerEvent", "instances"));
			MachineType type = type(text(entry.get("type"), place + ".type"), place);
			double co2 = factor(entry.get("co2PerEvent"), place + ".co2PerEvent");
			double energy = factor(entry.get("electricityKwhPerEvent"), place + ".electricityKwhPerEvent");
			JsonNode instances = array(entry.get("instances"), place + ".instances");
			for (int index = 0; index < instances.size(); index++) {
				String instancePlace = place + ".instances[" + index + "]";
				String topic = baseTopic + text(instances.get(index), instancePlace);
				String[] segments = topic.split("/", -1);
				// Ingestion identifies a machine by the first four topic segments.
				check(segments.length == 4 && Arrays.stream(segments).noneMatch(String::isBlank),
						instancePlace + ": the topic \"" + topic + "\" must have exactly four non-empty segments");
				check(topic.length() <= MAX_TOPIC_LENGTH,
						instancePlace + ": the topic is longer than " + MAX_TOPIC_LENGTH + " characters");
				String machineId = segments[3];
				check(machineId.length() <= MAX_MACHINE_ID_LENGTH,
						instancePlace + ": the machine ID is longer than " + MAX_MACHINE_ID_LENGTH + " characters");
				Matcher number = ENDING_NUMBER.matcher(machineId);
				check(number.find(), instancePlace + ": the machine ID \"" + machineId + "\" must end in a number");
				check(machineIds.add(machineId), instancePlace + ": the machine ID \"" + machineId + "\" is used twice");
				String displayName = type.typeName() + " #" + number.group(1).replaceFirst("^0+(?=\\d)", "");
				machines.add(new ConfiguredMachine(type, machineId, displayName, topic, co2, energy));
			}
		}
		return new MachineConfiguration(List.copyOf(machines));
	}

	private static MachineType type(String name, String place) {
		return MachineType.byName(name).orElseThrow(() -> new Invalid(place + ".type: unknown machine type \"" + name
				+ "\"; known types are "
				+ Arrays.stream(MachineType.values()).map(MachineType::typeName).collect(Collectors.joining(", "))));
	}

	private static void requireObject(JsonNode node, String place, Set<String> keys) {
		check(node != null && node.isObject(), place + " must be a JSON object");
		for (Iterator<String> names = node.fieldNames(); names.hasNext(); ) {
			String name = names.next();
			check(keys.contains(name), place + " has the unknown field \"" + name + "\"");
		}
	}

	private static String text(JsonNode node, String place) {
		check(node != null && node.isTextual() && !node.asText().isBlank(), place + " must be a non-empty string");
		return node.asText();
	}

	private static JsonNode array(JsonNode node, String place) {
		check(node != null && node.isArray(), place + " must be an array");
		return node;
	}

	private static double factor(JsonNode node, String place) {
		check(node != null && node.isNumber() && Double.isFinite(node.asDouble()) && node.asDouble() >= 0,
				place + " must be a number of at least 0");
		return node.asDouble();
	}

	private static void check(boolean condition, String reason) {
		if (!condition) {
			throw new Invalid(reason);
		}
	}

	private static final class Invalid extends RuntimeException {

		private static final long serialVersionUID = 1L;

		Invalid(String message) {
			super(message);
		}
	}
}
