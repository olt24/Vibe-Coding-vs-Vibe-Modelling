/* (c) https://github.com/MontiCore/monticore */

package dtps;

/** The constants of SRS Table 1.3 that the backend uses, under their SRS names. */
@jsweet.lang.Erased
public final class DtpsConstants {

  /** Step of accepted messages at which a machine adds to the CO2 and energy totals (MON-5). */
  public static final int STATS_UPDATE_INTERVAL = 100;

  /** Highest health score of a machine in ERROR (MON-6). */
  public static final int ERROR_STATE_SCORE_CAP = 25;

  /** Period of the transfer of maintenance dates to monitoring, 30 minutes of real time (SCH-8). */
  public static final long MAINTENANCE_APPLY_INTERVAL_MS = 30L * 60 * 1000;

  /** Sorting-line delay for a colour change, in plant ms (Table 4.1). */
  public static final long TOOL_SWAP_MS = 500;

  /** Energy of every executed transition, in Wh (MOD-4). */
  public static final int ENERGY_PER_TRANSITION = 2;

  /** Energy drawn while recovering from an error, in Wh per second of downtime (MOD-5). */
  public static final double IDLE_DRAW = 0.2;

  /** Action-log lines kept per slot (PER-5). */
  public static final int MAX_LOG_LINES = 400;

  private DtpsConstants() {
  }
}
