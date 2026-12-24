package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.*;

import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;

class SlotProcessorTest {

	private static final List<String> NON_RECOVERABLE = List.of("Component broke down, maintenance required", "Not enough power");
	private static final List<String> RECOVERABLE = List.of("Recalibration needed", "Overheated");

	static SlotResult run(SlotKey slot, RunParameters p) {
		return new SlotProcessor(slot, p, Batch.create(p), InstantPacer.INSTANCE, SlotListener.NONE).run();
	}

	/** Records the listener events as text. */
	static final class Recorder implements SlotListener {
		final List<String> events = new ArrayList<>();

		@Override
		public void workpieceStarted(Workpiece w) {
			events.add("start " + w.number());
		}

		@Override
		public void stateEntered(String s) {
			events.add("state " + s);
		}

		@Override
		public void toolSwap(Colour c, Workpiece w, int ms) {
			events.add("swap " + c + " " + w.number() + " " + ms);
		}

		@Override
		public void surcharge(Colour c, Workpiece w, int ms) {
			events.add("surcharge " + c + " " + w.number() + " " + ms);
		}

		@Override
		public void errorOccurred(Workpiece w, String m, boolean r) {
			events.add("error " + w.number() + " " + r);
		}

		@Override
		public void retry(Workpiece w, int k, int max) {
			events.add("retry " + w.number() + " " + k + "/" + max);
		}

		@Override
		public void fatalError(String m) {
			events.add("fatal " + m);
		}

		@Override
		public void slotEnded(int processed, int total, SlotOutcome o) {
			events.add("end " + processed + "/" + total + " " + o);
		}

		long count(String prefix) {
			return events.stream().filter(e -> e.startsWith(prefix)).count();
		}
	}

	private static void row(SlotKey k, RunParameters p, int processed, long plant, long wh, double throughput) {
		SlotResult r = run(k, p);
		assertEquals(SlotOutcome.FINISHED, r.outcome(), k.key());
		assertNull(r.failureReason());
		assertEquals(processed, r.processed(), k.key());
		assertEquals(plant, r.simulatedDurationMs(), k.key() + " plant duration");
		assertEquals(wh, r.consumptionWh(), k.key() + " consumption");
		assertEquals(throughput, r.throughput(), 0.05, k.key() + " throughput");
		assertEquals(0, r.errorCount(), k.key());
		assertEquals(0, r.downtimeMs(), k.key());
	}

	// ---- Table 7.2 (AC-5): 1 red, 1 blue, COLOR_SORTED, no errors ----

	@Test
	void everyRowOfTable72() {
		RunParameters p = RunParameters.defaults(1, 1);
		row(SlotKey.SORTING_LINE, p, 2, 9_000, 16, 800.0);
		row(SlotKey.VACUUM_GRIPPER_1, p, 2, 14_000, 24, 514.3);
		row(SlotKey.CONVEYOR_BELT, p, 2, 8_000, 12, 900.0);
		row(SlotKey.VACUUM_GRIPPER_2, p, 2, 14_000, 24, 514.3);
		row(SlotKey.MULTI_PROCESSING, p, 2, 28_500, 36, 252.6);
		row(SlotKey.HIGH_BAY, p, 2, 23_200, 32, 310.3);
	}

	@Test
	void ac5TotalsAndAverageThroughput() {
		RunParameters p = RunParameters.defaults(1, 1);
		long total = 0;
		double sumThroughput = 0;
		for (SlotKey k : SlotKey.values()) {
			SlotResult r = run(k, p);
			total += r.consumptionWh();
			sumThroughput += r.throughput();
		}
		assertEquals(144, total);
		assertEquals(24, total / 6);
		assertEquals(548.6, sumThroughput / 6, 0.05);
	}

	// ---- AC-6: partial run sortingLine and highBay, 2 red 3 blue ----

	@Test
	void ac6SlotValuesAndExactlyTwoToolSwaps() {
		RunParameters p = RunParameters.defaults(2, 3);
		Recorder rec = new Recorder();
		SlotResult s = new SlotProcessor(SlotKey.SORTING_LINE, p, Batch.create(p), InstantPacer.INSTANCE, rec).run();
		assertEquals(5, s.processed());
		assertEquals(21_000, s.simulatedDurationMs());
		assertEquals(40, s.consumptionWh());
		assertEquals(857.1, s.throughput(), 0.05);
		assertEquals(2, rec.count("swap"));
		assertEquals(List.of("swap RED 1 500", "swap BLUE 3 500"), rec.events.stream().filter(e -> e.startsWith("swap")).toList());

		SlotResult h = run(SlotKey.HIGH_BAY, p);
		assertEquals(5, h.processed());
		assertEquals(59_600, h.simulatedDurationMs());
		assertEquals(80, h.consumptionWh());
		assertEquals(302.0, h.throughput(), 0.05);
		assertEquals(120, s.consumptionWh() + h.consumptionWh());
		assertEquals(579.6, (s.throughput() + h.throughput()) / 2, 0.05);
	}

	@Test
	void toolSwapAlsoHappensForEveryColourChangeInARandomBatch() {
		RunParameters p = RunParameters.defaults(3, 3).withOrder(PackageOrder.RANDOM, 7);
		List<Workpiece> batch = Batch.create(p);
		int expected = 0;
		Colour previous = null;
		for (Workpiece w : batch) {
			if (w.colour() != previous) {
				expected++;
			}
			previous = w.colour();
		}
		Recorder rec = new Recorder();
		SlotResult r = new SlotProcessor(SlotKey.SORTING_LINE, p, batch, InstantPacer.INSTANCE, rec).run();
		assertEquals(expected, rec.count("swap"));
		assertEquals(6 * 4000 + 500L * expected, r.simulatedDurationMs());
	}

	@Test
	void surchargeIsReportedOncePerWorkpieceButAddedToEveryTransition() {
		RunParameters p = RunParameters.defaults(2, 0);
		Recorder rec = new Recorder();
		SlotResult r = new SlotProcessor(SlotKey.MULTI_PROCESSING, p, Batch.create(p), InstantPacer.INSTANCE, rec).run();
		assertEquals(2, rec.count("surcharge"));
		assertEquals(2 * (12_000 + 9 * 500), r.simulatedDurationMs());
		Recorder blue = new Recorder();
		RunParameters pb = RunParameters.defaults(0, 1);
		SlotResult b = new SlotProcessor(SlotKey.HIGH_BAY, pb, Batch.create(pb), InstantPacer.INSTANCE, blue).run();
		assertEquals(1, blue.count("surcharge BLUE"));
		assertEquals(10_000 + 8 * 400, b.simulatedDurationMs());
		// no surcharge for the other colour or other slots
		assertEquals(10_000, run(SlotKey.HIGH_BAY, RunParameters.defaults(1, 0)).simulatedDurationMs());
		assertEquals(12_000, run(SlotKey.MULTI_PROCESSING, RunParameters.defaults(0, 1)).simulatedDurationMs());
		assertEquals(4_000, run(SlotKey.CONVEYOR_BELT, RunParameters.defaults(1, 0)).simulatedDurationMs());
	}

	// ---- AC-7 and AC-8 ----

	@Test
	void ac7NonRecoverableFailureOnTheFirstTransition() {
		RunParameters p = RunParameters.defaults(1, 0).withErrors(100, 100, 2, 10_000);
		for (long seed = 0; seed < 20; seed++) {
			SlotResult r = run(SlotKey.SORTING_LINE, p.withOrder(PackageOrder.COLOR_SORTED, seed));
			assertEquals(SlotOutcome.FAILED, r.outcome());
			assertTrue(List.of("sortingLine: " + NON_RECOVERABLE.get(0), "sortingLine: " + NON_RECOVERABLE.get(1)).contains(r.failureReason()),
					r.failureReason());
			assertEquals(0, r.processed());
			assertEquals(0, r.errorCount(), "a non-recoverable error does not count");
			assertEquals(500, r.simulatedDurationMs(), "no tool swap time on a failed transition");
			assertEquals(2, r.consumptionWh());
			assertEquals(0.0, r.throughput());
			assertEquals("ERROR", r.currentState());
			assertEquals(0, r.downtimeMs());
		}
	}

	@Test
	void ac7BothMessagesOccurAcrossSeeds() {
		RunParameters p = RunParameters.defaults(1, 0).withErrors(100, 100, 2, 10_000);
		java.util.Set<String> reasons = new java.util.HashSet<>();
		for (long seed = 0; seed < 40; seed++) {
			reasons.add(run(SlotKey.SORTING_LINE, p.withOrder(PackageOrder.COLOR_SORTED, seed)).failureReason());
		}
		assertEquals(2, reasons.size());
	}

	@Test
	void ac8RetriesExhaustedOnTheConveyorBelt() {
		RunParameters p = RunParameters.defaults(1, 0).withErrors(100, 0, 2, 10_000);
		for (long seed = 0; seed < 20; seed++) {
			SlotResult r = run(SlotKey.CONVEYOR_BELT, p.withOrder(PackageOrder.COLOR_SORTED, seed));
			assertEquals(SlotOutcome.FAILED, r.outcome());
			assertTrue(List.of("conveyorBelt: " + RECOVERABLE.get(0), "conveyorBelt: " + RECOVERABLE.get(1)).contains(r.failureReason()),
					r.failureReason());
			assertEquals(3, r.errorCount());
			assertEquals(30_000, r.downtimeMs());
			assertEquals(1_500, r.simulatedDurationMs());
			assertEquals(12, r.consumptionWh());
			assertEquals(0, r.processed());
			assertEquals(0.0, r.throughput());
		}
	}

	@Test
	void aWorkpieceRestartsAtTheFirstTransitionAfterARecoverableError() {
		// find a seed where the first error happens late and the retry then succeeds
		RunParameters base = RunParameters.defaults(1, 0).withErrors(15, 0, 5, 1_000);
		boolean found = false;
		for (long seed = 0; seed < 500 && !found; seed++) {
			RunParameters p = base.withOrder(PackageOrder.COLOR_SORTED, seed);
			Recorder rec = new Recorder();
			SlotResult r = new SlotProcessor(SlotKey.VACUUM_GRIPPER_1, p, Batch.create(p), InstantPacer.INSTANCE, rec).run();
			if (r.outcome() == SlotOutcome.FINISHED && r.errorCount() >= 1) {
				found = true;
				assertEquals(1, r.processed());
				assertEquals(1_000L * r.errorCount(), r.downtimeMs());
				assertEquals(r.errorCount(), rec.count("retry"));
				// the process was run in full once after the last error
				assertEquals("FINALIZING", r.currentState());
				assertTrue(r.executedTransitions() > 6);
				assertEquals(Math.round(2.0 * r.executedTransitions() + 0.2 * r.errorCount()), r.consumptionWh());
			}
		}
		assertTrue(found, "no seed with a recovered error found");
	}

	@Test
	void extraTimeIsNotAddedToAFailedTransitionAndNotAppliedTwiceOnRetries() {
		// recoverable errors with retries: the tool swap happens once per workpiece
		RunParameters base = RunParameters.defaults(1, 0).withErrors(30, 0, 50, 0);
		for (long seed = 0; seed < 50; seed++) {
			RunParameters p = base.withOrder(PackageOrder.COLOR_SORTED, seed);
			Recorder rec = new Recorder();
			SlotResult r = new SlotProcessor(SlotKey.SORTING_LINE, p, Batch.create(p), InstantPacer.INSTANCE, rec).run();
			assertEquals(SlotOutcome.FINISHED, r.outcome());
			assertEquals(1, rec.count("swap"), "one swap per workpiece, seed " + seed);
		}
	}

	// ---- internal attributes ----

	@Test
	void highBayStoresItemsAndEndsHome() {
		RunParameters p = RunParameters.defaults(1, 1);
		SlotResult r = run(SlotKey.HIGH_BAY, p);
		assertEquals(2, r.internalState().storedItems());
		assertFalse(r.internalState().itemOnCantilever());
		assertEquals(InternalState.CranePosition.HOME, r.internalState().cranePosition());
		assertEquals(0, run(SlotKey.HIGH_BAY, RunParameters.defaults(0, 0)).internalState().storedItems());
	}

	@Test
	void multiProcessingEndsReset() {
		SlotResult r = run(SlotKey.MULTI_PROCESSING, RunParameters.defaults(1, 1));
		assertFalse(r.internalState().ovenLight() || r.internalState().itemInOven() || r.internalState().sawRunning());
		assertEquals(InternalState.TurntablePosition.VACUUM, r.internalState().turntablePosition());
	}

	@Test
	void aFailedTransitionDoesNotApplyItsEffect() {
		// error on every transition: no effect of any transition may be visible
		RunParameters p = RunParameters.defaults(1, 0).withErrors(100, 100, 2, 0);
		SlotResult g = run(SlotKey.VACUUM_GRIPPER_1, p);
		assertFalse(g.internalState().itemGrabbed());
		SlotResult h = run(SlotKey.HIGH_BAY, p);
		assertEquals(0, h.internalState().storedItems());
		assertEquals(InternalState.CranePosition.HOME, h.internalState().cranePosition());
	}

	// ---- outcome STOPPED, pacer, listener ----

	@Test
	void aPacerThatReportsAStopEndsTheSlotAsStopped() {
		RunParameters p = RunParameters.defaults(3, 3);
		int[] calls = { 0 };
		Pacer stopAfterFive = model -> ++calls[0] <= 5;
		Recorder rec = new Recorder();
		SlotResult r = new SlotProcessor(SlotKey.HIGH_BAY, p, Batch.create(p), stopAfterFive, rec).run();
		assertEquals(SlotOutcome.STOPPED, r.outcome());
		assertEquals("ERROR", r.currentState());
		assertNull(r.failureReason());
		assertEquals(0, r.processed());
		assertEquals(5, r.executedTransitions(), "results reached are kept");
		assertEquals(500 + 1500 + 1500 + 1000 + 2500, r.simulatedDurationMs());
		assertEquals("end 0/6 STOPPED", rec.events.get(rec.events.size() - 1));
	}

	@Test
	void thePacerSeesTheModelClockIncludingDowntime() {
		RunParameters p = RunParameters.defaults(1, 0).withErrors(100, 0, 1, 2_000);
		List<Long> clocks = new ArrayList<>();
		new SlotProcessor(SlotKey.CONVEYOR_BELT, p, Batch.create(p), m -> {
			clocks.add(m);
			return true;
		}, SlotListener.NONE).run();
		// INIT fails (500 ms plant + 2000 downtime), retry INIT fails again (1000 + 4000), then the slot ends
		assertEquals(List.of(0L, 2_500L, 5_000L), clocks);
	}

	@Test
	void theFinalDeadlineIsAwaitedBeforeTheSlotEnds() {
		RunParameters p = RunParameters.defaults(1, 0);
		List<Long> clocks = new ArrayList<>();
		new SlotProcessor(SlotKey.CONVEYOR_BELT, p, Batch.create(p), m -> {
			clocks.add(m);
			return true;
		}, SlotListener.NONE).run();
		// before each of the three transitions, then the end of the process (500 + 3000 + 500 = 4000)
		assertEquals(List.of(0L, 500L, 3_500L, 4_000L), clocks);
	}

	@Test
	void listenerSeesTheWorkpieceLifecycle() {
		RunParameters p = RunParameters.defaults(1, 0);
		Recorder rec = new Recorder();
		new SlotProcessor(SlotKey.CONVEYOR_BELT, p, Batch.create(p), InstantPacer.INSTANCE, rec).run();
		assertEquals(List.of("start 1", "state INIT", "state TRANSPORT_ITEM", "state FINALIZING", "end 1/1 FINISHED"), rec.events);
	}

	@Test
	void listenerSeesRetryCounts() {
		RunParameters p = RunParameters.defaults(1, 0).withErrors(100, 0, 2, 1_000);
		Recorder rec = new Recorder();
		new SlotProcessor(SlotKey.CONVEYOR_BELT, p, Batch.create(p), InstantPacer.INSTANCE, rec).run();
		assertEquals(List.of("retry 1 1/2", "retry 1 2/2"), rec.events.stream().filter(e -> e.startsWith("retry")).toList());
		assertEquals(3, rec.count("error"));
		assertEquals(1, rec.count("fatal"));
	}

	@Test
	void anEmptyBatchFinishesAtOnce() {
		SlotResult r = run(SlotKey.SORTING_LINE, RunParameters.defaults(0, 0));
		assertEquals(SlotOutcome.FINISHED, r.outcome());
		assertEquals(0, r.processed());
		assertEquals(0.0, r.throughput());
		assertEquals(0, r.consumptionWh());
	}
}
