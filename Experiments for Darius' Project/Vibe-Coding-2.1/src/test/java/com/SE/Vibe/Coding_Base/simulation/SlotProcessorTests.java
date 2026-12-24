package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Deque;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import com.SE.Vibe.Coding_Base.simulation.SlotOutcome.Kind;

class SlotProcessorTests {

	private final InstantPacer pacer = new InstantPacer();

	private static SimulationParameters sorted(int red, int blue) {
		return new SimulationParameters(0, 0, 2, 10_000, red, blue, PackageOrder.COLOR_SORTED, 1);
	}

	/** One run of one slot. */
	private record Run(SimMachine machine, SlotOutcome outcome, SlotResult result) {
	}

	private Run run(SlotType slot, SimulationParameters parameters) throws InterruptedException {
		SimMachine machine = slot.newMachine();
		SlotProcessor processor = new SlotProcessor(machine, Batch.of(parameters), parameters, pacer);
		return new Run(machine, processor.run(), processor.result());
	}

	private static void assertResult(SlotResult result, int processed, int errors, long downtime, long plant,
			long consumption, double throughput) {
		assertEquals(processed, result.processedPackagesCount(), "processed");
		assertEquals(errors, result.errorCount(), "errors");
		assertEquals(downtime, result.downtimeMs(), "downtime");
		assertEquals(plant, result.simulatedDurationMs(), "plant duration");
		assertEquals(consumption, result.consumption(), "consumption");
		assertEquals(throughput, result.throughput(), 0.05, "throughput");
	}

	/** SRS Table 7.2: the slots of AC-5. */
	@ParameterizedTest
	@CsvSource({ "sortingLine,9000,16,800.0", "vacuumGripper-1,14000,24,514.3", "conveyorBelt,8000,12,900.0",
			"vacuumGripper-2,14000,24,514.3", "multiProcessing,28500,36,252.6", "highBay,23200,32,310.3" })
	void givesEveryRowOfTheAc5Slots(String key, long plant, long consumption, double throughput)
			throws InterruptedException {
		Run run = run(SlotType.byKey(key).orElseThrow(), sorted(1, 1));

		assertEquals(SlotOutcome.finished(), run.outcome());
		assertResult(run.result(), 2, 0, 0, plant, consumption, throughput);
		assertEquals(SlotState.FINALIZING, run.machine().currentState());
		assertFalse(run.machine().running());
		assertEquals(plant, pacer.times.get(pacer.times.size() - 1), "the slot waits for all of its time");
	}

	/** AC-6. */
	@Test
	void givesTheSortingLineValuesOfAc6() throws InterruptedException {
		assertResult(run(SlotType.SORTING_LINE, sorted(2, 3)).result(), 5, 0, 0, 21_000, 40, 857.1);
	}

	/** AC-6. */
	@Test
	void givesTheHighBayValuesOfAc6() throws InterruptedException {
		Run run = run(SlotType.HIGH_BAY, sorted(2, 3));

		assertResult(run.result(), 5, 0, 0, 59_600, 80, 302.0);
		assertEquals(5, ((SimHighBay) run.machine()).storedItems());
	}

	/** AC-7. */
	@Test
	void failsAtOnceOnANonRecoverableError() throws InterruptedException {
		Run run = run(SlotType.SORTING_LINE,
				new SimulationParameters(100, 100, 2, 10_000, 1, 0, PackageOrder.COLOR_SORTED, 5));

		assertEquals(Kind.FAILED, run.outcome().kind());
		assertTrue(List.of("sortingLine: Component broke down, maintenance required", "sortingLine: Not enough power")
				.contains(run.outcome().failureReason()), run.outcome().failureReason());
		assertResult(run.result(), 0, 0, 0, 500, 2, 0);
		assertEquals(SlotState.ERROR, run.machine().currentState());
	}

	/** AC-8. */
	@Test
	void failsWhenTheRetriesAreUsedUp() throws InterruptedException {
		Run run = run(SlotType.CONVEYOR_BELT,
				new SimulationParameters(100, 0, 2, 10_000, 1, 0, PackageOrder.COLOR_SORTED, 5));

		assertTrue(List.of("conveyorBelt: Recalibration needed", "conveyorBelt: Overheated")
				.contains(run.outcome().failureReason()), run.outcome().failureReason());
		assertResult(run.result(), 0, 3, 30_000, 1_500, 12, 0);
		assertEquals(List.of(500L, 10_500L, 11_000L, 21_000L, 21_500L, 31_500L), pacer.times);
		assertEquals(SlotState.ERROR, run.machine().currentState());
	}

	/** Hands out prepared draws and checks the bound of each. */
	private static final class ScriptedRandom extends Random {

		private static final long serialVersionUID = 1L;

		private final Deque<int[]> draws = new ArrayDeque<>();

		ScriptedRandom noError(int times) {
			for (int i = 0; i < times; i++) {
				draws.add(new int[] { 100, 99 });
			}
			return this;
		}

		/** An error roll, its kind and its message. */
		ScriptedRandom recoverableError(int message) {
			draws.add(new int[] { 100, 0 });
			draws.add(new int[] { 100, 99 });
			draws.add(new int[] { 2, message });
			return this;
		}

		@Override
		public int nextInt(int bound) {
			int[] draw = draws.remove();
			assertEquals(draw[0], bound);
			return draw[1];
		}
	}

	private Run scripted(SlotType slot, SimulationParameters parameters, ScriptedRandom random)
			throws InterruptedException {
		SimMachine machine = slot.newMachine();
		SlotProcessor processor = new SlotProcessor(machine, Batch.of(parameters), parameters, pacer, random);
		SlotOutcome outcome = processor.run();
		assertTrue(random.draws.isEmpty(), "every prepared draw is used");
		return new Run(machine, outcome, processor.result());
	}

	private static SimulationParameters faulty(int retries, int red, int blue) {
		return new SimulationParameters(50, 50, retries, 1_000, red, blue, PackageOrder.COLOR_SORTED, 0);
	}

	/** I-1: no second tool swap on a retry after the first transition succeeded. */
	@Test
	void restartsTheWorkpieceWithoutSwappingTheToolAgain() throws InterruptedException {
		Run run = scripted(SlotType.SORTING_LINE, faulty(2, 1, 0),
				new ScriptedRandom().noError(1).recoverableError(1).noError(4));

		assertEquals(SlotOutcome.finished(), run.outcome());
		// 500 + 500 swap, the failed 1,000, then 4,000 again without a swap; 6 transitions and 1 s downtime.
		assertEquals(List.of(1_000L, 2_000L, 3_000L, 3_500L, 4_500L, 6_500L, 7_000L), pacer.times);
		assertResult(run.result(), 1, 1, 1_000, 6_000, 12, 514.3);
	}

	/** I-1: the swap and the surcharge are only added to a transition that succeeds. */
	@Test
	void addsNoExtraTimeToAFailedTransition() throws InterruptedException {
		scripted(SlotType.SORTING_LINE, faulty(2, 1, 0), new ScriptedRandom().recoverableError(0).noError(4));
		assertEquals(List.of(500L, 1_500L, 2_500L, 3_500L, 5_500L, 6_000L), pacer.times);

		pacer.times.clear();
		scripted(SlotType.MULTI_PROCESSING, faulty(0, 1, 0), new ScriptedRandom().recoverableError(0));
		assertEquals(List.of(500L, 1_500L), pacer.times);
	}

	@Test
	void countsTheRetriesOfEachWorkpieceSeparately() throws InterruptedException {
		Run run = scripted(SlotType.CONVEYOR_BELT, faulty(1, 2, 0),
				new ScriptedRandom().recoverableError(0).noError(3).recoverableError(0).noError(3));

		assertEquals(SlotOutcome.finished(), run.outcome());
		assertEquals(2, run.result().errorCount());
	}

	@Test
	void failsOnTheFirstErrorWithoutRetriesAfterTheRecoveryWithItsMessage() throws InterruptedException {
		Run run = scripted(SlotType.VACUUM_GRIPPER_2, faulty(0, 1, 0), new ScriptedRandom().noError(2)
				.recoverableError(1));

		assertEquals("vacuumGripper: Overheated", run.outcome().failureReason());
		assertResult(run.result(), 0, 1, 1_000, 3_500, 6, 0);
		assertFalse(((SimVacuumGripper) run.machine()).itemGrabbed(), "the failed grab has no effect");
	}

	@Test
	void entersTheStateOfEachSuccessfulTransitionWhileRunning() throws InterruptedException {
		SimMachine machine = SlotType.CONVEYOR_BELT.newMachine();
		List<String> seen = new ArrayList<>();
		pacer.onWait = () -> seen.add(machine.currentState() + " " + machine.running());

		new SlotProcessor(machine, Batch.of(sorted(1, 0)), sorted(1, 0), pacer).run();

		assertEquals(List.of("INIT true", "INIT true", "TRANSPORT_ITEM true"), seen);
		assertEquals(SlotState.FINALIZING, machine.currentState());
	}

	@Test
	void keepsTheResultsOfCompletedTransitionsWhenStopped() throws InterruptedException {
		pacer.stopAtWait = 3;

		Run run = run(SlotType.VACUUM_GRIPPER_1, sorted(2, 0));

		assertEquals(SlotOutcome.stopped(), run.outcome());
		assertResult(run.result(), 0, 0, 0, 2_500, 4, 0);
		assertEquals(SlotState.ERROR, run.machine().currentState());
		assertFalse(run.machine().running());
	}

	@Test
	void countsNoDowntimeOfAnInterruptedRecovery() throws InterruptedException {
		pacer.stopAtWait = 2;

		Run run = run(SlotType.CONVEYOR_BELT,
				new SimulationParameters(100, 0, 2, 10_000, 1, 0, PackageOrder.COLOR_SORTED, 5));

		assertEquals(SlotOutcome.stopped(), run.outcome());
		assertResult(run.result(), 0, 1, 0, 500, 2, 0);
	}

	@Test
	void givesEqualResultsForEqualSeeds() throws InterruptedException {
		SimulationParameters parameters = new SimulationParameters(30, 10, 2, 1_000, 5, 5, PackageOrder.RANDOM, 42);
		List<Object> first = new ArrayList<>();
		List<Object> second = new ArrayList<>();
		for (List<Object> into : List.of(first, second)) {
			for (SlotType slot : SlotType.values()) {
				Run run = run(slot, parameters);
				into.add(List.of(run.outcome(), run.result(), run.machine().currentState()));
			}
		}

		assertEquals(first, second);
		assertTrue(first.stream().distinct().count() > 1);
	}

	@Test
	void drawsAnOwnSequenceForEverySlot() {
		List<Long> seeds = Arrays.stream(SlotType.values()).map(slot -> SlotProcessor.seed(42, slot))
				.collect(Collectors.toList());

		assertEquals(6, seeds.stream().distinct().count());
		assertEquals(42 ^ 0x9E3779B97F4A7C15L, seeds.get(0));
		assertNotEquals(SlotProcessor.seed(43, SlotType.HIGH_BAY), seeds.get(5));
	}

	@Test
	void roundsHalfAWattHourUp() {
		assertEquals(3, SlotResult.of(0, 0, 2_500, 500, 1).consumption());
		assertEquals(2, SlotResult.of(0, 0, 2_499, 500, 1).consumption());
	}
}
