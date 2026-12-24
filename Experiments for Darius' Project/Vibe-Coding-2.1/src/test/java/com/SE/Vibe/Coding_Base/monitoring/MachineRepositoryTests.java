package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;

import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.stream.Collectors;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import com.fasterxml.jackson.databind.ObjectMapper;

/** Uses its own database because it changes the stored machines. */
@SpringBootTest(properties = "spring.datasource.url=jdbc:h2:mem:repository;DB_CLOSE_DELAY=-1")
class MachineRepositoryTests {

	/** Identify a machine and so are not changed by the test. */
	private static final Set<String> IDENTITY = Set.of("id", "name", "machineId");

	@Autowired
	private MachineRepository repository;

	@Autowired
	private ObjectMapper mapper;

	@Test
	void storesEveryAttributeOfEveryType() {
		for (MonitoringMachine machine : repository.findAllInLineOrder()) {
			Map<?, ?> before = attributes(machine);
			change(machine);
			Map<?, ?> changed = attributes(machine);
			// Guards the test itself: no attribute may be forgotten by change().
			changed.forEach((name, value) -> {
				if (!IDENTITY.contains(name)) {
					assertNotEquals(before.get(name), value, machine.getName() + "." + name);
				}
			});

			repository.update(machine);

			assertEquals(changed, attributes(stored(machine.getId())));
		}
	}

	private MonitoringMachine stored(Long id) {
		List<MonitoringMachine> found = repository.findAllInLineOrder().stream()
				.filter(machine -> machine.getId().equals(id)).collect(Collectors.toList());
		assertEquals(1, found.size());
		return found.get(0);
	}

	private Map<?, ?> attributes(MonitoringMachine machine) {
		return mapper.convertValue(machine, Map.class);
	}

	private static void change(MonitoringMachine machine) {
		machine.setLineIndex(machine.getLineIndex() + 100);
		machine.setRegistrationIndex(machine.getRegistrationIndex() + 100);
		machine.setDisplayName("changed " + machine.getDisplayName());
		machine.setMqttTopic("changed/" + machine.getMqttTopic());
		machine.setState(MachineState.ERROR);
		machine.setTemperature(machine.getTemperature() + 1);
		machine.setRpm(machine.getRpm() + 1);
		machine.setCo2PerEvent(machine.getCo2PerEvent() + 1);
		machine.setElectricityKwhPerEvent(machine.getElectricityKwhPerEvent() + 1);
		machine.setLastMaintenance("2026-01-02");
		machine.setMaintenanceDue("2026-03-04");
		if (machine instanceof MonitoringSortingLine line) {
			line.setConveyorRunning(true);
			line.setCompressorRunning(true);
			line.setActRedEjector(true);
		} else if (machine instanceof MonitoringVacuumGripper gripper) {
			gripper.setActVerticalUp(true);
			gripper.setActVerticalDown(true);
			gripper.setActRotRight(true);
			gripper.setActRotLeft(true);
			gripper.setActArmOut(true);
			gripper.setActArmIn(true);
			gripper.setCompressorOn(true);
			gripper.setValve(true);
			gripper.setRotation(296.47);
			gripper.setHeight(118);
			gripper.setForward(61);
		} else if (machine instanceof MonitoringConveyorBelt belt) {
			belt.setForward(true);
			belt.setConveyorRunning(true);
		} else if (machine instanceof MonitoringMultiProcessing station) {
			station.setConveyorRunning(true);
			station.setActOvenInward(true);
			station.setSensOven(true);
			station.setOvenLight(true);
			station.setActGripperToOven(true);
			station.setSensTurntablePosVacuum(true);
			station.setActRotClockwise(true);
			station.setSensTurntablePosSaw(true);
			station.setActSaw(true);
			station.setConveyorForward(true);
			station.setCompressor(true);
		} else if (machine instanceof MonitoringHighBay highBay) {
			highBay.setActDown(true);
			highBay.setActUp(true);
			highBay.setActCantileverForward(true);
			highBay.setActCantileverBackward(true);
		}
	}
}
