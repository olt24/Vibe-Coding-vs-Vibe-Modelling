package com.SE.Vibe.Coding_Base.simulation;

import java.util.List;

/** The outcome of a simulated run: its status, failure reason and the results (with logs) of the started slots. */
public record RunResult(Status status, String failureReason, List<SlotRun> slots) {

	public enum Status { FINISHED, FAILED }

	/** One started slot: its results and its action log. */
	public record SlotRun(SlotResult result, List<String> log) {
	}

	public List<SlotResult> results() {
		return slots.stream().map(SlotRun::result).toList();
	}

	/** Number of started slots. */
	public int countMachines() {
		return slots.size();
	}

	public long totalConsumption() {
		return results().stream().mapToLong(SlotResult::consumptionWh).sum();
	}

	/** Total consumption divided by the number of machines, rounded down; 0 without machines. */
	public long avgConsumption() {
		return slots.isEmpty() ? 0 : Math.floorDiv(totalConsumption(), slots.size());
	}

	/** Mean throughput over the slots that have a result (I-16); 0 if there is none. */
	public double averageThroughput() {
		return results().stream().mapToDouble(SlotResult::throughput).average().orElse(0.0);
	}

	public int totalProcessed() {
		return results().stream().mapToInt(SlotResult::processed).sum();
	}

	public int totalErrors() {
		return results().stream().mapToInt(SlotResult::errorCount).sum();
	}

	public long totalDowntimeMs() {
		return results().stream().mapToLong(SlotResult::downtimeMs).sum();
	}
}
