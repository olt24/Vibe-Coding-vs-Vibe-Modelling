package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class ProcessTests {

	/** Every row of SRS Table 4.1. */
	@ParameterizedTest
	@CsvSource(delimiter = '|', value = {
			"sortingLine | sortItem | sortingLine | 4000 | INIT:500 DETECT_COLOR:1000 SORT_ITEM:2000 FINALIZING:500",
			"vacuumGripper-1 | takeItemOffSortingLine | vacuumGripper | 7000 | INIT:500 ROTATE_ARM_LEFT:2000 "
					+ "GRAB_ITEM:1000 ROTATE_ARM_RIGHT:2000 RELEASE_ITEM:1000 FINALIZING:500",
			"conveyorBelt | transportItem | conveyorBelt | 4000 | INIT:500 TRANSPORT_ITEM:3000 FINALIZING:500",
			"vacuumGripper-2 | takeItemOffConveyorBelt | vacuumGripper | 7000 | INIT:500 ROTATE_ARM_LEFT:2000 "
					+ "GRAB_ITEM:1000 ROTATE_ARM_RIGHT:2000 RELEASE_ITEM:1000 FINALIZING:500",
			"multiProcessing | handleItem | multiProcessing | 12000 | INIT:500 LOAD_OVEN:1000 BAKE:3000 "
					+ "UNLOAD_OVEN:1000 TRANSFER_TO_TURNTABLE:1500 SAW:2000 TRANSFER_TO_CONVEYOR:1000 "
					+ "TRANSPORT_OUT:1500 FINALIZING:500",
			"highBay | insertItem | highBay | 10000 | INIT:500 RECEIVE_ITEM:1500 MOVE_TO_CONVEYOR:1500 "
					+ "PICK_ITEM:1000 MOVE_TO_SLOT:2500 STORE_ITEM:1000 RETURN_HOME:1500 FINALIZING:500"
	})
	void runsTheProcessOfTheTable(String key, String processName, String machineName, int cycle, String steps) {
		SlotType slot = SlotType.byKey(key).orElseThrow();
		SimMachine machine = slot.newMachine();

		assertEquals(slot, machine.type());
		assertEquals(processName, slot.processName());
		assertEquals(machineName, slot.machineName());
		assertEquals(steps, machine.process().stream().map(t -> t.state() + ":" + t.durationMs())
				.collect(Collectors.joining(" ")));
		assertEquals(cycle, machine.process().stream().mapToInt(Transition::durationMs).sum());
		assertEquals(SlotState.INIT, machine.currentState());
		assertFalse(machine.running());
	}

	/** SRS MAI-2: the cycle time of each of the six processes. */
	@Test
	void hasTheCycleTimesOfAllSixProcesses() {
		assertEquals(List.of(4_000, 7_000, 4_000, 7_000, 12_000, 10_000), Arrays.stream(SlotType.values())
				.map(slot -> slot.newMachine().process().stream().mapToInt(Transition::durationMs).sum())
				.collect(Collectors.toList()));
	}

	@Test
	void hasSixSlotsInLineOrderWithACombinedCycleOf44Seconds() {
		assertEquals(List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing",
				"highBay"), Arrays.stream(SlotType.values()).map(SlotType::key).collect(Collectors.toList()));
		assertEquals(44_000, Arrays.stream(SlotType.values()).flatMap(s -> s.newMachine().process().stream())
				.mapToInt(Transition::durationMs).sum());
		assertEquals(List.of(4, 6, 3, 6, 9, 8), Arrays.stream(SlotType.values())
				.map(s -> s.newMachine().process().size()).collect(Collectors.toList()));
		assertTrue(SlotType.byKey("vacuumGripper").isEmpty());
	}

	/** Applies the effects in order and notes the attributes after each. */
	private static <M extends SimMachine> List<String> effects(M machine, java.util.function.Function<M, String> read) {
		List<String> seen = new ArrayList<>();
		for (Transition transition : machine.process()) {
			transition.effect().run();
			seen.add(read.apply(machine));
		}
		return seen;
	}

	@Test
	void grabsAndReleasesWithAGripper() {
		assertEquals(List.of("false", "false", "true", "true", "false", "false"),
				effects(SimVacuumGripper.first(), gripper -> String.valueOf(gripper.itemGrabbed())));
	}

	@Test
	void changesTheMultiProcessingStationAsTheTableSays() {
		// ovenLight, itemInOven, sawRunning, turntablePosition
		assertEquals(List.of("false false false VACUUM", "false true false VACUUM", "true true false VACUUM",
				"false false false VACUUM", "false false false VACUUM", "false false true SAW",
				"false false false BELT", "false false false BELT", "false false false VACUUM"),
				effects(new SimMultiProcessing(), m -> m.ovenLight() + " " + m.itemInOven() + " " + m.sawRunning()
						+ " " + m.turntablePosition()));
	}

	@Test
	void changesTheHighBayAsTheTableSaysAndKeepsWhatItStored() {
		SimHighBay highBay = new SimHighBay();
		// itemOnCantilever, cranePosition, storedItems
		java.util.function.Function<SimHighBay, String> read = h -> h.itemOnCantilever() + " " + h.cranePosition()
				+ " " + h.storedItems();

		assertEquals(List.of("false HOME 0", "false HOME 0", "false CONVEYOR 0", "true CONVEYOR 0", "true RACK 0",
				"false RACK 1", "false HOME 1", "false HOME 1"), effects(highBay, read));
		assertEquals("false HOME 2", effects(highBay, read).get(7));
		assertEquals(0, ((SimHighBay) SlotType.HIGH_BAY.newMachine()).storedItems(), "0 at the start of each run");
	}
}
