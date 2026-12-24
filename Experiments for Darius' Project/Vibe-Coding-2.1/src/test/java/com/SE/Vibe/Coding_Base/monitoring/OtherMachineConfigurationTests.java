package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import java.util.stream.Collectors;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

/** Another file changes factors and instances without any code change. Uses its own database. */
@SpringBootTest(properties = {
		"dtps.machines-file=src/test/resources/other-machines.json",
		"spring.datasource.url=jdbc:h2:mem:other;DB_CLOSE_DELAY=-1" })
class OtherMachineConfigurationTests {

	@Autowired
	private MachineController controller;

	@Test
	void servesTheConfiguredFactorsAndPutsAdditionalMachinesLast() {
		List<MonitoringMachine> machines = controller.machines();

		assertEquals(List.of("ConveyorBelt01", "HighBay01", "ConveyorBelt02"),
				machines.stream().map(MonitoringMachine::getMachineId).collect(Collectors.toList()));
		assertEquals(List.of(2, 5, 6),
				machines.stream().map(MonitoringMachine::getLineIndex).collect(Collectors.toList()));
		assertEquals(List.of(1, 2, 0),
				machines.stream().map(MonitoringMachine::getRegistrationIndex).collect(Collectors.toList()));
		assertEquals(9.5, machines.get(0).getCo2PerEvent());
		assertEquals("ConveyorBelt #2", machines.get(2).getDisplayName());
	}
}
