package com.SE.Vibe.Coding_Base.simulation;

/**
 * The results of one slot (SRS Table 4.3, without the real durations), plus its end state.
 *
 * @param simulatedDurationMs plant duration: durations and extra times of all executed transitions,
 *                            without downtime
 * @param consumptionWh       2 Wh per executed transition plus 0.2 Wh per second of downtime, rounded
 * @param throughput          processed / (plant duration + downtime) in hours, pkg/h; 0 if none processed
 */
public record SlotResult(SlotKey slot, SlotOutcome outcome, String failureReason, String currentState, int processed,
		int total, int errorCount, long downtimeMs, long simulatedDurationMs, int executedTransitions,
		long consumptionWh, double throughput, InternalState.Snapshot internalState) {
}
