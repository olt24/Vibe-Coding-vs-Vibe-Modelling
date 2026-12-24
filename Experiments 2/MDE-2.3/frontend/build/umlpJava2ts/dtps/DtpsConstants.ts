/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
/**
 * The constants of SRS Table 1.3 that the backend uses.
 * @class
 */
export class DtpsConstants {
    /**
     * Step in accepted messages at which a machine adds to the CO2 and energy totals (MON-5).
     */
    public static STATS_UPDATE_INTERVAL: number = 100;

    /**
     * Highest health score of a machine in ERROR (MON-6).
     */
    public static ERROR_STATE_SCORE_CAP: number = 25;

    /**
     * Extra plant time of the sorting line when the colour of its workpieces changes (SRS Table 4.1).
     */
    public static TOOL_SWAP_MS: number = 500;

    /**
     * Energy in Wh of every executed transition of a run (MOD-4).
     */
    public static ENERGY_PER_TRANSITION: number = 2;

    /**
     * IDLE_DRAW, 0.2 Wh per second of downtime (MOD-5), as the downtime in ms that draws 1 Wh, so that
     * consumption can be rounded in whole numbers.
     */
    public static IDLE_MILLIS_PER_WH: number = 5000;

    /**
     * Action-log lines kept per slot of a run (PER-5).
     */
    public static MAX_LOG_LINES: number = 400;

    /**
     * Most red and most blue workpieces of a run (PLAN.md I-29). Every slot holds its batch in memory.
     */
    public static MAX_WORKPIECES_PER_COLOUR: number = 100000;

    /**
     * Pause in ms, of real time, between two transfers of maintenance dates to monitoring (SCH-8).
     */
    public static MAINTENANCE_APPLY_INTERVAL: number = 30 * 60 * 1000;

    constructor() {
    }
}
DtpsConstants["__class"] = "dtps.DtpsConstants";



