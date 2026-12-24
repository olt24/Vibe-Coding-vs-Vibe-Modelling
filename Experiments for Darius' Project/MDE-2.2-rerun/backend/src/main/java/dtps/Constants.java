/* (c) https://github.com/MontiCore/monticore */

package dtps;

import java.time.Duration;

/** Constants of SRS Table 1.3 that the backend uses. */
@jsweet.lang.Erased
public final class Constants {

  /** Accepted messages of a machine after which it adds to the CO2 and energy totals. */
  public static final int STATS_UPDATE_INTERVAL = 100;

  /** Highest health score of a machine in ERROR. */
  public static final int ERROR_STATE_SCORE_CAP = 25;

  /** Extra plant time of a colour change on the sorting line, ms. */
  public static final int TOOL_SWAP_MS = 500;

  /** Energy of every executed transition, Wh. */
  public static final int ENERGY_PER_TRANSITION = 2;

  /** Energy drawn per second of downtime, Wh. */
  public static final double IDLE_DRAW = 0.2;

  /** Lines a slot's action log holds at most. */
  public static final int MAX_LOG_LINES = 400;

  /** Period of the transfer of maintenance dates to monitoring. */
  public static final Duration MAINTENANCE_APPLY_INTERVAL = Duration.ofMinutes(30);

  private Constants() {
  }
}
