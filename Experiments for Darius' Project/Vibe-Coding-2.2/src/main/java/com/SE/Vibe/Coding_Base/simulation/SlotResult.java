package com.SE.Vibe.Coding_Base.simulation;

/**
 * The results of a slot (Table 4.3, without the real durations). {@code plantDurationMs} is the sum of the durations
 * and extra times of all executed transitions without downtime.
 */
public record SlotResult(String slotKey, String machineName, String currentState, boolean running,
		SlotOutcome outcome, String failureReason, int processed, int total, int errorCount, long downtimeMs,
		long plantDurationMs, int executedTransitions, long consumptionWh, double throughput) {

	/** Plant duration plus downtime: the model time the slot has reached. */
	public long modelTimeMs() {
		return plantDurationMs + downtimeMs;
	}
}
