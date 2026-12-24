/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * Constants of SRS Table 1.3 that the UI uses. JSweet-safe.
 * @class
 */
export class UiConstants {
    /**
     * Entries in the dashboard's machine preview and in each schedule list.
     */
    public static PREVIEW_COUNT: number = 3;

    /**
     * Lines of a slot's action log a view renders at most.
     */
    public static MAX_LOG_LINES: number = 400;

    /**
     * Spacing of candidate maintenance slots, min.
     */
    public static SUGGESTION_STEP: number = 15;

    /**
     * Extra depletion allowed for the alternative slot, percentage points.
     */
    public static SUBOPTIMAL_DEPLETION_GAP: number = 10;

    /**
     * Extra plant time of a colour change on the sorting line, ms.
     */
    public static TOOL_SWAP_MS: number = 500;

    /**
     * Speed modifiers the user can choose.
     */
    public static SPEED_PRESETS: number[]; public static SPEED_PRESETS_$LI$(): number[] { if (UiConstants.SPEED_PRESETS == null) { UiConstants.SPEED_PRESETS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000]; }  return UiConstants.SPEED_PRESETS; }
}
UiConstants["__class"] = "gui.logic.UiConstants";



