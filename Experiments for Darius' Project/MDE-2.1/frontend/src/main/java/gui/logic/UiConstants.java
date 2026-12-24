/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/** The constants the UI uses, those of SRS Table 1.3 under their SRS names. */
public class UiConstants {

  /** Entries in the dashboard's machine preview (MON-1) and in each schedule list. */
  public static final int PREVIEW_COUNT = 3;

  /** Spacing of the candidate maintenance slots in minutes (SRS SUGGESTION_STEP, SCH-6). */
  public static final int SUGGESTION_STEP = 15;

  /** Extra depletion in percentage points the alternative slot may have (SRS SUBOPTIMAL_DEPLETION_GAP, SCH-6). */
  public static final int SUBOPTIMAL_DEPLETION_GAP = 10;

  /** A real-time estimate above this many seconds is flagged as long (10 min, SIM-2). */
  public static final long LONG_RUN_SECONDS = 600;

  /** Most lines of an action log a view renders (PER-5), including a line "n lines skipped". */
  public static final int MAX_LOG_LINES = 400;

  /** Lowest health score of the band shown as good (MON-1). */
  public static final int HEALTH_GOOD_FROM = 80;

  /** Lowest health score of the band shown as fair (MON-1); below it the score is poor. */
  public static final int HEALTH_FAIR_FROM = 50;
}
