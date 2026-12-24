package com.SE.Vibe.Coding_Base.simulation.run;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.simulation.*;
import java.util.List;
import org.junit.jupiter.api.Test;

/** I-12: the first failure of a partial run is the one at the smallest model time, ties to the earlier slot. */
class FailureReasonTest {

	private static SlotResult failed(SlotKey slot, long plantMs, long downtimeMs, String reason) {
		return new SlotResult(slot, SlotOutcome.FAILED, slot.machineName() + ": " + reason, "ERROR", 0, 5, 0, downtimeMs, plantMs,
				1, 2, 0, new InternalState().snapshot());
	}

	private static SlotResult finished(SlotKey slot) {
		return new SlotResult(slot, SlotOutcome.FINISHED, null, "FINALIZING", 5, 5, 0, 0, 20_000, 20, 40, 900, new InternalState().snapshot());
	}

	private static SlotResult stopped(SlotKey slot) {
		return new SlotResult(slot, SlotOutcome.STOPPED, null, "ERROR", 1, 5, 0, 0, 3_000, 6, 12, 100, new InternalState().snapshot());
	}

	@Test
	void theSlotThatFailedAtTheSmallerModelTimeDecides() {
		var late = failed(SlotKey.SORTING_LINE, 9_000, 0, "Not enough power");
		var early = failed(SlotKey.HIGH_BAY, 1_500, 0, "Overheated");
		assertEquals("highBay: Overheated", RunExecution.pickFailureReason(List.of(late, early)));
		assertEquals("highBay: Overheated", RunExecution.pickFailureReason(List.of(early, late)));
	}

	@Test
	void downtimeCountsTowardsTheModelTime() {
		var shortPlantLongDowntime = failed(SlotKey.CONVEYOR_BELT, 1_500, 30_000, "Overheated");
		var longerPlantNoDowntime = failed(SlotKey.HIGH_BAY, 4_000, 0, "Not enough power");
		assertEquals("highBay: Not enough power", RunExecution.pickFailureReason(List.of(shortPlantLongDowntime, longerPlantNoDowntime)));
	}

	@Test
	void aTieGoesToTheEarlierSlotInLineOrder() {
		var a = failed(SlotKey.HIGH_BAY, 2_000, 1_000, "Overheated");
		var b = failed(SlotKey.VACUUM_GRIPPER_2, 2_500, 500, "Recalibration needed");
		var c = failed(SlotKey.SORTING_LINE, 3_000, 0, "Not enough power");
		assertEquals("vacuumGripper: Recalibration needed", RunExecution.pickFailureReason(List.of(a, b)));
		assertEquals("sortingLine: Not enough power", RunExecution.pickFailureReason(List.of(a, b, c)));
		assertEquals("sortingLine: Not enough power", RunExecution.pickFailureReason(List.of(c, b, a)));
	}

	@Test
	void finishedSlotsAreIgnoredAndNoFailureGivesNoReason() {
		assertEquals("", RunExecution.pickFailureReason(List.of(finished(SlotKey.SORTING_LINE), finished(SlotKey.HIGH_BAY))));
		assertEquals("highBay: Overheated", RunExecution.pickFailureReason(List.of(finished(SlotKey.SORTING_LINE),
				failed(SlotKey.HIGH_BAY, 500, 0, "Overheated"))));
		assertEquals("", RunExecution.pickFailureReason(List.of()));
	}

	@Test
	void aStoppedSlotMakesTheReasonStoppedByUser() {
		assertEquals("Stopped by user", RunExecution.pickFailureReason(List.of(stopped(SlotKey.SORTING_LINE),
				failed(SlotKey.HIGH_BAY, 500, 0, "Overheated"))));
	}
}
