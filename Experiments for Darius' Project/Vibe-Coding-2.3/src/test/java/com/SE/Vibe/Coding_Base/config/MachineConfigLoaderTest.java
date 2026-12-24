package com.SE.Vibe.Coding_Base.config;

import static org.junit.jupiter.api.Assertions.*;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class MachineConfigLoaderTest {

	@TempDir
	Path dir;

	private String write(String json) throws IOException {
		Path p = dir.resolve("m.json");
		Files.writeString(p, json);
		return p.toString();
	}

	private static String problem(Runnable r) {
		return assertThrows(MachineConfigException.class, r::run).getMessage();
	}

	@Test
	void deliveredFileHasTable32() {
		MachineConfig c = MachineConfigLoader.load("config/machines.json");
		assertEquals("PLC/Island 1/", c.baseTopic());
		assertEquals(List.of("ConveyorBelt", "HighBay", "MultiProcessingwithOven", "SortingLine", "VacuumGripper"),
				c.types().stream().map(MachineTypeConfig::type).toList());
		assertEquals(List.of(0.8, 1.4, 2.2, 1.0, 1.2), c.types().stream().map(MachineTypeConfig::co2PerEvent).toList());
		assertEquals(List.of(0.001, 0.006, 0.015, 0.0015, 0.0012),
				c.types().stream().map(MachineTypeConfig::electricityKwhPerEvent).toList());
		assertEquals(List.of("VacuumGripper/VacuumGripper01", "VacuumGripper/VacuumGripper02"),
				c.types().get(4).instances());
		assertEquals("MultiProcessing/MultiProcessing01", c.types().get(2).instances().get(0));
	}

	@Test
	void missingFileNamesThePath() {
		String m = problem(() -> MachineConfigLoader.load("does/not/exist.json"));
		assertTrue(m.contains("does/not/exist.json") && m.contains("does not exist"), m);
	}

	@Test
	void invalidFilesGiveClearMessages() throws IOException {
		assertTrue(problem(() -> MachineConfigLoader.load(uncheck(() -> write("{nope")))).contains("not valid JSON"));
		assertTrue(problem(() -> MachineConfigLoader.load(uncheck(() -> write("{\"types\":[]}")))).contains("baseTopic"));
		String noInst = "{\"baseTopic\":\"b/\",\"types\":[{\"type\":\"HighBay\",\"co2PerEvent\":1,\"electricityKwhPerEvent\":1,\"instances\":[]}]}";
		assertTrue(problem(() -> MachineConfigLoader.load(uncheck(() -> write(noInst)))).contains("type HighBay has no instances"));
		String neg = "{\"baseTopic\":\"b/\",\"types\":[{\"type\":\"HighBay\",\"co2PerEvent\":-1,\"electricityKwhPerEvent\":1,\"instances\":[\"HighBay/HighBay01\"]}]}";
		assertTrue(problem(() -> MachineConfigLoader.load(uncheck(() -> write(neg)))).contains("negative co2PerEvent"));
		String noName = "{\"baseTopic\":\"b/\",\"types\":[{\"co2PerEvent\":1,\"electricityKwhPerEvent\":1,\"instances\":[\"A/A01\"]}]}";
		assertTrue(problem(() -> MachineConfigLoader.load(uncheck(() -> write(noName)))).contains("no name"));
		String noFactor = "{\"baseTopic\":\"b/\",\"types\":[{\"type\":\"HighBay\",\"electricityKwhPerEvent\":1,\"instances\":[\"A/A01\"]}]}";
		assertTrue(problem(() -> MachineConfigLoader.load(uncheck(() -> write(noFactor)))).contains("co2PerEvent"));
	}

	@Test
	void duplicateMachineIdIsRejected() throws IOException {
		String dup = "{\"baseTopic\":\"b/\",\"types\":[{\"type\":\"HighBay\",\"co2PerEvent\":1,\"electricityKwhPerEvent\":1,\"instances\":[\"HighBay/HighBay01\",\"X/HighBay01\"]}]}";
		assertTrue(problem(() -> MachineConfigLoader.load(uncheck(() -> write(dup)))).contains("listed twice"));
	}

	private interface IoSupplier {
		String get() throws IOException;
	}

	private static String uncheck(IoSupplier s) {
		try {
			return s.get();
		} catch (IOException e) {
			throw new RuntimeException(e);
		}
	}
}
