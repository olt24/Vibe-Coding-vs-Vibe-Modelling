package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertInstanceOf;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.math.BigDecimal;
import java.util.List;
import java.util.Random;
import java.util.Set;
import java.util.stream.Collectors;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:registrytest;DB_CLOSE_DELAY=-1")
class MachineRegistryTest {

	@Autowired
	MachineRegistry registry;

	@Autowired
	MonitoringMachineRepository repository;

	@Test
	void sixMachinesInRegistrationOrder() {
		assertEquals(List.of("ConveyorBelt #1", "HighBay #1", "MultiProcessingwithOven #1", "SortingLine #1",
				"VacuumGripper #1", "VacuumGripper #2"),
				registry.machines().stream().map(MonitoringMachine::getDisplayName).toList());
		assertEquals(List.of(0, 1, 2, 3, 4, 5),
				registry.machines().stream().map(MonitoringMachine::getRegistrationIndex).toList());
	}

	@Test
	void persistedMachinesAreInLineOrder() {
		List<MonitoringMachine> line = repository.findAllInLineOrder();
		assertEquals(List.of("SortingLine01", "VacuumGripper01", "ConveyorBelt01", "VacuumGripper02",
				"MultiProcessing01", "HighBay01"), line.stream().map(MonitoringMachine::getMachineId).toList());
		assertEquals(List.of(0, 1, 2, 3, 4, 5), line.stream().map(MonitoringMachine::getLineIndex).toList());
	}

	@Test
	void subtypesTopicsAndFactors() {
		MonitoringMachine mp = byId("MultiProcessing01");
		assertInstanceOf(MonitoringMultiProcessing.class, mp);
		assertEquals("MultiProcessingwithOven", mp.getName());
		assertEquals("PLC/Island 1/MultiProcessing/MultiProcessing01", mp.getMqttTopic());
		assertEquals(2.2, mp.getCo2PerEvent());
		assertEquals(0.015, mp.getElectricityKwhPerEvent());
		assertInstanceOf(MonitoringSortingLine.class, byId("SortingLine01"));
		assertInstanceOf(MonitoringVacuumGripper.class, byId("VacuumGripper02"));
		assertInstanceOf(MonitoringConveyorBelt.class, byId("ConveyorBelt01"));
		assertInstanceOf(MonitoringHighBay.class, byId("HighBay01"));
	}

	@Test
	void initialValues() {
		for (MonitoringMachine m : repository.findAllInLineOrder()) {
			assertEquals(MachineState.STOPPED, m.getState());
			assertEquals("Never", m.getLastMaintenance());
			assertEquals("Unknown", m.getMaintenanceDue());
		}
		MonitoringVacuumGripper g = (MonitoringVacuumGripper) byId("VacuumGripper01");
		assertEquals(0.0, g.getRotation());
		assertEquals(0, g.getHeight());
		assertEquals(0, g.getForward());
		assertFalse(g.isActVerticalUp() || g.isActVerticalDown() || g.isActRotRight() || g.isActRotLeft()
				|| g.isActArmOut() || g.isActArmIn() || g.isCompressorOn() || g.isValve());
		assertFalse(((MonitoringConveyorBelt) byId("ConveyorBelt01")).isForward());
		MonitoringMultiProcessing p = (MonitoringMultiProcessing) byId("MultiProcessing01");
		assertFalse(p.isConveyorRunning() || p.isActOvenInward() || p.isSensOven() || p.isOvenLight()
				|| p.isActGripperToOven() || p.isSensTurntablePosVacuum() || p.isActRotClockwise()
				|| p.isSensTurntablePosSaw() || p.isActSaw() || p.isConveyorForward() || p.isCompressor());
		MonitoringSortingLine s = (MonitoringSortingLine) byId("SortingLine01");
		assertFalse(s.isConveyorRunning() || s.isCompressorRunning() || s.isActRedEjector());
		MonitoringHighBay h = (MonitoringHighBay) byId("HighBay01");
		assertFalse(h.isActDown() || h.isActUp() || h.isActCantileverForward() || h.isActCantileverBackward());
	}

	@Test
	void temperatureAndRpmAreInRangeAndFixed() {
		for (MonitoringMachine m : repository.findAllInLineOrder()) {
			assertTrue(m.getTemperature() >= 43.0 && m.getTemperature() <= 65.0, "temperature " + m.getTemperature());
			assertTrue(m.getRpm() >= 100 && m.getRpm() <= 140, "rpm " + m.getRpm());
			assertTrue(BigDecimal.valueOf(m.getTemperature()).scale() <= 2);
		}
		MonitoringMachine live = registry.machines().get(0);
		MonitoringMachine stored = repository.findAllInLineOrder().stream()
				.filter(m -> m.getId().equals(live.getId())).findFirst().orElseThrow();
		assertEquals(live.getTemperature(), stored.getTemperature());
		assertEquals(live.getRpm(), stored.getRpm());
	}

	@Test
	void drawsCoverTheWholeRangeWithinBounds() {
		Random random = new Random(7);
		double minT = 100, maxT = 0;
		int minR = 1000, maxR = 0;
		for (int i = 0; i < 20000; i++) {
			double t = MachineRegistry.drawTemperature(random);
			int r = MachineRegistry.drawRpm(random);
			assertTrue(t >= 43.0 && t <= 65.0);
			assertTrue(r >= 100 && r <= 140);
			assertEquals(t, Math.round(t * 100) / 100.0);
			minT = Math.min(minT, t);
			maxT = Math.max(maxT, t);
			minR = Math.min(minR, r);
			maxR = Math.max(maxR, r);
		}
		assertTrue(minT < 43.1 && maxT > 64.9);
		assertEquals(100, minR);
		assertEquals(140, maxR);
	}

	@Test
	void identifiersAreUnique() {
		Set<Long> ids = repository.findAllInLineOrder().stream().map(MonitoringMachine::getId)
				.collect(Collectors.toSet());
		assertEquals(6, ids.size());
		ids.forEach(id -> assertNotNull(id));
	}

	private MonitoringMachine byId(String machineId) {
		return repository.findAllInLineOrder().stream().filter(m -> m.getMachineId().equals(machineId)).findFirst()
				.orElseThrow();
	}
}
