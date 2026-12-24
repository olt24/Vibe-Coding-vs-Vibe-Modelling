/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

/** The results of a slot that has started (Table 4.3); {@code durationSeconds} is 0 while it runs. */
@jsweet.lang.Erased
public record SlotResult(int processedPackagesCount, int errorCount, long downtimeMs, long simulatedDurationMs,
                         long realDurationMs, int durationSeconds, int consumptionWh, double throughput) {
}
