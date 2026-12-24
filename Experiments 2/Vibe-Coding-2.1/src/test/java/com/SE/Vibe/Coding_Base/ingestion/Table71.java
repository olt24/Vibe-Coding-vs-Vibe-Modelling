package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.ArrayList;
import java.util.List;

import com.SE.Vibe.Coding_Base.monitoring.MachineState;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringConveyorBelt;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringHighBay;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMachine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringMultiProcessing;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringSortingLine;
import com.SE.Vibe.Coding_Base.monitoring.MonitoringVacuumGripper;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

/** The machines expected after one pass of M-1 (SRS Table 7.1), for the tests that replay it. */
final class Table71 {

	private Table71() {
	}

	/** Asserts Table 7.1 for the machines in line order. */
	static void assertMachines(List<MonitoringMachine> machines, ObjectMapper mapper) {
		for (MonitoringMachine machine : machines) {
			assertEquals(MachineState.INITIALIZED_IDLE, machine.getState(), machine.getDisplayName());
			assertEquals("Never", machine.getLastMaintenance());
			assertEquals("Unknown", machine.getMaintenanceDue());
		}
		MonitoringSortingLine line = (MonitoringSortingLine) machines.get(0);
		assertEquals(List.of(), trueAttributes(line, mapper));
		assertGripper((MonitoringVacuumGripper) machines.get(1), 296.47, 0, 0, mapper);
		MonitoringConveyorBelt belt = (MonitoringConveyorBelt) machines.get(2);
		assertEquals(List.of(), trueAttributes(belt, mapper));
		assertGripper((MonitoringVacuumGripper) machines.get(3), 124.71, 54, 124, mapper);
		MonitoringMultiProcessing station = (MonitoringMultiProcessing) machines.get(4);
		assertEquals(List.of("sensOven"), trueAttributes(station, mapper));
		MonitoringHighBay highBay = (MonitoringHighBay) machines.get(5);
		assertEquals(List.of(), trueAttributes(highBay, mapper));
	}

	private static void assertGripper(MonitoringVacuumGripper gripper, double rotation, int height, int forward,
			ObjectMapper mapper) {
		assertEquals(rotation, gripper.getRotation(), 0.005);
		assertEquals(height, gripper.getHeight());
		assertEquals(forward, gripper.getForward());
		assertEquals(List.of(), trueAttributes(gripper, mapper));
	}

	private static List<String> trueAttributes(MonitoringMachine machine, ObjectMapper mapper) {
		List<String> names = new ArrayList<>();
		((JsonNode) mapper.valueToTree(machine)).fields().forEachRemaining(field -> {
			if (field.getValue().isBoolean() && field.getValue().booleanValue()) {
				names.add(field.getKey());
			}
		});
		return names;
	}
}
