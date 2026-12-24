/* Generated from Java with JSweet 3.2.3-UMLP-SNAPSHOT - http://www.jsweet.org */
import { StringHelper } from '@umlp/commonj2ts';
import { GemListUtil } from '@umlp/commonj2ts';

/**
 * The constants of SRS Table 1.3 that the UI uses.
 * @class
 */
export class DtpsUiConstants {
    /**
     * Entries in the preview of the dashboard (MON-1).
     */
    public static PREVIEW_COUNT: number = 3;

    /**
     * The speed modifiers the user can choose (Table 3.3), separated by spaces.
     */
    public static SPEED_PRESETS: string = "1 2 5 10 20 50 100 200 500 1000 2000 5000 10000";

    /**
     * The slot keys of the machines in line order (Table 1.2), separated by spaces.
     */
    public static SLOT_KEYS: string = "sortingLine vacuumGripper-1 conveyorBelt vacuumGripper-2 multiProcessing highBay";

    /**
     * The process names of the slots, in the order of {@link #SLOT_KEYS} (Table 1.2), separated by spaces.
     */
    public static PROCESS_NAMES: string = "sortItem takeItemOffSortingLine transportItem takeItemOffConveyorBelt handleItem insertItem";

    /**
     * Most red and most blue workpieces of a run (PLAN.md I-29).
     */
    public static MAX_WORKPIECES_PER_COLOUR: number = 100000;

    /**
     * The sum of the transition durations of each slot in plant ms, in the order of {@link #SLOT_KEYS} (Table 4.1).
     */
    public static SLOT_CYCLES_MS: string = "4000 7000 4000 7000 12000 10000";

    /**
     * The number of transitions of each slot, in the order of {@link #SLOT_KEYS} (Table 4.1).
     */
    public static SLOT_TRANSITIONS: string = "4 6 3 6 9 8";

    /**
     * Extra plant time of the sorting line when the colour of its workpieces changes (Table 4.1).
     */
    public static TOOL_SWAP_MS: number = 500;

    /**
     * The longest estimated real time of a run that the form does not flag (SIM-2), in ms.
     */
    public static LONG_RUN_MS: number = 10 * 60 * 1000;

    /**
     * Action-log lines a view shows per slot, at most (PER-5).
     */
    public static MAX_LOG_LINES: number = 400;

    /**
     * The schedule keys of the machines in line order (Table 1.2), separated by spaces.
     */
    public static SCHEDULE_KEYS: string = "sortingLine vacuumGripper1 conveyorBelt vacuumGripper2 multiProcessing highBay";

    /**
     * The display names of the machines, in the order of {@link #SCHEDULE_KEYS}, separated by semicolons.
     */
    public static MACHINE_NAMES: string = "SortingLine #1;VacuumGripper #1;ConveyorBelt #1;VacuumGripper #2;MultiProcessingwithOven #1;HighBay #1";

    /**
     * How far after its start a schedule is shown in the calendar, in years (CALENDAR_HORIZON).
     */
    public static CALENDAR_HORIZON_YEARS: number = 2;
}
DtpsUiConstants["__class"] = "gui.logic.DtpsUiConstants";



