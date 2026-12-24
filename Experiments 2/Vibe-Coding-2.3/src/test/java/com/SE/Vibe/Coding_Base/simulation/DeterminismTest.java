package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.*;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import org.junit.jupiter.api.Test;

/** SIM-11: equal parameters with equal seeds give equal results. */
class DeterminismTest {

	/** AC-9 style parameters: errors, non-recoverable errors, RANDOM order. */
	private static RunParameters ac9(long seed) {
		return new RunParameters(1000, 30, 10, 2, 1_000, seed, 5, 5, PackageOrder.RANDOM, false);
	}

	private static List<SlotResult> runAll(RunParameters p) {
		List<Workpiece> batch = Batch.create(p);
		List<SlotResult> results = new ArrayList<>();
		for (SlotKey k : SlotKey.values()) {
			results.add(new SlotProcessor(k, p, batch, InstantPacer.INSTANCE, SlotListener.NONE).run());
		}
		return results;
	}

	@Test
	void equalSeedsGiveEqualResultsForEverySlot() {
		assertEquals(runAll(ac9(42)), runAll(ac9(42)));
	}

	@Test
	void equalSeedsGiveEqualStateReasonAndFigures() {
		List<SlotResult> a = runAll(ac9(42));
		List<SlotResult> b = runAll(ac9(42));
		for (int i = 0; i < a.size(); i++) {
			assertEquals(a.get(i).outcome(), b.get(i).outcome());
			assertEquals(a.get(i).failureReason(), b.get(i).failureReason());
			assertEquals(a.get(i).currentState(), b.get(i).currentState());
			assertEquals(a.get(i).processed(), b.get(i).processed());
			assertEquals(a.get(i).errorCount(), b.get(i).errorCount());
			assertEquals(a.get(i).downtimeMs(), b.get(i).downtimeMs());
			assertEquals(a.get(i).simulatedDurationMs(), b.get(i).simulatedDurationMs());
			assertEquals(a.get(i).consumptionWh(), b.get(i).consumptionWh());
		}
	}

	@Test
	void aSlotGivesTheSameResultAloneOrAfterTheOthers() {
		RunParameters p = ac9(7);
		List<SlotResult> all = runAll(p);
		for (SlotKey k : SlotKey.values()) {
			SlotResult alone = new SlotProcessor(k, p, Batch.create(p), InstantPacer.INSTANCE, SlotListener.NONE).run();
			assertEquals(all.get(k.lineIndex()), alone, k.key());
		}
	}

	@Test
	void differentSeedsGiveDifferentResultsSomewhere() {
		Set<List<SlotResult>> distinct = new HashSet<>();
		for (long seed = 1; seed <= 12; seed++) {
			distinct.add(runAll(ac9(seed)));
		}
		assertTrue(distinct.size() > 6, "only " + distinct.size() + " distinct outcomes for 12 seeds");
	}

	@Test
	void theTwoGripperSlotsDrawIndependently() {
		boolean different = false;
		for (long seed = 0; seed < 40 && !different; seed++) {
			List<SlotResult> r = runAll(ac9(seed));
			SlotResult g1 = r.get(SlotKey.VACUUM_GRIPPER_1.lineIndex());
			SlotResult g2 = r.get(SlotKey.VACUUM_GRIPPER_2.lineIndex());
			different = g1.errorCount() != g2.errorCount() || g1.simulatedDurationMs() != g2.simulatedDurationMs()
					|| g1.outcome() != g2.outcome();
		}
		assertTrue(different, "both grippers share the same process but must not share their random draws");
	}

	@Test
	void resultsDoNotDependOnTheSpeedModifier() {
		RunParameters slow = new RunParameters(1, 30, 10, 2, 1_000, 42, 5, 5, PackageOrder.RANDOM, true);
		RunParameters fast = new RunParameters(10_000, 30, 10, 2, 1_000, 42, 5, 5, PackageOrder.RANDOM, false);
		assertEquals(runAll(slow), runAll(fast));
	}

	@Test
	void manySeedsNeverBreakTheInvariants() {
		for (long seed = 0; seed < 300; seed++) {
			RunParameters p = ac9(seed);
			for (SlotResult r : runAll(p)) {
				assertTrue(r.processed() >= 0 && r.processed() <= r.total());
				assertTrue(r.consumptionWh() >= 2L * r.executedTransitions() - 0);
				assertEquals(r.outcome() == SlotOutcome.FAILED, r.failureReason() != null);
				if (r.outcome() == SlotOutcome.FINISHED) {
					assertEquals(r.total(), r.processed());
				} else {
					assertEquals("ERROR", r.currentState());
				}
				assertEquals(r.errorCount() * 1_000L, r.downtimeMs());
				if (r.failureReason() != null) {
					assertTrue(r.failureReason().startsWith(r.slot().machineName() + ": "));
				}
			}
		}
	}
}
