package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.SE.Vibe.Coding_Base.simulation.SlotAttributes.CranePosition;
import com.SE.Vibe.Coding_Base.simulation.SlotAttributes.TurntablePosition;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicReference;
import java.util.stream.Collectors;
import org.junit.jupiter.api.Test;

class SlotProcessorTest {

	static final SimConfig ONE_RED = SimConfig.defaults().withWorkpieces(1, 0);
	static final List<String> RECOVERABLE = List.of("Recalibration needed", "Overheated");
	static final List<String> NON_RECOVERABLE = List.of("Component broke down, maintenance required", "Not enough power");

	/** Records the model times it is asked to wait for. */
	static class RecordingPacer implements Pacer {
		final List<Long> calls = new ArrayList<>();

		@Override
		public boolean advanceTo(long modelTimeMs) {
			calls.add(modelTimeMs);
			return true;
		}

		@Override
		public boolean stopped() {
			return false;
		}
	}

	/** Returns false from the n-th call of advanceTo on: the run is stopped there. */
	static class StopAtCall implements Pacer {
		private final int n;
		private int calls;

		StopAtCall(int n) {
			this.n = n;
		}

		@Override
		public boolean advanceTo(long modelTimeMs) {
			return ++calls < n;
		}

		@Override
		public boolean stopped() {
			return false;
		}
	}

	record Run(SlotResult result, List<String> log, SlotAttributes attributes) {
	}

	static Run run(String key, SimConfig cfg, Pacer pacer) {
		List<Workpiece> batch = Batch.create(cfg.redPackagesCount(), cfg.bluePackagesCount(), cfg.packageOrder(), cfg.randomSeed());
		List<String> lines = new ArrayList<>();
		SlotProcessor p = new SlotProcessor(Slots.byKey(key), cfg, batch, cfg.randomSeed(), pacer, lines::add);
		SlotResult r = p.run();
		return new Run(r, lines, p.attributes());
	}

	static Run run(String key, SimConfig cfg) {
		return run(key, cfg, InstantPacer.INSTANCE);
	}

	private static List<String> starting(List<String> log, String prefix) {
		return log.stream().filter(l -> l.startsWith(prefix)).toList();
	}

	// ---- basics ----

	@Test
	void aGripperProcessesOneWorkpieceThroughItsStatesWithoutErrors() {
		Run r = run("vacuumGripper-1", ONE_RED.withVerbose(true));
		SlotResult s = r.result();
		assertEquals(SlotOutcome.COMPLETED, s.outcome());
		assertEquals(1, s.processed());
		assertEquals(7000, s.plantDurationMs());
		assertEquals(0, s.downtimeMs());
		assertEquals(0, s.errorCount());
		assertEquals(6, s.executedTransitions());
		assertEquals(12, s.consumptionWh());
		assertEquals(514.3, s.throughput(), 0.1);
		assertFalse(s.running());
		assertEquals("FINALIZING", s.currentState());
		assertEquals(List.of("Workpiece 1 (red) started", "State INIT", "State ROTATE_ARM_LEFT", "State GRAB_ITEM",
				"State ROTATE_ARM_RIGHT", "State RELEASE_ITEM", "State FINALIZING", "Slot finished: 1/1 workpieces"), r.log());
	}

	@Test
	void withoutVerboseOnlyTheEndIsLogged() {
		assertEquals(List.of("Slot finished: 1/1 workpieces"), run("vacuumGripper-1", ONE_RED).log());
	}

	@Test
	void anEmptyBatchFinishesAtOnce() {
		SlotResult s = run("highBay", SimConfig.defaults().withWorkpieces(0, 0)).result();
		assertEquals(SlotOutcome.COMPLETED, s.outcome());
		assertEquals(0, s.processed());
		assertEquals(0.0, s.throughput());
		assertEquals(0, s.consumptionWh());
	}

	@Test
	void theWorkpiecesAreProcessedOneAtATimeInTheOrderOfTheBatch() {
		Run r = run("conveyorBelt", SimConfig.defaults().withWorkpieces(1, 2).withVerbose(true));
		assertEquals(List.of("Workpiece 1 (red) started", "Workpiece 2 (blue) started", "Workpiece 3 (blue) started"),
				starting(r.log(), "Workpiece"));
		assertEquals(3, r.result().processed());
		assertEquals(12_000, r.result().plantDurationMs());
	}

	// ---- internal attributes (Table 4.1) ----

	@Test
	void aGripperGrabsAndReleasesTheItem() {
		assertTrue(run("vacuumGripper-1", ONE_RED, new StopAtCall(3)).attributes().isItemGrabbed(), "after GRAB_ITEM");
		assertTrue(run("vacuumGripper-2", ONE_RED, new StopAtCall(4)).attributes().isItemGrabbed(), "after ROTATE_ARM_RIGHT");
		assertFalse(run("vacuumGripper-2", ONE_RED, new StopAtCall(2)).attributes().isItemGrabbed(), "before GRAB_ITEM");
		assertFalse(run("vacuumGripper-1", ONE_RED).attributes().isItemGrabbed(), "after RELEASE_ITEM");
	}

	@Test
	void multiProcessingChangesItsAttributesTransitionByTransition() {
		// state of the attributes after the n-th executed transition: oven light, item in oven, saw, turntable
		Object[][] expected = {
				{1, false, false, false, TurntablePosition.VACUUM},
				{2, false, true, false, TurntablePosition.VACUUM},   // LOAD_OVEN
				{3, true, true, false, TurntablePosition.VACUUM},    // BAKE
				{4, false, false, false, TurntablePosition.VACUUM},  // UNLOAD_OVEN
				{5, false, false, false, TurntablePosition.VACUUM},  // TRANSFER_TO_TURNTABLE
				{6, false, false, true, TurntablePosition.SAW},      // SAW
				{7, false, false, false, TurntablePosition.BELT},    // TRANSFER_TO_CONVEYOR
				{8, false, false, false, TurntablePosition.BELT},    // TRANSPORT_OUT
		};
		for (Object[] e : expected) {
			SlotAttributes a = run("multiProcessing", ONE_RED, new StopAtCall((Integer) e[0])).attributes();
			String at = "after transition " + e[0];
			assertEquals(e[1], a.isOvenLight(), at + " ovenLight");
			assertEquals(e[2], a.isItemInOven(), at + " itemInOven");
			assertEquals(e[3], a.isSawRunning(), at + " sawRunning");
			assertEquals(e[4], a.getTurntablePosition(), at + " turntable");
		}
		SlotAttributes done = run("multiProcessing", ONE_RED).attributes();
		assertFalse(done.isOvenLight() || done.isItemInOven() || done.isSawRunning());
		assertEquals(TurntablePosition.VACUUM, done.getTurntablePosition(), "reset by FINALIZING");
	}

	@Test
	void theHighBayMovesItsCraneAndStoresOneItemPerWorkpiece() {
		Object[][] expected = {
				{1, false, CranePosition.HOME, 0},
				{3, false, CranePosition.CONVEYOR, 0},  // MOVE_TO_CONVEYOR
				{4, true, CranePosition.CONVEYOR, 0},   // PICK_ITEM
				{5, true, CranePosition.RACK, 0},       // MOVE_TO_SLOT
				{6, false, CranePosition.RACK, 1},      // STORE_ITEM
				{7, false, CranePosition.HOME, 1},      // RETURN_HOME
		};
		for (Object[] e : expected) {
			SlotAttributes a = run("highBay", ONE_RED, new StopAtCall((Integer) e[0])).attributes();
			String at = "after transition " + e[0];
			assertEquals(e[1], a.isItemOnCantilever(), at + " itemOnCantilever");
			assertEquals(e[2], a.getCranePosition(), at + " crane");
			assertEquals(e[3], a.getStoredItems(), at + " storedItems");
		}
		SlotAttributes three = run("highBay", SimConfig.defaults().withWorkpieces(2, 1)).attributes();
		assertEquals(3, three.getStoredItems());
		assertFalse(three.isItemOnCantilever());
		assertEquals(CranePosition.HOME, three.getCranePosition());
	}

	@Test
	void aFailedTransitionDoesNotApplyItsEffect() {
		SimConfig failing = ONE_RED.withErrors(100, 100);
		assertFalse(run("vacuumGripper-1", failing).attributes().isItemGrabbed());
		assertEquals(0, run("highBay", failing).attributes().getStoredItems());
	}

	// ---- extra time ----

	@Test
	void theSortingLineSwapsItsToolOncePerColourChange() {
		Run r = run("sortingLine", SimConfig.defaults().withWorkpieces(2, 3));
		assertEquals(21_000, r.result().plantDurationMs());
		assertEquals(List.of("Tool swap to red for workpiece 1 (+500 ms)", "Tool swap to blue for workpiece 3 (+500 ms)"),
				starting(r.log(), "Tool swap"));
	}

	@Test
	void aSingleColourBatchSwapsOnlyForTheFirstWorkpiece() {
		Run r = run("sortingLine", SimConfig.defaults().withWorkpieces(0, 4));
		assertEquals(List.of("Tool swap to blue for workpiece 1 (+500 ms)"), starting(r.log(), "Tool swap"));
		assertEquals(4 * 4000 + 500, r.result().plantDurationMs());
	}

	@Test
	void inRandomOrderTheToolIsSwappedOnEveryColourChangeIncludingTheFirstWorkpiece() {
		SimConfig cfg = SimConfig.defaults().withWorkpieces(5, 5).withOrder(PackageOrder.RANDOM).withSeed(42);
		List<Workpiece> batch = Batch.create(5, 5, PackageOrder.RANDOM, 42);
		int swaps = 1;
		for (int i = 1; i < batch.size(); i++) {
			if (batch.get(i).colour() != batch.get(i - 1).colour()) {
				swaps++;
			}
		}
		Run r = run("sortingLine", cfg);
		assertEquals(swaps, starting(r.log(), "Tool swap").size());
		assertEquals(10 * 4000 + swaps * 500L, r.result().plantDurationMs());
	}

	@Test
	void theSwapIsAppliedOnlyOnASuccessfulFirstTransition() {
		SlotResult s = run("sortingLine", ONE_RED.withErrors(100, 0).withRetries(2, 1)).result();
		assertEquals(SlotOutcome.FAILED, s.outcome());
		assertEquals(3 * 500, s.plantDurationMs(), "failed transitions take only their duration");
	}

	@Test
	void theSwapIsNeverRepeatedWhenAWorkpieceIsRetried() {
		int withRetries = 0;
		for (long seed = 0; seed < 400; seed++) {
			Run r = run("sortingLine", ONE_RED.withErrors(40, 0).withRetries(50, 1).withSeed(seed));
			if (r.result().outcome() != SlotOutcome.COMPLETED) {
				continue;
			}
			assertEquals(1, starting(r.log(), "Tool swap").size(), "seed " + seed);
			if (r.result().errorCount() > 0) {
				withRetries++;
			}
		}
		assertTrue(withRetries > 20, "the test must include retried workpieces");
	}

	@Test
	void multiProcessingAddsFiveHundredMillisecondsToEveryTransitionOfARedWorkpieceAndLogsOncePerWorkpiece() {
		Run r = run("multiProcessing", SimConfig.defaults().withWorkpieces(2, 1));
		assertEquals(2 * (12_000 + 9 * 500) + 12_000, r.result().plantDurationMs());
		assertEquals(List.of("Colour surcharge for red workpiece 1 (+500 ms per transition)",
				"Colour surcharge for red workpiece 2 (+500 ms per transition)"), starting(r.log(), "Colour surcharge"));
	}

	@Test
	void theHighBayAddsFourHundredMillisecondsToEveryTransitionOfABlueWorkpiece() {
		Run r = run("highBay", SimConfig.defaults().withWorkpieces(2, 1));
		assertEquals(3 * 10_000 + 8 * 400, r.result().plantDurationMs());
		assertEquals(List.of("Colour surcharge for blue workpiece 3 (+400 ms per transition)"), starting(r.log(), "Colour surcharge"));
	}

	@Test
	void theOtherSlotsHaveNoExtraTimeAndNoSurchargeLines() {
		for (String key : List.of("vacuumGripper-1", "conveyorBelt", "vacuumGripper-2")) {
			Run r = run(key, SimConfig.defaults().withWorkpieces(2, 2));
			assertEquals(4 * Slots.byKey(key).cycleMs(), r.result().plantDurationMs(), key);
			assertTrue(starting(r.log(), "Colour surcharge").isEmpty() && starting(r.log(), "Tool swap").isEmpty(), key);
		}
	}

	@Test
	void aFailedTransitionGetsNoSurcharge() {
		SlotResult s = run("multiProcessing", ONE_RED.withErrors(100, 0).withRetries(0, 1)).result();
		assertEquals(500, s.plantDurationMs());
	}

	// ---- errors ----

	@Test
	void recoverableErrorsAreRetriedUpToTheMaximumThenBecomePermanent() {
		Run r = run("conveyorBelt", ONE_RED.withErrors(100, 0).withRetries(2, 10));
		SlotResult s = r.result();
		assertEquals(SlotOutcome.FAILED, s.outcome());
		assertEquals(3, s.errorCount());
		assertEquals(30_000, s.downtimeMs());
		assertEquals(1_500, s.plantDurationMs());
		assertEquals(3, s.executedTransitions());
		assertEquals(12, s.consumptionWh());
		assertEquals(0, s.processed());
		assertEquals(0.0, s.throughput());
		assertEquals("ERROR", s.currentState());
		assertFalse(s.running());
		List<String> log = r.log();
		assertEquals(7, log.size(), log.toString());
		assertTrue(RECOVERABLE.contains(log.get(0).substring("Error on workpiece 1: ".length())));
		assertEquals("Retry 1 of 2 for workpiece 1", log.get(1));
		assertTrue(log.get(2).startsWith("Error on workpiece 1: "));
		assertEquals("Retry 2 of 2 for workpiece 1", log.get(3));
		String last = log.get(4).substring("Error on workpiece 1: ".length());
		assertTrue(RECOVERABLE.contains(last));
		assertEquals("Fatal error: " + last, log.get(5));
		assertEquals("Slot ended: 0/1 workpieces", log.get(6));
		assertEquals("conveyorBelt: " + last, s.failureReason());
	}

	@Test
	void aNonRecoverableErrorIsPermanentAtOnceAndNotCountedAsAnError() {
		Run r = run("sortingLine", ONE_RED.withErrors(100, 100));
		SlotResult s = r.result();
		assertEquals(SlotOutcome.FAILED, s.outcome());
		assertEquals(0, s.errorCount());
		assertEquals(500, s.plantDurationMs());
		assertEquals(0, s.downtimeMs());
		assertEquals(2, s.consumptionWh());
		assertEquals(0.0, s.throughput());
		String message = r.log().get(0).substring("Fatal error: ".length());
		assertTrue(NON_RECOVERABLE.contains(message), message);
		assertEquals("sortingLine: " + message, s.failureReason());
		assertEquals(List.of("Fatal error: " + message, "Slot ended: 0/1 workpieces"), r.log());
	}

	@Test
	void withZeroRetriesTheFirstRecoverableErrorIsPermanentButStillCountsAndWaits() {
		Run r = run("conveyorBelt", ONE_RED.withErrors(100, 0).withRetries(0, 10));
		assertEquals(1, r.result().errorCount());
		assertEquals(10_000, r.result().downtimeMs());
		assertEquals(4, r.result().consumptionWh()); // 2 Wh for the transition + 0.2 Wh x 10 s
		assertTrue(starting(r.log(), "Retry").isEmpty());
		assertEquals(1, starting(r.log(), "Fatal error").size());
	}

	@Test
	void aRecoveryTimeOfZeroCausesNoDowntime() {
		SlotResult s = run("conveyorBelt", ONE_RED.withErrors(100, 0).withRetries(2, 0)).result();
		assertEquals(3, s.errorCount());
		assertEquals(0, s.downtimeMs());
		assertEquals(6, s.consumptionWh());
	}

	@Test
	void downtimeDrawsTwoTenthsOfAWattHourPerSecondAndCountsInTheThroughput() {
		SlotResult s = run("conveyorBelt", SimConfig.defaults().withWorkpieces(1, 0).withErrors(0, 0)).result();
		assertEquals(900.0, s.throughput(), 0.1); // 1 workpiece in 4 s
		// a long recovery makes the consumption grow by 0.2 Wh per second: 5 recoverable errors of 100 s each
		SlotResult slow = run("conveyorBelt", ONE_RED.withErrors(100, 0).withRetries(4, 100)).result();
		assertEquals(5, slow.errorCount());
		assertEquals(500_000, slow.downtimeMs());
		assertEquals(Math.round(2 * 5 + 0.2 * 500), slow.consumptionWh());
	}

	@Test
	void aRestartedWorkpieceBeginsAgainAtTheFirstTransition() {
		int retried = 0;
		for (long seed = 0; seed < 300; seed++) {
			Run r = run("vacuumGripper-1", ONE_RED.withErrors(30, 0).withRetries(20, 1).withVerbose(true).withSeed(seed));
			List<String> log = r.log();
			for (int i = 0; i < log.size(); i++) {
				if (log.get(i).startsWith("Retry")) {
					retried++;
					String nextState = log.subList(i + 1, log.size()).stream().filter(l -> l.startsWith("State ")).findFirst().orElse("State INIT");
					assertEquals("State INIT", nextState, "seed " + seed);
				}
			}
			if (r.result().outcome() == SlotOutcome.COMPLETED) {
				assertEquals(1, r.result().processed());
				assertEquals(starting(log, "Error on").size(), r.result().errorCount());
				assertEquals(r.result().errorCount() * 1000L, r.result().downtimeMs());
				assertTrue(r.result().executedTransitions() >= 6 + r.result().errorCount());
				assertEquals(starting(log, "Retry").size(), r.result().errorCount());
			}
		}
		assertTrue(retried > 30);
	}

	@Test
	void everyExecutedTransitionConsumesTwoWattHoursAlsoWhenItFails() {
		SlotResult s = run("highBay", ONE_RED.withErrors(100, 0).withRetries(1, 0)).result();
		assertEquals(2, s.errorCount());
		assertEquals(2, s.executedTransitions());
		assertEquals(4, s.consumptionWh());
	}

	// ---- stop and pacing ----

	@Test
	void aPacerThatEndsTheSlotLeavesItInErrorWithItsResultsSoFar() {
		Run r = run("vacuumGripper-1", ONE_RED, new StopAtCall(3));
		SlotResult s = r.result();
		assertEquals(SlotOutcome.STOPPED, s.outcome());
		assertEquals("ERROR", s.currentState());
		assertFalse(s.running());
		assertEquals(3, s.executedTransitions());
		assertEquals(3_500, s.plantDurationMs());
		assertEquals(6, s.consumptionWh());
		assertEquals(0, s.processed());
		assertEquals("", s.failureReason());
		assertEquals("Slot ended: 0/1 workpieces", r.log().get(r.log().size() - 1));
	}

	@Test
	void aStoppedPacerEndsTheSlotBeforeTheNextTransition() {
		Pacer stopped = new Pacer() {
			@Override
			public boolean advanceTo(long modelTimeMs) {
				return true;
			}

			@Override
			public boolean stopped() {
				return true;
			}
		};
		SlotResult s = run("highBay", ONE_RED, stopped).result();
		assertEquals(SlotOutcome.STOPPED, s.outcome());
		assertEquals(0, s.executedTransitions());
		assertEquals("ERROR", s.currentState());
	}

	@Test
	void aStopDuringTheRecoveryWaitKeepsTheErrorAndTheDowntime() {
		Run r = run("conveyorBelt", ONE_RED.withErrors(100, 0).withRetries(2, 10), new StopAtCall(2));
		assertEquals(SlotOutcome.STOPPED, r.result().outcome());
		assertEquals(1, r.result().errorCount());
		assertEquals(10_000, r.result().downtimeMs());
		assertEquals("Slot ended: 0/1 workpieces", r.log().get(r.log().size() - 1));
	}

	@Test
	void thePacerIsToldTheGrowingModelTimeAfterEveryTransition() {
		RecordingPacer pacer = new RecordingPacer();
		run("vacuumGripper-1", ONE_RED, pacer);
		assertEquals(List.of(500L, 2500L, 3500L, 5500L, 6500L, 7000L), pacer.calls);
	}

	@Test
	void thePacerIsToldTheDowntimeToo() {
		RecordingPacer pacer = new RecordingPacer();
		run("conveyorBelt", ONE_RED.withErrors(100, 0).withRetries(2, 10), pacer);
		assertEquals(List.of(500L, 10_500L, 11_000L, 21_000L, 21_500L, 31_500L), pacer.calls);
	}

	@Test
	void resultsDoNotDependOnThePacer() {
		SimConfig cfg = SimConfig.defaults().withWorkpieces(3, 3).withOrder(PackageOrder.RANDOM).withSeed(5).withErrors(20, 10);
		for (String key : Slots.ALL.stream().map(SlotDefinition::key).toList()) {
			assertEquals(run(key, cfg).result(), run(key, cfg, new RecordingPacer()).result(), key);
		}
	}

	// ---- snapshot ----

	@Test
	void aSnapshotIsConsistentBeforeDuringAndAfterTheRun() {
		AtomicReference<SlotProcessor> holder = new AtomicReference<>();
		List<SlotResult> seen = new ArrayList<>();
		Pacer pacer = new Pacer() {
			@Override
			public boolean advanceTo(long modelTimeMs) {
				seen.add(holder.get().snapshot());
				return true;
			}

			@Override
			public boolean stopped() {
				return false;
			}
		};
		SlotProcessor p = new SlotProcessor(Slots.byKey("conveyorBelt"), ONE_RED, Batch.create(1, 0, PackageOrder.COLOR_SORTED, 0), 0, pacer, ActionLog.NONE);
		holder.set(p);
		SlotResult before = p.snapshot();
		assertEquals(SlotOutcome.NOT_STARTED, before.outcome());
		assertEquals("INIT", before.currentState());
		assertFalse(before.running());
		assertEquals(0, before.executedTransitions());

		SlotResult after = p.run();
		assertEquals(3, seen.size());
		for (int i = 0; i < 3; i++) {
			SlotResult during = seen.get(i);
			assertTrue(during.running());
			assertEquals(SlotOutcome.RUNNING, during.outcome());
			assertEquals(i + 1, during.executedTransitions());
			assertEquals(during.plantDurationMs() + during.downtimeMs(), during.modelTimeMs());
		}
		assertEquals(List.of("INIT", "TRANSPORT_ITEM", "FINALIZING"), seen.stream().map(SlotResult::currentState).collect(Collectors.toList()));
		assertEquals(0, seen.get(2).processed(), "the workpiece counts as processed only after its last transition");
		assertEquals(SlotOutcome.COMPLETED, after.outcome());
		assertEquals(1, after.processed());
		assertEquals(after, p.snapshot());
	}

	@Test
	void theSlotSeedMixesTheRunSeedWithTheLineIndex() {
		assertEquals(42L ^ 0x9E3779B97F4A7C15L, SlotProcessor.slotSeed(42, 0));
		assertEquals(42L ^ (0x9E3779B97F4A7C15L * 6), SlotProcessor.slotSeed(42, 5));
		assertEquals(6, java.util.stream.IntStream.range(0, 6).mapToObj(i -> SlotProcessor.slotSeed(42, i)).distinct().count());
		assertEquals(SlotProcessor.slotSeed(7, 3), SlotProcessor.slotSeed(7, 3));
	}
}
