package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.util.List;
import org.junit.jupiter.api.Test;

class SlotCatalogTest {

	private static List<String> states(SlotDefinition d) {
		return d.transitions().stream().map(Transition::state).toList();
	}

	private static List<Long> durations(SlotDefinition d) {
		return d.transitions().stream().map(Transition::durationMs).toList();
	}

	@Test
	void sixSlotsInLineOrderWithTheirKeysProcessesAndMachineNames() {
		assertEquals(List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing", "highBay"),
				Slots.ALL.stream().map(SlotDefinition::key).toList());
		assertEquals(List.of("sortItem", "takeItemOffSortingLine", "transportItem", "takeItemOffConveyorBelt", "handleItem", "insertItem"),
				Slots.ALL.stream().map(SlotDefinition::processName).toList());
		assertEquals(List.of("sortingLine", "vacuumGripper", "conveyorBelt", "vacuumGripper", "multiProcessing", "highBay"),
				Slots.ALL.stream().map(SlotDefinition::machineName).toList());
		assertEquals(List.of(0, 1, 2, 3, 4, 5), Slots.ALL.stream().map(SlotDefinition::lineIndex).toList());
	}

	@Test
	void theSixCycleTimesAreAsInTable41AndSumTo44000() {
		assertEquals(List.of(4000L, 7000L, 4000L, 7000L, 12000L, 10000L), Slots.ALL.stream().map(SlotDefinition::cycleMs).toList());
		assertEquals(44_000L, Slots.ALL.stream().mapToLong(SlotDefinition::cycleMs).sum());
	}

	@Test
	void theTransitionCountsAre4_6_3_6_9_8() {
		assertEquals(List.of(4, 6, 3, 6, 9, 8), Slots.ALL.stream().map(SlotDefinition::transitionCount).toList());
		assertEquals(36, Slots.ALL.stream().mapToInt(SlotDefinition::transitionCount).sum());
	}

	@Test
	void everyProcessHasTheStatesAndDurationsOfTable41() {
		assertEquals(List.of("INIT", "DETECT_COLOR", "SORT_ITEM", "FINALIZING"), states(Slots.byKey("sortingLine")));
		assertEquals(List.of(500L, 1000L, 2000L, 500L), durations(Slots.byKey("sortingLine")));
		for (String gripper : List.of("vacuumGripper-1", "vacuumGripper-2")) {
			assertEquals(List.of("INIT", "ROTATE_ARM_LEFT", "GRAB_ITEM", "ROTATE_ARM_RIGHT", "RELEASE_ITEM", "FINALIZING"), states(Slots.byKey(gripper)));
			assertEquals(List.of(500L, 2000L, 1000L, 2000L, 1000L, 500L), durations(Slots.byKey(gripper)));
		}
		assertEquals(List.of("INIT", "TRANSPORT_ITEM", "FINALIZING"), states(Slots.byKey("conveyorBelt")));
		assertEquals(List.of(500L, 3000L, 500L), durations(Slots.byKey("conveyorBelt")));
		assertEquals(List.of("INIT", "LOAD_OVEN", "BAKE", "UNLOAD_OVEN", "TRANSFER_TO_TURNTABLE", "SAW", "TRANSFER_TO_CONVEYOR", "TRANSPORT_OUT", "FINALIZING"),
				states(Slots.byKey("multiProcessing")));
		assertEquals(List.of(500L, 1000L, 3000L, 1000L, 1500L, 2000L, 1000L, 1500L, 500L), durations(Slots.byKey("multiProcessing")));
		assertEquals(List.of("INIT", "RECEIVE_ITEM", "MOVE_TO_CONVEYOR", "PICK_ITEM", "MOVE_TO_SLOT", "STORE_ITEM", "RETURN_HOME", "FINALIZING"),
				states(Slots.byKey("highBay")));
		assertEquals(List.of(500L, 1500L, 1500L, 1000L, 2500L, 1000L, 1500L, 500L), durations(Slots.byKey("highBay")));
	}

	@Test
	void anUnknownSlotKeyIsRejected() {
		assertThrows(IllegalArgumentException.class, () -> Slots.byKey("vacuumGripper"));
		assertThrows(IllegalArgumentException.class, () -> Slots.byKey("punching"));
	}
}
