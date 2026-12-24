/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/** Constants of SRS Table 1.3 that the UI uses. JSweet-safe. */
public class UiConstants {

  /** Entries in the dashboard's machine preview and in each schedule list. */
  public static final int PREVIEW_COUNT = 3;

  /** Lines of a slot's action log a view renders at most. */
  public static final int MAX_LOG_LINES = 400;

  /** Spacing of candidate maintenance slots, min. */
  public static final int SUGGESTION_STEP = 15;

  /** Extra depletion allowed for the alternative slot, percentage points. */
  public static final int SUBOPTIMAL_DEPLETION_GAP = 10;

  /** Extra plant time of a colour change on the sorting line, ms. */
  public static final int TOOL_SWAP_MS = 500;

  /** Speed modifiers the user can choose. */
  public static final int[] SPEED_PRESETS = {1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000};
}
