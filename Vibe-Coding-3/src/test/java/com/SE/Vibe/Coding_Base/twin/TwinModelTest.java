package com.SE.Vibe.Coding_Base.twin;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

import org.junit.jupiter.api.Test;

class TwinModelTest {

	@Test
	void sixTwinsInProcessOrderAreInitiallyIdleWithoutTimestamp() {
		List<Twin> twins = new TwinRegistry().all();

		assertEquals(List.of("SortingLine01", "VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
				"MultiProcessing01", "HighBay01"), twins.stream().map(t -> t.machine().machineName()).toList());
		for (Twin twin : twins) {
			assertEquals(MachineState.IDLE, twin.state());
			assertNull(twin.timestamp());
		}
	}

	@Test
	void attributesAndInitialValuesFollowTable31() {
		assertAttributes(Machine.SORTING_LINE_01, "conveyorRunning=false", "colorPresent=null",
				"ejectedToBranch=null");
		assertAttributes(Machine.VACUUM_GRIPPER_02, "rotation=0.0", "height=0", "forward=0");
		assertAttributes(Machine.CONVEYOR_BELT_01, "forward=false", "conveyorRunning=false");
		assertAttributes(Machine.VACUUM_GRIPPER_01, "rotation=0.0", "height=0", "forward=0");
		assertAttributes(Machine.MULTI_PROCESSING_01, "gripperPosition=null", "turntablePosVacuum=false",
				"turntablePosBelt=false", "turntablePosSaw=false", "sensOven=false", "ovenLight=false",
				"compressorOn=false");
		assertAttributes(Machine.HIGH_BAY_01, "cantileverForward=false", "cantileverBackward=false",
				"cantileverUp=false", "cantileverDown=false", "conveyorForward=false", "conveyorBackward=false",
				"horizontal=0", "height=0");
	}

	@Test
	void twinCannotBeModifiedAndRejectsUnknownAttributes() {
		Twin twin = Twin.initial(Machine.CONVEYOR_BELT_01);
		Twin changed = twin.withAttribute("forward", true);

		assertEquals(false, twin.attribute("forward"));
		assertEquals(true, changed.attribute("forward"));
		assertThrows(UnsupportedOperationException.class, () -> twin.attributes().put("forward", true));
		assertThrows(IllegalArgumentException.class, () -> twin.withAttribute("rotation", 1.0));
	}

	@Test
	void machinesAreFoundOnlyByTheirExactName() {
		assertEquals(Machine.HIGH_BAY_01, Machine.byName("HighBay01").orElseThrow());
		for (String other : Arrays.asList("highbay01", "Island 1 HighBay01", "PunchingMachine01", "", null)) {
			assertEquals(true, Machine.byName(other).isEmpty(), String.valueOf(other));
		}
	}

	private static void assertAttributes(Machine machine, String... expected) {
		List<String> actual = new ArrayList<>();
		Twin.initial(machine).attributes().forEach((name, value) -> actual.add(name + "=" + value));
		assertEquals(List.of(expected), actual, machine.machineName());
	}
}
