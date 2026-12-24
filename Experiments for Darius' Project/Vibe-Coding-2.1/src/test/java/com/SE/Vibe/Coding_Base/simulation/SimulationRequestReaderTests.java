package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

import com.SE.Vibe.Coding_Base.config.InvalidRequestException;

class SimulationRequestReaderTests {

	private final SimulationRequestReader reader = new SimulationRequestReader();

	@Test
	void takesTheDefaultsOfTheTableForMissingFields() {
		assertEquals(new SimulationRequest("A", 1, true, "", List.of(SlotType.values()), 0, 0, 2, 10, 1, 1,
				PackageOrder.COLOR_SORTED, 0, false), reader.read("{\"simulationName\": \"A\", \"allMachines\": true}"));
	}

	@Test
	void readsEveryFieldAndIgnoresUnknownOnes() {
		SimulationRequest request = reader.read("""
				{"simulationName": " Run ", "simulationSpeed": 12345, "allMachines": false,
				 "machineKeys": "highBay, sortingLine", "errorChancePercent": 30,
				 "nonRecoverableErrorChancePercent": 10, "maxRetriesPerPackage": 0, "errorRecoveryTimeSec": 0,
				 "redPackagesCount": 0, "bluePackagesCount": 3, "packageOrder": "RANDOM", "randomSeed": 2147483647,
				 "verboseLog": true, "colour": "green"}""");

		assertEquals(new SimulationRequest(" Run ", 12345, false, "highBay, sortingLine",
				List.of(SlotType.SORTING_LINE, SlotType.HIGH_BAY), 30, 10, 0, 0, 0, 3, PackageOrder.RANDOM,
				Integer.MAX_VALUE, true), request);
		assertEquals(0, request.parameters(5).errorRecoveryTimeMs());
		assertEquals(5, request.parameters(5).randomSeed());
	}

	@Test
	void ignoresTheMachineKeysOfAFullRun() {
		SimulationRequest request = reader.read(
				"{\"simulationName\": \"A\", \"allMachines\": true, \"machineKeys\": \"nonsense\"}");

		assertEquals("nonsense", request.machineKeys());
		assertEquals(6, request.slots().size());
	}

	private SimulationRequest readFile(String content) {
		return reader.readFile(content.getBytes(StandardCharsets.UTF_8));
	}

	@Test
	void takesTheDefaultsOfSim9ForKeysMissingInAFile() {
		assertEquals(new SimulationRequest("A", 3, true, "", List.of(SlotType.values()), 0, 0, 2, 0, 1, 1,
				PackageOrder.COLOR_SORTED, 0, false),
				readFile("{\"simulationName\": \"A\", \"simulationSpeed\": 3, \"allMachines\": true}"));
	}

	@Test
	void readsAPartialRunFromAFileWithAByteOrderMark() {
		SimulationRequest request = readFile("\uFEFF{\"simulationName\": \"F\u00f6rder\", \"simulationSpeed\": 7, "
				+ "\"machineKeys\": \"highBay\", \"redPackagesCount\": 0, \"colour\": 1}");

		assertEquals("F\u00f6rder", request.simulationName());
		assertEquals(7, request.simulationSpeed());
		assertEquals(List.of(SlotType.HIGH_BAY), request.slots());
		assertEquals(1, request.bluePackagesCount());
	}

	@ParameterizedTest
	@CsvSource(delimiter = '|', value = {
			"x                                                                        | not valid JSON",
			"[1]                                                                      | JSON object",
			"''                                                                       | JSON object",
			"{\"simulationSpeed\": 1, \"allMachines\": true}                           | simulationName",
			"{\"simulationName\": \"\", \"simulationSpeed\": 1, \"allMachines\": true}   | simulationName",
			"{\"simulationName\": \"A\", \"allMachines\": true}                           | simulationSpeed",
			"{\"simulationName\": \"A\", \"simulationSpeed\": 0, \"allMachines\": true}  | simulationSpeed",
			"{\"simulationName\": \"A\", \"simulationSpeed\": 1}                           | at least one machine",
			"{\"simulationName\": \"A\", \"simulationSpeed\": 1, \"allMachines\": true, \"errorChancePercent\": 101} | errorChancePercent",
			"{\"simulationName\": \"A\", \"simulationSpeed\": 1, \"allMachines\": true, \"redPackagesCount\": 0, \"bluePackagesCount\": 0} | workpiece",
			"{\"simulationName\": \"A\", \"simulationSpeed\": 1, \"allMachines\": true, \"randomSeed\": null}        | randomSeed"
	})
	void refusesAFile(String content, String message) {
		String refusal = assertThrows(InvalidRequestException.class, () -> readFile(content)).getMessage();

		assertTrue(refusal.contains(message), () -> refusal);
	}

	@Test
	void saysWhereAFileStopsBeingJson() {
		String twoLines = String.join(System.lineSeparator(), "{", "  \"a\" x");

		assertEquals("The file is not valid JSON (line 2, column 8)",
				assertThrows(InvalidRequestException.class, () -> readFile(twoLines)).getMessage());
	}

	private String refusal(String body) {
		return assertThrows(InvalidRequestException.class, () -> reader.read(body)).getMessage();
	}

	@ParameterizedTest
	@ValueSource(strings = { "", "x", "[]", "1", "{\"simulationName\": \"A\"} x" })
	void refusesWhatIsNoJsonObject(String body) {
		assertTrue(refusal(body).contains("JSON"));
	}

	@ParameterizedTest
	@CsvSource(delimiter = '|', value = {
			"\"simulationName\": null                 | simulationName",
			"\"simulationName\": \"  \"               | simulationName",
			"\"simulationName\": 5                    | simulationName",
			"\"simulationSpeed\": 0                   | simulationSpeed",
			"\"simulationSpeed\": \"10\"              | simulationSpeed",
			"\"allMachines\": \"true\"                | allMachines",
			"\"errorChancePercent\": 101              | errorChancePercent",
			"\"errorChancePercent\": -1               | errorChancePercent",
			"\"nonRecoverableErrorChancePercent\": 101 | nonRecoverableErrorChancePercent",
			"\"maxRetriesPerPackage\": -1             | maxRetriesPerPackage",
			"\"errorRecoveryTimeSec\": 1.5            | errorRecoveryTimeSec",
			"\"redPackagesCount\": \"2\"              | redPackagesCount",
			"\"redPackagesCount\": 1.0                | redPackagesCount",
			"\"bluePackagesCount\": 2147483648        | bluePackagesCount",
			"\"redPackagesCount\": 2147483647         | at most",
			"\"randomSeed\": -1                       | randomSeed",
			"\"packageOrder\": \"random\"             | packageOrder",
			"\"verboseLog\": 0                        | verboseLog",
			"\"redPackagesCount\": 0, \"bluePackagesCount\": 0 | workpiece",
			"\"allMachines\": false                   | at least one machine",
			"\"allMachines\": false, \"machineKeys\": \"highBay,crane\"   | Unknown machine",
			"\"allMachines\": false, \"machineKeys\": \"highBay,\"        | Unknown machine",
			"\"allMachines\": false, \"machineKeys\": \"highBay,highBay\" | twice"
	})
	void refusesAValueOutsideTheRules(String fields, String message) {
		// A later field replaces an earlier one of the same name.
		String body = "{\"simulationName\": \"A\", \"allMachines\": true, " + fields.trim() + "}";

		assertTrue(refusal(body).contains(message), () -> refusal(body));
	}
}
