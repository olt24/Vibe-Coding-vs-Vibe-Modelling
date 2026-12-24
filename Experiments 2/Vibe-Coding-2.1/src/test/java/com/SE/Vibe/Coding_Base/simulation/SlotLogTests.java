package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Clock;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.List;
import java.util.Random;
import java.util.stream.Collectors;

import org.junit.jupiter.api.Test;

/** What the model writes into a slot's action log (SRS SIM-7). */
class SlotLogTests {

	private final InstantPacer pacer = new InstantPacer();

	private static SimulationParameters parameters(int errors, int nonRecoverable, int red, int blue) {
		return new SimulationParameters(errors, nonRecoverable, 2, 1_000, red, blue, PackageOrder.COLOR_SORTED, 1);
	}

	/** The log texts of one run of one slot, without their timestamps. */
	private List<String> texts(SlotType slot, SimulationParameters parameters, boolean verbose, Random random)
			throws InterruptedException {
		ActionLog log = new ActionLog(Clock.systemDefaultZone(), verbose);
		SlotProcessor processor = random == null
				? new SlotProcessor(slot.newMachine(), Batch.of(parameters), parameters, pacer, log)
				: new SlotProcessor(slot.newMachine(), Batch.of(parameters), parameters, pacer, random, log);
		processor.run();
		assertTrue(log.lines().stream()
				.allMatch(line -> line.matches("\\d{4}-\\d\\d-\\d\\d \\d\\d:\\d\\d:\\d\\d\\.\\d{3} .*")));
		return log.lines().stream().map(line -> line.substring(24)).collect(Collectors.toList());
	}

	/** Draws that answer the given values in turn and then never an error again. */
	private static Random draws(int... values) {
		Deque<Integer> queue = new ArrayDeque<>();
		for (int value : values) {
			queue.add(value);
		}
		return new Random() {
			private static final long serialVersionUID = 1L;

			@Override
			public int nextInt(int bound) {
				return queue.isEmpty() ? bound - 1 : queue.remove();
			}
		};
	}

	@Test
	void logsOnlyTheEndOfAQuietSlot() throws InterruptedException {
		assertEquals(List.of("Slot finished: 2/2 workpieces"),
				texts(SlotType.CONVEYOR_BELT, parameters(0, 0, 0, 2), false, null));
	}

	/** AC-6: two swaps for a sorted batch of both colours. */
	@Test
	void logsEveryToolSwap() throws InterruptedException {
		assertEquals(List.of("Tool swap to red for workpiece 1 (+500 ms)", "Tool swap to blue for workpiece 3 (+500 ms)",
				"Slot finished: 5/5 workpieces"), texts(SlotType.SORTING_LINE, parameters(0, 0, 2, 3), false, null));
	}

	@Test
	void logsEachSurchargedWorkpieceOnce() throws InterruptedException {
		assertEquals(List.of("Colour surcharge for red workpiece 1 (+500 ms per transition)",
				"Colour surcharge for red workpiece 2 (+500 ms per transition)", "Slot finished: 3/3 workpieces"),
				texts(SlotType.MULTI_PROCESSING, parameters(0, 0, 2, 1), false, null));
		assertEquals(List.of("Colour surcharge for blue workpiece 2 (+400 ms per transition)",
				"Slot finished: 2/2 workpieces"), texts(SlotType.HIGH_BAY, parameters(0, 0, 1, 1), false, null));
	}

	@Test
	void logsASurchargeOnceAcrossARetry() throws InterruptedException {
		// The first transition succeeds, the second fails recoverably with the first message.
		List<String> texts = texts(SlotType.MULTI_PROCESSING, parameters(50, 50, 1, 0), false, draws(99, 0, 99, 0));

		assertEquals(List.of("Colour surcharge for red workpiece 1 (+500 ms per transition)",
				"Error on workpiece 1: Recalibration needed", "Retry 1 of 2 for workpiece 1",
				"Slot finished: 1/1 workpieces"), texts);
	}

	@Test
	void logsErrorsRetriesAndTheFatalErrorWhenRetriesRunOut() throws InterruptedException {
		List<String> texts = texts(SlotType.CONVEYOR_BELT, parameters(100, 0, 0, 1), false,
				draws(0, 99, 0, 0, 99, 1, 0, 99, 0));

		assertEquals(List.of("Error on workpiece 1: Recalibration needed", "Retry 1 of 2 for workpiece 1",
				"Error on workpiece 1: Overheated", "Retry 2 of 2 for workpiece 1",
				"Error on workpiece 1: Recalibration needed", "Fatal error: Recalibration needed",
				"Slot ended: 0/1 workpieces"), texts);
	}

	@Test
	void logsOnlyTheFatalLineForANonRecoverableError() throws InterruptedException {
		assertEquals(List.of("Fatal error: Not enough power", "Slot ended: 0/1 workpieces"),
				texts(SlotType.CONVEYOR_BELT, parameters(100, 100, 1, 0), false, draws(0, 0, 1)));
	}

	@Test
	void logsWorkpiecesAndStatesWhenVerbose() throws InterruptedException {
		assertEquals(List.of("Workpiece 1 (red) started", "Tool swap to red for workpiece 1 (+500 ms)", "State INIT",
				"State DETECT_COLOR", "State SORT_ITEM", "State FINALIZING", "Slot finished: 1/1 workpieces"),
				texts(SlotType.SORTING_LINE, parameters(0, 0, 1, 0), true, null));
	}

	@Test
	void logsTheErrorStateOnceWhenVerbose() throws InterruptedException {
		assertEquals(List.of("Workpiece 1 (blue) started", "Fatal error: Not enough power", "State ERROR",
				"Slot ended: 0/1 workpieces"),
				texts(SlotType.CONVEYOR_BELT, parameters(100, 100, 0, 1), true, draws(0, 0, 1)));
	}

	@Test
	void logsTheEndOfAStoppedSlot() throws InterruptedException {
		pacer.stopAtWait = 5;

		assertEquals(List.of("Slot ended: 1/3 workpieces"),
				texts(SlotType.CONVEYOR_BELT, parameters(0, 0, 0, 3), false, null));
	}
}
