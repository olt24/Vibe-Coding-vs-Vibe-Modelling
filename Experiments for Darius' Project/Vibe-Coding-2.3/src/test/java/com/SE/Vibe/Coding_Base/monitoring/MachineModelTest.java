package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.*;

import java.util.Map;
import org.junit.jupiter.api.Test;

class MachineModelTest {

	@Test
	void everyMachineStartsStoppedWithNeverAndUnknown() {
		for (String type : new String[] { "ConveyorBelt", "HighBay", "MultiProcessingwithOven", "SortingLine", "VacuumGripper" }) {
			MonitoringMachine m = MachineTypes.create(type);
			assertEquals(MachineState.STOPPED, m.getState(), type);
			assertEquals("Never", m.getLastMaintenance());
			assertEquals("Unknown", m.getMaintenanceDue());
			assertEquals(type, m.type());
			// every type attribute starts false or 0
			for (Object v : m.typeColumns().values()) {
				assertTrue(Boolean.FALSE.equals(v) || (v instanceof Number n && n.doubleValue() == 0), type + " " + v);
			}
		}
	}

	@Test
	void sevenStates() {
		assertArrayEquals(new String[] { "STOPPED", "RUNNING", "UNINITIALIZED_IDLE", "INITIALIZED_IDLE",
				"UNINITIALIZED_ACTIVE", "INITIALIZED_ACTIVE", "ERROR" },
				java.util.Arrays.stream(MachineState.values()).map(Enum::name).toArray());
	}

	@Test
	void attributeSetsMatchTable31() {
		assertEquals(java.util.List.of("conveyor_running", "compressor_running", "act_red_ejector"),
				java.util.List.copyOf(new MonitoringSortingLine().typeColumns().keySet()));
		assertEquals(java.util.List.of("forward_flag", "conveyor_running"),
				java.util.List.copyOf(new MonitoringConveyorBelt().typeColumns().keySet()));
		assertEquals(4, new MonitoringHighBay().typeColumns().size());
		assertEquals(11, new MonitoringMultiProcessing().typeColumns().size());
		assertEquals(11, new MonitoringVacuumGripper().typeColumns().size());
	}

	@Test
	void conveyorForwardIsBooleanAndGripperForwardIsNumber() {
		MonitoringConveyorBelt belt = new MonitoringConveyorBelt();
		assertFalse(belt.isForward());
		MonitoringVacuumGripper g = new MonitoringVacuumGripper();
		assertEquals(0, g.getForward());
		assertEquals(0.0, g.getRotation());
		assertEquals(0, g.getHeight());
		assertFalse(g.isActVerticalUp());
		assertFalse(g.isValve());
	}

	@Test
	void typeColumnsRoundTrip() {
		MonitoringVacuumGripper g = new MonitoringVacuumGripper();
		g.setRotation(123.5);
		g.setHeight(7);
		g.setForward(9);
		g.setValve(true);
		Map<String, Object> cols = new java.util.HashMap<>();
		g.typeColumns().forEach((k, v) -> cols.put(k.toUpperCase(), v));
		MonitoringVacuumGripper copy = new MonitoringVacuumGripper();
		copy.restoreTypeColumns(cols);
		assertEquals(123.5, copy.getRotation());
		assertEquals(7, copy.getHeight());
		assertEquals(9, copy.getForward());
		assertTrue(copy.isValve());
	}
}
