/* (c) https://github.com/MontiCore/monticore */

package dtps.monitoring;

import dtps.DtpsConstants;

/**
 * The invented CO2 and energy totals of the line (SRS MON-5), both 0 at backend start. Not
 * thread safe; {@link MonitoringProcessor} guards it.
 */
@jsweet.lang.Erased
final class LineMetrics {

  private double co2Grams;
  private double electricityKwh;

  /**
   * Counts an accepted message of the machine. Every STATS_UPDATE_INTERVAL-th one adds that
   * many times the factors of the machine's type to the totals.
   */
  void count(MachineSnapshot machine) {
    machine.acceptedMessages++;
    if (machine.acceptedMessages % DtpsConstants.STATS_UPDATE_INTERVAL == 0) {
      co2Grams += DtpsConstants.STATS_UPDATE_INTERVAL * machine.co2PerEvent();
      electricityKwh += DtpsConstants.STATS_UPDATE_INTERVAL * machine.electricityKwhPerEvent();
    }
  }

  double co2Grams() {
    return co2Grams;
  }

  double electricityKwh() {
    return electricityKwh;
  }
}
