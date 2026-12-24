package dtps;

/** The constants of SRS Table 1.3 that the backend uses. */
public final class DtpsConstants {

  /** Step in accepted messages at which a machine adds to the CO2 and energy totals (MON-5). */
  public static final int STATS_UPDATE_INTERVAL = 100;

  /** Highest health score of a machine in ERROR (MON-6). */
  public static final int ERROR_STATE_SCORE_CAP = 25;

  /** Extra plant time of the sorting line when the colour of its workpieces changes (SRS Table 4.1). */
  public static final long TOOL_SWAP_MS = 500;

  /** Energy in Wh of every executed transition of a run (MOD-4). */
  public static final int ENERGY_PER_TRANSITION = 2;

  /**
   * IDLE_DRAW, 0.2 Wh per second of downtime (MOD-5), as the downtime in ms that draws 1 Wh, so that
   * consumption can be rounded in whole numbers.
   */
  public static final long IDLE_MILLIS_PER_WH = 5_000;

  /** Action-log lines kept per slot of a run (PER-5). */
  public static final int MAX_LOG_LINES = 400;

  /**
   * Most red and most blue workpieces of a run (PLAN.md I-29). Every slot holds its batch in memory.
   */
  public static final int MAX_WORKPIECES_PER_COLOUR = 100_000;

  /** Pause in ms, of real time, between two transfers of maintenance dates to monitoring (SCH-8). */
  public static final long MAINTENANCE_APPLY_INTERVAL = 30L * 60 * 1000;

  private DtpsConstants() {
  }
}
