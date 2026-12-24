package com.SE.Vibe.Coding_Base.simulation.run;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import java.io.IOException;
import java.util.LinkedHashMap;
import java.util.Map;

/** The run configuration file (SIM-8, SIM-9): its content and its name. */
final class RunConfigFile {

	private static final ObjectMapper MAPPER = new ObjectMapper();

	private RunConfigFile() {
	}

	/** Pretty-printed UTF-8 JSON with exactly the keys of Table 3.3. */
	static byte[] write(RunConfig c) {
		Map<String, Object> keys = new LinkedHashMap<>();
		keys.put("simulationName", c.name());
		keys.put("simulationSpeed", c.speed());
		keys.put("allMachines", c.fullRun());
		keys.put("machineKeys", c.machineKeys());
		keys.put("errorChancePercent", c.errorChancePercent());
		keys.put("nonRecoverableErrorChancePercent", c.nonRecoverableErrorChancePercent());
		keys.put("maxRetriesPerPackage", c.maxRetriesPerPackage());
		keys.put("errorRecoveryTimeSec", c.errorRecoveryTimeSec());
		keys.put("redPackagesCount", c.redPackagesCount());
		keys.put("bluePackagesCount", c.bluePackagesCount());
		keys.put("packageOrder", c.packageOrder().name());
		keys.put("randomSeed", c.randomSeed());
		keys.put("verboseLog", c.verboseLog());
		try {
			return MAPPER.writerWithDefaultPrettyPrinter().writeValueAsBytes(keys);
		} catch (IOException e) {
			throw new IllegalStateException(e);
		}
	}

	/** {@code <run name>.json}; characters a file system refuses become {@code _}. */
	static String fileName(String runName) {
		return runName.replaceAll("[\\\\/:*?\"<>|\\p{Cntrl}]", "_") + ".json";
	}

	/**
	 * Reads the one JSON value of a file; the bytes decide the UTF encoding.
	 *
	 * @throws ValidationException if the content is not JSON or has more after the value
	 */
	static JsonNode read(byte[] content) {
		if (content != null) {
			try (JsonParser parser = MAPPER.createParser(content)) {
				JsonNode value = MAPPER.readTree(parser);
				if (value != null && parser.nextToken() == null) {
					return value;
				}
			} catch (IOException e) {
				// reported below
			}
		}
		throw new ValidationException("The file is not valid JSON");
	}
}
