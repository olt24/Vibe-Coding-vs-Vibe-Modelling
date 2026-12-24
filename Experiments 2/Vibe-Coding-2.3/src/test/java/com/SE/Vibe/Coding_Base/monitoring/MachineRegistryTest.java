package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.*;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.junit.jupiter.api.Test;

class MachineRegistryTest {

	private static final String FILE = "config/machines.json";

	@Test
	void registersSixMachinesInFileOrder() {
		MachineRegistry r = RegistryTestSupport.registry(FILE, 1);
		List<String> names = r.findAllInRegistrationOrder().stream().map(MonitoringMachine::getDisplayName).toList();
		assertEquals(List.of("ConveyorBelt #1", "HighBay #1", "MultiProcessingwithOven #1", "SortingLine #1",
				"VacuumGripper #1", "VacuumGripper #2"), names);
	}

	@Test
	void lineOrderIsTable12() {
		MachineRegistry r = RegistryTestSupport.registry(FILE, 1);
		List<MonitoringMachine> line = r.findAllInLineOrder();
		assertEquals(List.of("SortingLine01", "VacuumGripper01", "ConveyorBelt01", "VacuumGripper02",
				"MultiProcessing01", "HighBay01"), line.stream().map(MonitoringMachine::getMachineId).toList());
		assertEquals(List.of(0, 1, 2, 3, 4, 5), line.stream().map(MonitoringMachine::getLineIndex).toList());
		assertEquals(List.of(3, 4, 0, 5, 2, 1), line.stream().map(MonitoringMachine::getRegistrationIndex).toList());
	}

	@Test
	void namesTopicsAndFactors() {
		MachineRegistry r = RegistryTestSupport.registry(FILE, 1);
		MonitoringMachine mp = r.findAllInLineOrder().get(4);
		assertEquals("MultiProcessingwithOven", mp.getName());
		assertEquals("MultiProcessingwithOven #1", mp.getDisplayName());
		assertEquals("PLC/Island 1/MultiProcessing/MultiProcessing01", mp.getMqttTopic());
		assertEquals(2.2, mp.getCo2PerEvent());
		assertEquals(0.015, mp.getElectricityKwhPerEvent());
		MonitoringMachine g2 = r.findAllInLineOrder().get(3);
		assertEquals("VacuumGripper #2", g2.getDisplayName());
		assertEquals(1.2, g2.getCo2PerEvent());
		assertInstanceOf(MonitoringVacuumGripper.class, g2);
		assertInstanceOf(MonitoringSortingLine.class, r.findAllInLineOrder().get(0));
		assertInstanceOf(MonitoringConveyorBelt.class, r.findAllInLineOrder().get(2));
		assertInstanceOf(MonitoringHighBay.class, r.findAllInLineOrder().get(5));
	}

	@Test
	void initialValues() {
		MachineRegistry r = RegistryTestSupport.registry(FILE, 1);
		for (MonitoringMachine m : r.findAllInLineOrder()) {
			assertEquals(MachineState.STOPPED, m.getState());
			assertEquals("Never", m.getLastMaintenance());
			assertEquals("Unknown", m.getMaintenanceDue());
		}
	}

	@Test
	void identifiersAreUnique() {
		MachineRegistry r = RegistryTestSupport.registry(FILE, 1);
		Set<Long> ids = new HashSet<>();
		for (MonitoringMachine m : r.findAllInLineOrder()) {
			assertNotNull(m.getId());
			ids.add(m.getId());
		}
		assertEquals(6, ids.size());
	}

	@Test
	void temperatureAndRpmStayInRangeOverManyDraws() {
		var repo = RegistryTestSupport.repository();
		for (long seed = 0; seed < 300; seed++) {
			MachineRegistry r = RegistryTestSupport.registry(FILE, seed, repo);
			for (MonitoringMachine m : r.findAllInLineOrder()) {
				assertTrue(m.getTemperature() >= 43.0 && m.getTemperature() <= 65.0, "temperature " + m.getTemperature());
				assertEquals(m.getTemperature(), Math.round(m.getTemperature() * 100) / 100.0, 1e-9);
				assertTrue(m.getRpm() >= 100 && m.getRpm() <= 140, "rpm " + m.getRpm());
			}
		}
	}

	@Test
	void temperatureAndRpmUseTheWholeRange() {
		int minRpm = 1000, maxRpm = 0;
		double minT = 100, maxT = 0;
		var repo = RegistryTestSupport.repository();
		for (long seed = 0; seed < 400; seed++) {
			for (MonitoringMachine m : RegistryTestSupport.registry(FILE, seed, repo).findAllInLineOrder()) {
				minRpm = Math.min(minRpm, m.getRpm());
				maxRpm = Math.max(maxRpm, m.getRpm());
				minT = Math.min(minT, m.getTemperature());
				maxT = Math.max(maxT, m.getTemperature());
			}
		}
		assertEquals(100, minRpm);
		assertEquals(140, maxRpm);
		assertTrue(minT < 43.5 && maxT > 64.5, minT + " " + maxT);
	}

	@Test
	void valuesAreFixedAfterRegistration() {
		MachineRegistry r = RegistryTestSupport.registry(FILE, 5);
		MonitoringMachine m = r.findAllInLineOrder().get(0);
		double t = m.getTemperature();
		int rpm = m.getRpm();
		assertEquals(t, r.findAllInLineOrder().get(0).getTemperature());
		assertEquals(rpm, r.findAllInLineOrder().get(0).getRpm());
	}

	@Test
	void unsupportedTypeIsRejected() throws Exception {
		java.nio.file.Path p = java.nio.file.Files.createTempFile("m", ".json");
		java.nio.file.Files.writeString(p, "{\"baseTopic\":\"b/\",\"types\":[{\"type\":\"Laser\",\"co2PerEvent\":1,\"electricityKwhPerEvent\":1,\"instances\":[\"L/Laser01\"]}]}");
		var ex = assertThrows(com.SE.Vibe.Coding_Base.config.MachineConfigException.class,
				() -> RegistryTestSupport.registry(p.toString(), 1));
		assertTrue(ex.getMessage().contains("Laser"));
	}

	@Test
	void extraMachinesFollowTheSixInRegistrationOrder() throws Exception {
		java.nio.file.Path p = java.nio.file.Files.createTempFile("m", ".json");
		java.nio.file.Files.writeString(p, "{\"baseTopic\":\"PLC/Island 1/\",\"types\":["
				+ "{\"type\":\"HighBay\",\"co2PerEvent\":1,\"electricityKwhPerEvent\":1,\"instances\":[\"HighBay/HighBay02\",\"HighBay/HighBay01\"]},"
				+ "{\"type\":\"SortingLine\",\"co2PerEvent\":1,\"electricityKwhPerEvent\":1,\"instances\":[\"SortingLine/SortingLine01\"]}]}");
		MachineRegistry r = RegistryTestSupport.registry(p.toString(), 1);
		assertEquals(List.of("SortingLine01", "HighBay01", "HighBay02"),
				r.findAllInLineOrder().stream().map(MonitoringMachine::getMachineId).toList());
		assertEquals(List.of(0, 5, 6), r.findAllInLineOrder().stream().map(MonitoringMachine::getLineIndex).toList());
	}
}
