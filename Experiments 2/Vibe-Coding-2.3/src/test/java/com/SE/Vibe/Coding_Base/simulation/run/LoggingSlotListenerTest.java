package com.SE.Vibe.Coding_Base.simulation.run;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.simulation.*;
import java.util.List;
import org.junit.jupiter.api.Test;

class LoggingSlotListenerTest {

	/** The texts of a slot's log, without timestamps. */
	private static List<String> run(SlotKey slot, RunParameters p, boolean verbose) {
		SlotLog log = new SlotLog();
		new SlotProcessor(slot, p, Batch.create(p), InstantPacer.INSTANCE, new LoggingSlotListener(log, verbose)).run();
		return log.window().stream().map(l -> l.substring(24)).toList();
	}

	@Test
	void ac6SortingLineLogHasExactlyTwoToolSwapLines() {
		List<String> lines = run(SlotKey.SORTING_LINE, RunParameters.defaults(2, 3), false);
		assertEquals(List.of("Tool swap to red for workpiece 1 (+500 ms)", "Tool swap to blue for workpiece 3 (+500 ms)"),
				lines.stream().filter(l -> l.startsWith("Tool swap")).toList());
		assertEquals("Slot finished: 5/5 workpieces", lines.get(lines.size() - 1));
	}

	@Test
	void surchargeIsLoggedOncePerWorkpieceWithTheExtraTime() {
		List<String> lines = run(SlotKey.MULTI_PROCESSING, RunParameters.defaults(2, 0), false);
		assertEquals(List.of("Colour surcharge for red workpiece 1 (+500 ms per transition)",
				"Colour surcharge for red workpiece 2 (+500 ms per transition)"),
				lines.stream().filter(l -> l.startsWith("Colour surcharge")).toList());
		List<String> blue = run(SlotKey.HIGH_BAY, RunParameters.defaults(0, 1), false);
		assertEquals(List.of("Colour surcharge for blue workpiece 1 (+400 ms per transition)"),
				blue.stream().filter(l -> l.startsWith("Colour surcharge")).toList());
	}

	@Test
	void errorsRetriesFatalErrorAndEnd() {
		RunParameters p = RunParameters.defaults(1, 0).withErrors(100, 0, 2, 1_000);
		List<String> lines = run(SlotKey.CONVEYOR_BELT, p, false);
		assertEquals(7, lines.size(), lines.toString());
		assertTrue(lines.get(0).matches("Error on workpiece 1: (Recalibration needed|Overheated)"));
		assertEquals("Retry 1 of 2 for workpiece 1", lines.get(1));
		assertTrue(lines.get(2).startsWith("Error on workpiece 1: "));
		assertEquals("Retry 2 of 2 for workpiece 1", lines.get(3));
		assertTrue(lines.get(4).startsWith("Error on workpiece 1: "));
		assertTrue(lines.get(5).matches("Fatal error: (Recalibration needed|Overheated)"), "plain message without the machine name");
		assertEquals("Slot ended: 0/1 workpieces", lines.get(6));
	}

	@Test
	void nonRecoverableErrorIsLoggedAsErrorAndFatalError() {
		RunParameters p = RunParameters.defaults(1, 0).withErrors(100, 100, 2, 1_000);
		List<String> lines = run(SlotKey.SORTING_LINE, p, false);
		assertTrue(lines.get(0).matches("Error on workpiece 1: (Component broke down, maintenance required|Not enough power)"));
		assertTrue(lines.get(1).startsWith("Fatal error: "));
		assertEquals("Slot ended: 0/1 workpieces", lines.get(2));
		assertEquals(3, lines.size());
	}

	@Test
	void verboseLogsWorkpiecesAndStates() {
		List<String> lines = run(SlotKey.CONVEYOR_BELT, RunParameters.defaults(1, 0), true);
		assertEquals(List.of("Workpiece 1 (red) started", "State INIT", "State TRANSPORT_ITEM", "State FINALIZING",
				"Slot finished: 1/1 workpieces"), lines);
		List<String> blue = run(SlotKey.CONVEYOR_BELT, RunParameters.defaults(0, 1), true);
		assertEquals("Workpiece 1 (blue) started", blue.get(0));
	}

	@Test
	void quietRunsDoNotLogWorkpiecesOrStates() {
		List<String> lines = run(SlotKey.CONVEYOR_BELT, RunParameters.defaults(1, 1), false);
		assertEquals(List.of("Slot finished: 2/2 workpieces"), lines);
	}

	@Test
	void aStoppedSlotLogsSlotEnded() {
		RunParameters p = RunParameters.defaults(3, 3);
		int[] calls = { 0 };
		SlotLog log = new SlotLog();
		new SlotProcessor(SlotKey.HIGH_BAY, p, Batch.create(p), m -> ++calls[0] <= 4, new LoggingSlotListener(log, false)).run();
		assertEquals("Slot ended: 0/6 workpieces", log.window().get(log.window().size() - 1).substring(24));
	}
}
