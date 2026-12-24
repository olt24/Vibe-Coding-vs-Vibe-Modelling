package com.SE.Vibe.Coding_Base.simulation;

/**
 * The results of a slot, except its real durations (SRS Table 4.3). The component names are the names in
 * data.
 *
 * @param processedPackagesCount workpieces the slot completed
 * @param errorCount             recoverable errors
 * @param downtimeMs             sum of the recovery times
 * @param simulatedDurationMs    durations and extra times of the executed transitions, without downtime
 * @param consumption            energy in Wh
 * @param throughput             processed workpieces per hour of plant duration and downtime
 */
public record SlotResult(int processedPackagesCount, int errorCount, long downtimeMs, long simulatedDurationMs,
		long consumption, double throughput) {

	private static final double MILLIS_PER_HOUR = 3_600_000;

	/**
	 * Consumption is 2 Wh per executed transition plus 0.2 Wh per second of downtime, rounded to whole Wh with
	 * halves up; computed in integers, as 0.2 Wh per second is 1 Wh per 5,000 ms.
	 */
	static SlotResult of(int processed, int errors, long downtimeMs, long plantMs, long transitions) {
		long consumption = (10_000 * transitions + downtimeMs + 2_500) / 5_000;
		double throughput = processed == 0 ? 0 : processed * MILLIS_PER_HOUR / (plantMs + downtimeMs);
		return new SlotResult(processed, errors, downtimeMs, plantMs, consumption, throughput);
	}
}
