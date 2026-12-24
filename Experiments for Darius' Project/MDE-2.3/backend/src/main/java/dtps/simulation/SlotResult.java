package dtps.simulation;

/**
 * The results of one slot (SRS Table 4.3).
 *
 * @param durationSec 0 while the slot runs and for a slot ended by a stop
 * @param consumption whole Wh
 * @param throughput  workpieces per hour of plant time and downtime
 */
public record SlotResult(int processedPackagesCount, int errorCount, long downtimeMs, long simulatedDurationMs,
                         long realDurationMs, long durationSec, long consumption, double throughput) {
}
