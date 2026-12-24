package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.*;

import java.util.List;
import org.junit.jupiter.api.Test;

class ProcessesTest {

	private static List<String> states(SlotKey k) {
		return Processes.of(k).stream().map(Transition::state).toList();
	}

	private static List<Integer> durations(SlotKey k) {
		return Processes.of(k).stream().map(Transition::durationMs).toList();
	}

	@Test
	void sixCycleTimes() {
		assertEquals(4000, Processes.cycleMs(SlotKey.SORTING_LINE));
		assertEquals(7000, Processes.cycleMs(SlotKey.VACUUM_GRIPPER_1));
		assertEquals(4000, Processes.cycleMs(SlotKey.CONVEYOR_BELT));
		assertEquals(7000, Processes.cycleMs(SlotKey.VACUUM_GRIPPER_2));
		assertEquals(12000, Processes.cycleMs(SlotKey.MULTI_PROCESSING));
		assertEquals(10000, Processes.cycleMs(SlotKey.HIGH_BAY));
		int sum = 0;
		for (SlotKey k : SlotKey.values()) {
			sum += Processes.cycleMs(k);
		}
		assertEquals(44000, sum);
	}

	@Test
	void transitionCounts() {
		assertEquals(List.of(4, 6, 3, 6, 9, 8), List.of(SlotKey.values()).stream().map(k -> Processes.of(k).size()).toList());
		assertEquals(36, List.of(SlotKey.values()).stream().mapToInt(k -> Processes.of(k).size()).sum());
	}

	@Test
	void slotKeysMachineNamesAndProcessNamesInLineOrder() {
		assertEquals(List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing", "highBay"),
				List.of(SlotKey.values()).stream().map(SlotKey::key).toList());
		assertEquals(List.of("sortingLine", "vacuumGripper", "conveyorBelt", "vacuumGripper", "multiProcessing", "highBay"),
				List.of(SlotKey.values()).stream().map(SlotKey::machineName).toList());
		assertEquals(List.of("sortItem", "takeItemOffSortingLine", "transportItem", "takeItemOffConveyorBelt", "handleItem", "insertItem"),
				List.of(SlotKey.values()).stream().map(SlotKey::processName).toList());
		assertEquals(List.of(0, 1, 2, 3, 4, 5), List.of(SlotKey.values()).stream().map(SlotKey::lineIndex).toList());
		assertEquals(SlotKey.VACUUM_GRIPPER_2, SlotKey.fromKey("vacuumGripper-2"));
		assertThrows(IllegalArgumentException.class, () -> SlotKey.fromKey("nope"));
	}

	@Test
	void statesAndDurationsOfTable41() {
		assertEquals(List.of("INIT", "DETECT_COLOR", "SORT_ITEM", "FINALIZING"), states(SlotKey.SORTING_LINE));
		assertEquals(List.of(500, 1000, 2000, 500), durations(SlotKey.SORTING_LINE));
		assertEquals(List.of("INIT", "ROTATE_ARM_LEFT", "GRAB_ITEM", "ROTATE_ARM_RIGHT", "RELEASE_ITEM", "FINALIZING"),
				states(SlotKey.VACUUM_GRIPPER_1));
		assertEquals(List.of(500, 2000, 1000, 2000, 1000, 500), durations(SlotKey.VACUUM_GRIPPER_2));
		assertEquals(states(SlotKey.VACUUM_GRIPPER_1), states(SlotKey.VACUUM_GRIPPER_2));
		assertEquals(List.of("INIT", "TRANSPORT_ITEM", "FINALIZING"), states(SlotKey.CONVEYOR_BELT));
		assertEquals(List.of(500, 3000, 500), durations(SlotKey.CONVEYOR_BELT));
		assertEquals(List.of("INIT", "LOAD_OVEN", "BAKE", "UNLOAD_OVEN", "TRANSFER_TO_TURNTABLE", "SAW", "TRANSFER_TO_CONVEYOR",
				"TRANSPORT_OUT", "FINALIZING"), states(SlotKey.MULTI_PROCESSING));
		assertEquals(List.of(500, 1000, 3000, 1000, 1500, 2000, 1000, 1500, 500), durations(SlotKey.MULTI_PROCESSING));
		assertEquals(List.of("INIT", "RECEIVE_ITEM", "MOVE_TO_CONVEYOR", "PICK_ITEM", "MOVE_TO_SLOT", "STORE_ITEM", "RETURN_HOME",
				"FINALIZING"), states(SlotKey.HIGH_BAY));
		assertEquals(List.of(500, 1500, 1500, 1000, 2500, 1000, 1500, 500), durations(SlotKey.HIGH_BAY));
	}

	@Test
	void effectsOfTable41() {
		InternalState s = new InternalState();
		List<Transition> grip = Processes.of(SlotKey.VACUUM_GRIPPER_1);
		grip.get(2).applyEffect(s);
		assertTrue(s.itemGrabbed);
		grip.get(4).applyEffect(s);
		assertFalse(s.itemGrabbed);

		List<Transition> mp = Processes.of(SlotKey.MULTI_PROCESSING);
		mp.get(1).applyEffect(s);
		assertTrue(s.itemInOven);
		mp.get(2).applyEffect(s);
		assertTrue(s.ovenLight);
		mp.get(3).applyEffect(s);
		assertFalse(s.ovenLight || s.itemInOven);
		mp.get(5).applyEffect(s);
		assertEquals(InternalState.TurntablePosition.SAW, s.turntablePosition);
		assertTrue(s.sawRunning);
		mp.get(6).applyEffect(s);
		assertFalse(s.sawRunning);
		assertEquals(InternalState.TurntablePosition.BELT, s.turntablePosition);
		mp.get(8).applyEffect(s); // FINALIZING resets
		assertEquals(InternalState.TurntablePosition.VACUUM, s.turntablePosition);

		List<Transition> hb = Processes.of(SlotKey.HIGH_BAY);
		hb.get(2).applyEffect(s);
		assertEquals(InternalState.CranePosition.CONVEYOR, s.cranePosition);
		hb.get(3).applyEffect(s);
		assertTrue(s.itemOnCantilever);
		hb.get(4).applyEffect(s);
		assertEquals(InternalState.CranePosition.RACK, s.cranePosition);
		hb.get(5).applyEffect(s);
		assertFalse(s.itemOnCantilever);
		assertEquals(1, s.storedItems);
		hb.get(6).applyEffect(s);
		assertEquals(InternalState.CranePosition.HOME, s.cranePosition);
		hb.get(7).applyEffect(s);
		assertEquals(1, s.storedItems, "reset does not touch storedItems");
	}
}
