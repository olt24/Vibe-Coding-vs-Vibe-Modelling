package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.*;

import java.util.List;
import org.junit.jupiter.api.Test;

class MonitoringMachineRepositoryTest {

	@Test
	void everySubtypeRoundTripsThroughTheDatabase() {
		MonitoringMachineRepository repo = RegistryTestSupport.repository();
		new com.SE.Vibe.Coding_Base.monitoring.MachineRegistry("config/machines.json", repo, new java.util.Random(3)).register();
		List<MonitoringMachine> loaded = repo.findAll();
		assertEquals(6, loaded.size());
		assertEquals(List.of("ConveyorBelt", "HighBay", "MultiProcessingwithOven", "SortingLine", "VacuumGripper", "VacuumGripper"),
				loaded.stream().map(MonitoringMachine::type).toList());
		for (MonitoringMachine m : loaded) {
			assertNotNull(m.getId());
			assertEquals(MachineState.STOPPED, m.getState());
		}
	}

	@Test
	void updatePersistsChangedAttributes() {
		MonitoringMachineRepository repo = RegistryTestSupport.repository();
		new MachineRegistry("config/machines.json", repo, new java.util.Random(3)).register();
		MonitoringVacuumGripper g = (MonitoringVacuumGripper) repo.findAll().stream()
				.filter(m -> m.getMachineId().equals("VacuumGripper01")).findFirst().orElseThrow();
		g.setState(MachineState.RUNNING);
		g.setRotation(90.0);
		g.setForward(12);
		g.setValve(true);
		repo.update(g);
		MonitoringVacuumGripper back = (MonitoringVacuumGripper) repo.findAll().stream()
				.filter(m -> m.getId().equals(g.getId())).findFirst().orElseThrow();
		assertEquals(MachineState.RUNNING, back.getState());
		assertEquals(90.0, back.getRotation());
		assertEquals(12, back.getForward());
		assertTrue(back.isValve());
	}

	@Test
	void conveyorForwardFlagIsStoredSeparatelyFromGripperForward() {
		MonitoringMachineRepository repo = RegistryTestSupport.repository();
		new MachineRegistry("config/machines.json", repo, new java.util.Random(3)).register();
		MonitoringConveyorBelt belt = (MonitoringConveyorBelt) repo.findAll().get(0);
		belt.setForward(true);
		repo.update(belt);
		assertTrue(((MonitoringConveyorBelt) repo.findAll().get(0)).isForward());
	}
}
