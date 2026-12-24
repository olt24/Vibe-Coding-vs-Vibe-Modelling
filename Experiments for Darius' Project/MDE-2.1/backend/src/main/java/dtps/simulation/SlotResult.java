/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

/**
 * The plant results of a slot (SRS Table 4.3): everything that depends only on the
 * configuration and the seed, never on the speed. Consumption in whole Wh, throughput in
 * workpieces per hour.
 */
@jsweet.lang.Erased
public record SlotResult(int processedPackagesCount, int errorCount, long downtimeMs,
                         long simulatedDurationMs, long consumption, double throughput) {
}
