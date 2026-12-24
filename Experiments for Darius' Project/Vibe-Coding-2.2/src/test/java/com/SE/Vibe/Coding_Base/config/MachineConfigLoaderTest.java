package com.SE.Vibe.Coding_Base.config;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class MachineConfigLoaderTest {

	@TempDir
	Path dir;

	private MachineConfigException fails(String json) throws IOException {
		Path file = dir.resolve("machines.json");
		Files.writeString(file, json);
		return assertThrows(MachineConfigException.class, () -> MachineConfigLoader.load(file));
	}

	@Test
	void deliveredFileHoldsTable32InOrder() {
		MachineConfig c = MachineConfigLoader.load(Path.of("config/machines.json"));
		assertEquals("PLC/Island 1/", c.baseTopic());
		assertEquals(java.util.List.of("ConveyorBelt", "HighBay", "MultiProcessingwithOven", "SortingLine", "VacuumGripper"),
				c.types().stream().map(MachineConfig.TypeConfig::type).toList());
		assertEquals(java.util.List.of(0.8, 1.4, 2.2, 1.0, 1.2),
				c.types().stream().map(MachineConfig.TypeConfig::co2PerEvent).toList());
		assertEquals(java.util.List.of(0.001, 0.006, 0.015, 0.0015, 0.0012),
				c.types().stream().map(MachineConfig.TypeConfig::electricityKwhPerEvent).toList());
		assertEquals(java.util.List.of("VacuumGripper/VacuumGripper01", "VacuumGripper/VacuumGripper02"),
				c.types().get(4).instances());
	}

	@Test
	void missingFileIsReportedWithItsPath() {
		MachineConfigException e = assertThrows(MachineConfigException.class,
				() -> MachineConfigLoader.load(dir.resolve("nope.json")));
		assertTrue(e.getMessage().contains("nope.json") && e.getMessage().contains("not found"), e.getMessage());
	}

	@Test
	void invalidJsonIsRejected() throws IOException {
		assertTrue(fails("{ not json").getMessage().contains("not valid JSON"));
	}

	@Test
	void missingBaseTopicIsRejected() throws IOException {
		assertTrue(fails("""
				{ "types": [] }
				""").getMessage().contains("baseTopic"));
	}

	@Test
	void emptyTypesAreRejected() throws IOException {
		assertTrue(fails("""
				{ "baseTopic": "PLC/Island 1/", "types": [] }
				""").getMessage().contains("types"));
	}

	@Test
	void unsupportedTypeIsRejected() throws IOException {
		assertTrue(fails("""
				{ "baseTopic": "x/", "types": [ { "type": "Toaster", "co2PerEvent": 1,
				  "electricityKwhPerEvent": 1, "instances": ["Toaster/Toaster01"] } ] }
				""").getMessage().contains("Toaster"));
	}

	@Test
	void negativeOrMissingFactorIsRejected() throws IOException {
		assertTrue(fails("""
				{ "baseTopic": "x/", "types": [ { "type": "HighBay", "co2PerEvent": -1,
				  "electricityKwhPerEvent": 1, "instances": ["HighBay/HighBay01"] } ] }
				""").getMessage().contains("co2PerEvent"));
		assertTrue(fails("""
				{ "baseTopic": "x/", "types": [ { "type": "HighBay", "co2PerEvent": 1,
				  "instances": ["HighBay/HighBay01"] } ] }
				""").getMessage().contains("electricityKwhPerEvent"));
	}

	@Test
	void emptyOrBadInstancesAreRejected() throws IOException {
		assertTrue(fails("""
				{ "baseTopic": "x/", "types": [ { "type": "HighBay", "co2PerEvent": 1,
				  "electricityKwhPerEvent": 1, "instances": [] } ] }
				""").getMessage().contains("instances"));
		assertTrue(fails("""
				{ "baseTopic": "x/", "types": [ { "type": "HighBay", "co2PerEvent": 1,
				  "electricityKwhPerEvent": 1, "instances": ["HighBay"] } ] }
				""").getMessage().contains("instances[0]"));
	}

	@Test
	void duplicateMachineIdIsRejected() throws IOException {
		assertTrue(fails("""
				{ "baseTopic": "x/", "types": [
				  { "type": "HighBay", "co2PerEvent": 1, "electricityKwhPerEvent": 1, "instances": ["HighBay/HighBay01"] },
				  { "type": "HighBay", "co2PerEvent": 1, "electricityKwhPerEvent": 1, "instances": ["A/HighBay01"] } ] }
				""").getMessage().contains("HighBay01"));
	}
}
