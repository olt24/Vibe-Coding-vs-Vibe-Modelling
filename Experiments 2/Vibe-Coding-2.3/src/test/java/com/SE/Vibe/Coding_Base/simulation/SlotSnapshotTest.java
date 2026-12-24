package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.*;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicBoolean;
import org.junit.jupiter.api.Test;

class SlotSnapshotTest {

	@Test
	void snapshotFromAnotherThreadShowsGrowingProgressAndTheFinalValuesAfterTheEnd() throws Exception {
		RunParameters p = RunParameters.defaults(2000, 2000).withErrors(5, 0, 3, 100);
		SlotProcessor processor = new SlotProcessor(SlotKey.VACUUM_GRIPPER_1, p, Batch.create(p), InstantPacer.INSTANCE, SlotListener.NONE);
		List<Integer> seen = new ArrayList<>();
		AtomicBoolean done = new AtomicBoolean();
		Thread observer = new Thread(() -> {
			while (!done.get()) {
				SlotResult s = processor.snapshot();
				assertEquals(SlotOutcome.RUNNING, s.outcome());
				seen.add(s.processed());
			}
		});
		observer.start();
		SlotResult last = processor.run();
		done.set(true);
		observer.join();
		for (int i = 1; i < seen.size(); i++) {
			assertTrue(seen.get(i) >= seen.get(i - 1), "progress never goes back");
		}
		SlotResult after = processor.snapshot();
		assertEquals(SlotOutcome.RUNNING, after.outcome());
		assertEquals(last.processed(), after.processed());
		assertEquals(last.errorCount(), after.errorCount());
		assertEquals(last.downtimeMs(), after.downtimeMs());
		assertEquals(last.simulatedDurationMs(), after.simulatedDurationMs());
		assertEquals(last.consumptionWh(), after.consumptionWh());
		assertEquals(last.currentState(), after.currentState());
		assertEquals(last.internalState(), after.internalState());
	}

	@Test
	void snapshotBeforeTheStartIsEmpty() {
		RunParameters p = RunParameters.defaults(1, 1);
		SlotResult s = new SlotProcessor(SlotKey.HIGH_BAY, p, Batch.create(p), InstantPacer.INSTANCE, SlotListener.NONE).snapshot();
		assertEquals(0, s.processed());
		assertEquals(2, s.total());
		assertEquals("INIT", s.currentState());
		assertEquals(0, s.consumptionWh());
		assertEquals(0.0, s.throughput());
	}
}
