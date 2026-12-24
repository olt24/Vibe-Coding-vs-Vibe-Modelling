package com.SE.Vibe.Coding_Base.config;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.stream.Collectors;
import java.util.stream.Stream;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.Arguments;
import org.junit.jupiter.params.provider.MethodSource;

import com.SE.Vibe.Coding_Base.config.MachineConfiguration.ConfiguredMachine;
import com.SE.Vibe.Coding_Base.monitoring.MachineType;

class MachineConfigurationLoaderTests {

	private final MachineConfigurationLoader loader = new MachineConfigurationLoader();

	@TempDir
	Path directory;

	/** The delivered file holds exactly SRS Table 3.2. */
	@Test
	void readsTheDeliveredFile() {
		List<ConfiguredMachine> machines = loader.load(Path.of("config/machines.json")).machines();

		assertEquals(List.of(
				machine(MachineType.CONVEYOR_BELT, "ConveyorBelt/ConveyorBelt01", "ConveyorBelt #1", 0.8, 0.001),
				machine(MachineType.HIGH_BAY, "HighBay/HighBay01", "HighBay #1", 1.4, 0.006),
				machine(MachineType.MULTI_PROCESSING, "MultiProcessing/MultiProcessing01",
						"MultiProcessingwithOven #1", 2.2, 0.015),
				machine(MachineType.SORTING_LINE, "SortingLine/SortingLine01", "SortingLine #1", 1.0, 0.0015),
				machine(MachineType.VACUUM_GRIPPER, "VacuumGripper/VacuumGripper01", "VacuumGripper #1", 1.2, 0.0012),
				machine(MachineType.VACUUM_GRIPPER, "VacuumGripper/VacuumGripper02", "VacuumGripper #2", 1.2, 0.0012)),
				machines);
	}

	private static ConfiguredMachine machine(MachineType type, String suffix, String displayName, double co2,
			double energy) {
		return new ConfiguredMachine(type, suffix.substring(suffix.indexOf('/') + 1), displayName,
				"PLC/Island 1/" + suffix, co2, energy);
	}

	@Test
	void takesTheWholeEndingNumberIntoTheDisplayName() throws IOException {
		Path file = write(file("\"HighBay\"", "1", "1", "[\"HighBay/Bay2x010\"]"));

		assertEquals("HighBay #10", loader.load(file).machines().get(0).displayName());
	}

	@Test
	void acceptsNamesAtTheLengthLimits() throws IOException {
		Path longId = write(file("\"HighBay\"", "1", "1", instance("HighBay", machineId(100))));
		assertEquals(machineId(100), loader.load(longId).machines().get(0).machineId());

		// "PLC/Island 1/" and "/HighBay01" leave 477 characters for the third segment.
		Path longTopic = write(file("\"HighBay\"", "1", "1", instance("H".repeat(477), "HighBay01")));
		assertEquals(500, loader.load(longTopic).machines().get(0).mqttTopic().length());
	}

	private static String machineId(int length) {
		return "B".repeat(length - 1) + "1";
	}

	private static String instance(String type, String machineId) {
		return "[\"" + type + "/" + machineId + "\"]";
	}

	@Test
	void reportsAMissingFileWithItsPath() {
		Path file = directory.resolve("missing.json");

		MachineConfigurationException problem = assertThrows(MachineConfigurationException.class,
				() -> loader.load(file));

		assertTrue(problem.getMessage().contains(file.toAbsolutePath().toString()), problem.getMessage());
		assertTrue(problem.getMessage().contains("does not exist"), problem.getMessage());
	}

	static Stream<Arguments> invalidFiles() {
		String type = "\"HighBay\"";
		String instances = "[\"HighBay/HighBay01\"]";
		return Stream.of(
				Arguments.of("{", "not valid JSON"),
				Arguments.of(file(type, "1", "1", instances) + " {}", "not valid JSON"),
				Arguments.of("", "must be a JSON object"),
				Arguments.of("[]", "must be a JSON object"),
				Arguments.of("{\"types\": []}", "baseTopic"),
				Arguments.of("{\"baseTopic\": \"PLC/Island 1/\"}", "types must be an array"),
				Arguments.of("{\"baseTopic\": \"PLC/Island 1/\", \"types\": [], \"extra\": 1}", "\"extra\""),
				Arguments.of(file("\"Crane\"", "1", "1", instances), "unknown machine type \"Crane\""),
				Arguments.of(file(type, "-1", "1", instances), "co2PerEvent"),
				Arguments.of(file(type, "\"1\"", "1", instances), "co2PerEvent"),
				Arguments.of(file(type, "1", "null", instances), "electricityKwhPerEvent"),
				Arguments.of(file(type, "1", "1", "\"HighBay/HighBay01\""), "instances must be an array"),
				Arguments.of(file(type, "1", "1", "[7]"), "instances[0]"),
				Arguments.of(file(type, "1", "1", "[\"HighBay01\"]"), "four non-empty segments"),
				Arguments.of(file(type, "1", "1", "[\"HighBay/\"]"), "four non-empty segments"),
				Arguments.of(file(type, "1", "1", "[\"HighBay/HighBay\"]"), "must end in a number"),
				Arguments.of(file(type, "1", "1", "[\"HighBay/HighBay01\", \"Other/HighBay01\"]"), "used twice"),
				Arguments.of(file(type, "1", "1", instance("HighBay", machineId(101))),
						"machine ID is longer than 100 characters"),
				Arguments.of(file(type, "1", "1", instance("H".repeat(487), "HighBay01")),
						"topic is longer than 500 characters"));
	}

	@ParameterizedTest
	@MethodSource("invalidFiles")
	void reportsWhatIsWrong(String content, String reason) throws IOException {
		Path file = write(content);

		MachineConfigurationException problem = assertThrows(MachineConfigurationException.class,
				() -> loader.load(file));

		String message = problem.getMessage();
		assertTrue(message.contains(file.toString()) && message.contains(reason), message);
	}

	private static String file(String type, String co2, String energy, String instances) {
		return Stream.of("{\"baseTopic\": \"PLC/Island 1/\", \"types\": [{\"type\": ", type, ", \"co2PerEvent\": ",
				co2, ", \"electricityKwhPerEvent\": ", energy, ", \"instances\": ", instances, "}]}")
				.collect(Collectors.joining());
	}

	private Path write(String content) throws IOException {
		return Files.writeString(directory.resolve("machines.json"), content);
	}
}
