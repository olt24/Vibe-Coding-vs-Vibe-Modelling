package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.Test;

/**
 * MAI-2, cycle times: each of the six processes handles one workpiece through the slot processor, and its plant
 * duration is its cycle time (Table 4.1) plus only its documented extra time: a tool swap of 500 ms at the sorting
 * line, 500 ms per transition of a red workpiece at multiProcessing, 400 ms per transition of a blue one at highBay.
 */
class CycleTimesThroughTheProcessorTest {

	private static SimConfig config(int red, int blue) {
		return new SimConfig(1, 0, 0, 2, 0, red, blue, PackageOrder.COLOR_SORTED, 1, false);
	}

	private static long plantMs(String key, int red, int blue) {
		RunResult result = ModelRunner.runPartial(config(red, blue), List.of(key));
		SlotResult slot = result.results().get(0);
		assertEquals(SlotOutcome.COMPLETED, slot.outcome(), key);
		assertEquals(1, slot.processed(), key);
		return slot.plantDurationMs();
	}

	@Test
	void theSixProcessesTakeTheirCycleTimesForOneWorkpiece() {
		// the cycles of Table 4.1: 4,000, 7,000, 4,000, 7,000, 12,000 and 10,000 ms, 44,000 ms together
		assertEquals(List.of(4000L, 7000L, 4000L, 7000L, 12000L, 10000L), Slots.ALL.stream().map(SlotDefinition::cycleMs).toList());
		assertEquals(4_000 + 500, plantMs("sortingLine", 1, 0), "sortingLine: cycle + the first tool swap");
		assertEquals(7_000, plantMs("vacuumGripper-1", 1, 0));
		assertEquals(4_000, plantMs("conveyorBelt", 1, 0));
		assertEquals(7_000, plantMs("vacuumGripper-2", 0, 1));
		assertEquals(12_000, plantMs("multiProcessing", 0, 1), "multiProcessing with a blue workpiece: no surcharge");
		assertEquals(10_000, plantMs("highBay", 1, 0), "highBay with a red workpiece: no surcharge");
	}

	@Test
	void theColourSurchargesComeOnTopOfTheCycleTimes() {
		assertEquals(12_000 + 9 * 500, plantMs("multiProcessing", 1, 0));
		assertEquals(10_000 + 8 * 400, plantMs("highBay", 0, 1));
	}

	@Test
	void aWholeLineTakes44000MillisecondsOfCyclesPlusTheExtras() {
		// the AC-5 run: one red and one blue workpiece through all six slots
		long cycles = 2 * 44_000;
		long extras = 2 * 500 /* swaps */ + 9 * 500 /* red at multiProcessing */ + 8 * 400 /* blue at highBay */;
		RunResult run = ModelRunner.runFull(config(1, 1));
		assertEquals(cycles + extras, run.results().stream().mapToLong(SlotResult::plantDurationMs).sum());
	}
}
