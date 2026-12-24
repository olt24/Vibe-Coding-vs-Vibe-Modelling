/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The constants the UI uses, those of SRS Table 1.3 under their SRS names.
 * @class
 */
export class UiConstants {
    /**
     * Entries in the dashboard's machine preview (MON-1) and in each schedule list.
     */
    public static PREVIEW_COUNT: number = 3;

    /**
     * Spacing of the candidate maintenance slots in minutes (SRS SUGGESTION_STEP, SCH-6).
     */
    public static SUGGESTION_STEP: number = 15;

    /**
     * Extra depletion in percentage points the alternative slot may have (SRS SUBOPTIMAL_DEPLETION_GAP, SCH-6).
     */
    public static SUBOPTIMAL_DEPLETION_GAP: number = 10;

    /**
     * A real-time estimate above this many seconds is flagged as long (10 min, SIM-2).
     */
    public static LONG_RUN_SECONDS: number = 600;

    /**
     * Most lines of an action log a view renders (PER-5), including a line "n lines skipped".
     */
    public static MAX_LOG_LINES: number = 400;

    /**
     * Lowest health score of the band shown as good (MON-1).
     */
    public static HEALTH_GOOD_FROM: number = 80;

    /**
     * Lowest health score of the band shown as fair (MON-1); below it the score is poor.
     */
    public static HEALTH_FAIR_FROM: number = 50;
}
UiConstants["__class"] = "gui.logic.UiConstants";



