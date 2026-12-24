package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Map;
import java.util.Random;
import java.util.stream.IntStream;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.EnumSource;

import com.fasterxml.jackson.databind.ObjectMapper;

class MachineModelTests {

	@ParameterizedTest
	@EnumSource(MachineType.class)
	void startsWithTheInitialValues(MachineType type) {
		MonitoringMachine machine = type.newMachine();

		assertEquals(type.typeName(), machine.getName());
		assertEquals(MachineState.STOPPED, machine.getState());
		assertEquals("Never", machine.getLastMaintenance());
		assertEquals("Unknown", machine.getMaintenanceDue());
		Map<?, ?> attributes = new ObjectMapper().convertValue(machine, Map.class);
		attributes.values().stream().filter(Boolean.class::isInstance)
				.forEach(value -> assertEquals(false, value));
	}

	@Test
	void startsAGripperAtItsZeroPosition() {
		MonitoringVacuumGripper gripper = (MonitoringVacuumGripper) MachineType.VACUUM_GRIPPER.newMachine();

		assertEquals(0.0, gripper.getRotation());
		assertEquals(0, gripper.getHeight());
		assertEquals(0, gripper.getForward());
	}

	@Test
	void inventsTemperaturesFrom43To65WithTwoDecimals() {
		Random random = new Random(1);

		double[] temperatures = IntStream.range(0, 20_000)
				.mapToDouble(i -> InventedValues.temperature(random)).toArray();

		for (double temperature : temperatures) {
			assertTrue(temperature >= 43 && temperature <= 65, () -> "out of range: " + temperature);
			assertEquals(Math.round(temperature * 100), temperature * 100, 1e-6);
		}
	}

	@Test
	void inventsAllRpmValuesFrom100To140() {
		Random random = new Random(1);

		int[] values = IntStream.range(0, 20_000).map(i -> InventedValues.rpm(random)).distinct().sorted().toArray();

		assertEquals(41, values.length);
		assertEquals(100, values[0]);
		assertEquals(140, values[40]);
	}
}
