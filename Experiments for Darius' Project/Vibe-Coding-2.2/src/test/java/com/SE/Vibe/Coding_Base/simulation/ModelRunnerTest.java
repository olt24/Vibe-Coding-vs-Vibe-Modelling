package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.SE.Vibe.Coding_Base.simulation.RunResult.SlotRun;
import com.SE.Vibe.Coding_Base.simulation.RunResult.Status;
import java.util.Comparator;
import java.util.List;
import org.junit.jupiter.api.Test;

class ModelRunnerTest {

	private static SlotResult slot(RunResult run, String key) {
		return run.results().stream().filter(r -> r.slotKey().equals(key)).findFirst().orElseThrow();
	}

	private static List<String> swaps(RunResult run, String key) {
		return run.slots().stream().filter(s -> s.result().slotKey().equals(key)).findFirst().orElseThrow().log().stream()
				.filter(l -> l.startsWith("Tool swap")).toList();
	}

	// ---- AC-5 / Table 7.2: full run, 1 red and 1 blue workpiece, COLOR_SORTED ----

	@Test
	void everyRowOfTable72() {
		RunResult run = ModelRunner.runFull(SimConfig.defaults().withWorkpieces(1, 1).withSpeed(100));
		assertEquals(Status.FINISHED, run.status());
		assertEquals("", run.failureReason());
		// slot, processed, plant duration (ms), consumption (Wh), throughput (pkg/h)
		Object[][] rows = {
				{"sortingLine", 2, 9_000L, 16L, 800.0},
				{"vacuumGripper-1", 2, 14_000L, 24L, 514.3},
				{"conveyorBelt", 2, 8_000L, 12L, 900.0},
				{"vacuumGripper-2", 2, 14_000L, 24L, 514.3},
				{"multiProcessing", 2, 28_500L, 36L, 252.6},
				{"highBay", 2, 23_200L, 32L, 310.3},
		};
		assertEquals(6, run.slots().size());
		for (int i = 0; i < rows.length; i++) {
			SlotResult s = run.results().get(i);
			assertEquals(rows[i][0], s.slotKey());
			assertEquals(rows[i][1], s.processed(), s.slotKey());
			assertEquals(rows[i][2], s.plantDurationMs(), s.slotKey());
			assertEquals(rows[i][3], s.consumptionWh(), s.slotKey());
			assertEquals((Double) rows[i][4], s.throughput(), 0.1, s.slotKey());
			assertEquals(0, s.errorCount(), s.slotKey());
			assertEquals(0, s.downtimeMs(), s.slotKey());
			assertEquals(SlotOutcome.COMPLETED, s.outcome(), s.slotKey());
		}
	}

	@Test
	void runLevelResultsOfAc5() {
		RunResult run = ModelRunner.runFull(SimConfig.defaults().withWorkpieces(1, 1));
		assertEquals(144, run.totalConsumption());
		assertEquals(24, run.avgConsumption());
		assertEquals(6, run.countMachines());
		assertEquals(548.6, run.averageThroughput(), 0.1);
		assertEquals(12, run.totalProcessed());
		assertEquals(0, run.totalErrors());
		assertEquals(0, run.totalDowntimeMs());
	}

	@Test
	void everySlotOfAFullRunWorksOnItsOwnCopyOfTheBatch() {
		RunResult run = ModelRunner.runFull(SimConfig.defaults().withWorkpieces(2, 2).withOrder(PackageOrder.RANDOM).withSeed(11).withVerbose(true));
		for (SlotRun s : run.slots()) {
			List<String> started = s.log().stream().filter(l -> l.startsWith("Workpiece")).toList();
			assertEquals(started, run.slots().get(0).log().stream().filter(l -> l.startsWith("Workpiece")).toList(), s.result().slotKey());
		}
	}

	// ---- AC-6: partial run of sortingLine and highBay ----

	@Test
	void ac6PartialRunOfSortingLineAndHighBay() {
		RunResult run = ModelRunner.runPartial(SimConfig.defaults().withWorkpieces(2, 3).withSpeed(10), List.of("highBay", "sortingLine"));
		assertEquals(Status.FINISHED, run.status());
		assertEquals(List.of("sortingLine", "highBay"), run.results().stream().map(SlotResult::slotKey).toList(), "line order");
		SlotResult sorting = slot(run, "sortingLine");
		assertEquals(5, sorting.processed());
		assertEquals(21_000, sorting.plantDurationMs());
		assertEquals(40, sorting.consumptionWh());
		assertEquals(857.1, sorting.throughput(), 0.1);
		assertEquals(2, swaps(run, "sortingLine").size(), "2 tool-swap log lines");
		SlotResult bay = slot(run, "highBay");
		assertEquals(5, bay.processed());
		assertEquals(59_600, bay.plantDurationMs());
		assertEquals(80, bay.consumptionWh());
		assertEquals(302.0, bay.throughput(), 0.1);
		assertEquals(120, run.totalConsumption());
		assertEquals(60, run.avgConsumption());
		assertEquals(2, run.countMachines());
		assertEquals(579.6, run.averageThroughput(), 0.1);
	}

	@Test
	void aPartialRunStartsOnlyTheSelectedSlots() {
		RunResult run = ModelRunner.runPartial(SimConfig.defaults(), List.of("multiProcessing"));
		assertEquals(List.of("multiProcessing"), run.results().stream().map(SlotResult::slotKey).toList());
		assertEquals(1, run.countMachines());
	}

	@Test
	void aPartialRunRejectsUnknownSlotKeys() {
		assertThrows(IllegalArgumentException.class, () -> ModelRunner.runPartial(SimConfig.defaults(), List.of("sortingLine", "robot")));
	}

	// ---- AC-7: full run that fails in the first slot ----

	@Test
	void ac7AFullRunFailsAtTheFirstSlotAndTheOthersNeverStart() {
		RunResult run = ModelRunner.runFull(SimConfig.defaults().withWorkpieces(1, 0).withErrors(100, 100));
		assertEquals(Status.FAILED, run.status());
		assertTrue(List.of("sortingLine: Component broke down, maintenance required", "sortingLine: Not enough power").contains(run.failureReason()),
				run.failureReason());
		assertEquals(1, run.slots().size(), "only sortingLine has a result");
		SlotResult s = run.results().get(0);
		assertEquals("sortingLine", s.slotKey());
		assertEquals(0, s.processed());
		assertEquals(0, s.errorCount());
		assertEquals(500, s.plantDurationMs());
		assertEquals(2, s.consumptionWh());
		assertEquals(0.0, s.throughput());
		assertEquals(2, run.totalConsumption());
		assertEquals(1, run.countMachines());
		assertEquals(2, run.avgConsumption());
	}

	@Test
	void aFullRunFailingLaterEndsThereWithThatSlotsReason() {
		// with 100 % recoverable errors and no retries every slot fails in its first transition: the first slot ends the run
		for (long seed = 0; seed < 200; seed++) {
			RunResult run = ModelRunner.runFull(SimConfig.defaults().withWorkpieces(1, 0).withErrors(8, 0).withRetries(0, 1).withSeed(seed));
			if (run.status() == Status.FAILED) {
				SlotResult last = run.results().get(run.results().size() - 1);
				assertEquals(SlotOutcome.FAILED, last.outcome());
				assertEquals(last.failureReason(), run.failureReason());
				assertTrue(run.results().subList(0, run.results().size() - 1).stream().allMatch(r -> r.outcome() == SlotOutcome.COMPLETED));
				assertTrue(run.slots().size() <= 6);
				if (run.slots().size() > 1) {
					return; // found one that failed after other slots had completed
				}
			}
		}
		throw new AssertionError("no seed failed after the first slot");
	}

	// ---- AC-8: partial run of the conveyor belt with recoverable errors ----

	@Test
	void ac8AConveyorBeltWithRecoverableErrorsFailsAfterThreeErrors() {
		SimConfig cfg = SimConfig.defaults().withWorkpieces(1, 0).withErrors(100, 0).withRetries(2, 10).withSpeed(100);
		RunResult run = ModelRunner.runPartial(cfg, List.of("conveyorBelt"));
		assertEquals(Status.FAILED, run.status());
		assertTrue(List.of("conveyorBelt: Recalibration needed", "conveyorBelt: Overheated").contains(run.failureReason()), run.failureReason());
		SlotResult s = run.results().get(0);
		assertEquals(3, s.errorCount());
		assertEquals(30_000, s.downtimeMs());
		assertEquals(1_500, s.plantDurationMs());
		assertEquals(12, s.consumptionWh());
		assertEquals(0, s.processed());
		assertEquals(0.0, s.throughput());
	}

	// ---- SIM-11: same seed, same results ----

	private static SimConfig noisy(long seed) {
		return SimConfig.defaults().withWorkpieces(5, 5).withOrder(PackageOrder.RANDOM).withErrors(30, 10).withRetries(2, 1)
				.withSeed(seed).withVerbose(true);
	}

	@Test
	void equalSeedsGiveEqualResultsWithErrorsAndRandomOrder() {
		for (long seed : new long[] { 42, 1, 99, 123456789L }) {
			assertEquals(ModelRunner.runFull(noisy(seed)), ModelRunner.runFull(noisy(seed)), "full run, seed " + seed);
			assertEquals(ModelRunner.runPartial(noisy(seed), List.of("vacuumGripper-1", "multiProcessing", "highBay")),
					ModelRunner.runPartial(noisy(seed), List.of("vacuumGripper-1", "multiProcessing", "highBay")), "partial run, seed " + seed);
		}
	}

	@Test
	void differentSeedsGiveDifferentResultsSomewhere() {
		RunResult base = ModelRunner.runPartial(noisy(42), List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "multiProcessing", "highBay"));
		boolean differs = false;
		for (long seed = 43; seed < 53; seed++) {
			differs |= !base.equals(ModelRunner.runPartial(noisy(seed), List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "multiProcessing", "highBay")));
		}
		assertTrue(differs);
	}

	@Test
	void theTwoGripperSlotsDrawFromTheirOwnGenerators() {
		// same process, same batch, same run seed: with errors they must not behave identically for every seed
		boolean differs = false;
		for (long seed = 0; seed < 50 && !differs; seed++) {
			RunResult run = ModelRunner.runFull(SimConfig.defaults().withWorkpieces(3, 3).withErrors(40, 0).withRetries(100, 1).withSeed(seed));
			if (run.slots().size() == 6) {
				differs = !run.slots().get(1).log().equals(run.slots().get(3).log());
			}
		}
		assertTrue(differs);
	}

	@Test
	void theResultOfARunDoesNotDependOnThePacer() {
		SimConfig cfg = noisy(7);
		RunResult a = ModelRunner.runFull(cfg);
		RunResult b = ModelRunner.runFull(cfg, SlotProcessorTest.RecordingPacer::new);
		assertEquals(a, b);
	}

	// ---- I-12: first failure of a partial run ----

	@Test
	void aPartialRunFailsWithTheFailureThatHappenedFirstInModelTime() {
		List<String> keys = List.of("sortingLine", "vacuumGripper-1", "conveyorBelt", "multiProcessing", "highBay");
		int checked = 0;
		for (long seed = 0; seed < 300; seed++) {
			SimConfig cfg = SimConfig.defaults().withWorkpieces(3, 3).withErrors(15, 100).withSeed(seed);
			RunResult run = ModelRunner.runPartial(cfg, keys);
			List<SlotResult> failed = run.results().stream().filter(r -> r.outcome() == SlotOutcome.FAILED).toList();
			if (failed.size() < 2) {
				continue;
			}
			long min = failed.stream().mapToLong(SlotResult::modelTimeMs).min().orElseThrow();
			SlotResult expected = failed.stream().filter(r -> r.modelTimeMs() == min).min(Comparator.comparing(r -> keys.indexOf(r.slotKey()))).orElseThrow();
			assertEquals(Status.FAILED, run.status());
			assertEquals(expected.failureReason(), run.failureReason(), "seed " + seed);
			if (failed.stream().map(SlotResult::modelTimeMs).distinct().count() > 1) {
				checked++;
			}
		}
		assertTrue(checked > 10, "the test must include failures at different model times");
	}

	@Test
	void whenSeveralSlotsFailAtTheSameModelTimeTheEarlierSlotInLineOrderWins() {
		// every slot fails non-recoverably in its first transition (500 ms): a tie
		RunResult run = ModelRunner.runPartial(SimConfig.defaults().withWorkpieces(1, 0).withErrors(100, 100),
				List.of("highBay", "conveyorBelt", "vacuumGripper-2"));
		assertEquals(3, run.slots().size());
		assertTrue(run.slots().stream().allMatch(s -> s.result().modelTimeMs() == 500));
		assertTrue(run.failureReason().startsWith("conveyorBelt: "), run.failureReason());
	}

	@Test
	void aStoppedRunFailsWithStoppedByUser() {
		RunResult run = ModelRunner.runFull(SimConfig.defaults().withWorkpieces(2, 2), () -> new SlotProcessorTest.StopAtCall(3));
		assertEquals(Status.FAILED, run.status());
		assertEquals("Stopped by user", run.failureReason());
		assertEquals(1, run.slots().size(), "later slots never start");
		assertEquals(SlotOutcome.STOPPED, run.results().get(0).outcome());
		assertNotEquals(SlotOutcome.COMPLETED, run.results().get(0).outcome());
	}

	@Test
	void emptyResultsGiveZeroAverages() {
		RunResult none = new RunResult(Status.FINISHED, "", List.of());
		assertEquals(0, none.avgConsumption());
		assertEquals(0.0, none.averageThroughput());
		assertEquals(0, none.countMachines());
	}

	@Test
	void theAverageConsumptionIsRoundedDown() {
		// 1 red workpiece, partial run of three slots: 8 + 12 + 6 + ... use sortingLine (8), vacuumGripper-1 (12), conveyorBelt (6)
		RunResult run = ModelRunner.runPartial(SimConfig.defaults().withWorkpieces(1, 0), List.of("sortingLine", "vacuumGripper-1", "conveyorBelt"));
		assertEquals(8 + 12 + 6, run.totalConsumption());
		assertEquals(8, run.avgConsumption()); // 26 / 3 = 8.67 rounded down
	}
}
