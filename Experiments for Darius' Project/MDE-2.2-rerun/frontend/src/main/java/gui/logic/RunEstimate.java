/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/**
 * The estimated duration of a configured run (SIM-2, MOD-9). The inputs are the entries of the form.
 * Times are computed in {@code double}, so that no count overflows. JSweet-safe.
 */
public class RunEstimate {

  /** An estimated real time above this is flagged, ms. */
  public static final double LONG_RUN_MS = 600000;

  /** The slot keys in line order, and for each the plant time and transitions of one cycle (Table 4.1). */
  public static final String[] SLOT_KEYS = {"sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2",
      "multiProcessing", "highBay"};
  public static final int[] CYCLES_MS = {4000, 7000, 4000, 7000, 12000, 10000};
  public static final int[] TRANSITIONS = {4, 6, 3, 6, 9, 8};

  /**
   * The estimated plant time in ms, or -1 if there is none: no machine selected in a partial run, no
   * workpiece, or an entry it cannot be computed from.
   *
   * @param machineKeys the selected slot keys, comma-separated; ignored for a full run
   */
  public static double plantMs(boolean partial, String machineKeys, String order, String red, String blue,
      String errorChance, String recoveryTime) {
    int reds = RunForm.wholeNumber(red);
    int blues = RunForm.wholeNumber(blue);
    int chance = RunForm.wholeNumber(errorChance);
    int recovery = RunForm.wholeNumber(recoveryTime);
    if (reds < 0 || blues < 0 || reds == 0 && blues == 0 || chance < 0 || chance > 100 || recovery < 0) {
      return -1;
    }
    int cycle = 0;
    int transitions = 0;
    int allCycles = 0;
    int allTransitions = 0;
    boolean sorting = !partial;
    String listed = "," + machineKeys + ",";
    for (int i = 0; i < SLOT_KEYS.length; i++) {
      allCycles += CYCLES_MS[i];
      allTransitions += TRANSITIONS[i];
      if (partial && listed.indexOf("," + SLOT_KEYS[i] + ",") >= 0) {
        // on equal cycles the slot earlier in the line stays, so the sorting line wins its tie
        if (CYCLES_MS[i] > cycle) {
          cycle = CYCLES_MS[i];
          transitions = TRANSITIONS[i];
        }
        sorting = sorting || i == 0;
      }
    }
    if (!partial) {
      cycle = allCycles;
      transitions = allTransitions;
    }
    if (cycle == 0) {
      return -1;
    }
    double workpieces = (double) reds + blues;
    double plant = workpieces * cycle;
    if (sorting) {
      double swaps = "RANDOM".equals(order) ? Math.floor(workpieces / 2) + 1 : reds > 0 && blues > 0 ? 2 : 1;
      plant += UiConstants.TOOL_SWAP_MS * swaps;
    }
    // chance in % and recovery time in s: errors &times; ms is the product times ten
    return plant + workpieces * transitions * chance * recovery * 10;
  }

  /** The plant time of the form's entries in ms, or -1 if there is none. */
  public static double plantMs(String mode, boolean sortingLine, boolean vacuumGripper1, boolean conveyorBelt,
      boolean vacuumGripper2, boolean multiProcessing, boolean highBay, String order, String errorChance,
      String recoveryTime, String red, String blue) {
    return plantMs(RunForm.PARTIAL.equals(mode), RunForm.machineKeys(sortingLine, vacuumGripper1, conveyorBelt,
        vacuumGripper2, multiProcessing, highBay), order, red, blue, errorChance, recoveryTime);
  }

  /** Plant time and real time of an estimate, or the empty text if there is none. */
  public static String text(double plantMs, String speed) {
    int modifier = RunForm.wholeNumber(speed);
    if (plantMs < 0 || modifier < 1) {
      return "";
    }
    return "Estimated plant time " + seconds(plantMs) + ", real time " + seconds(plantMs / modifier);
  }

  /** Whether the estimated real time is to be flagged. */
  public static boolean isLong(double plantMs, String speed) {
    int modifier = RunForm.wholeNumber(speed);
    return plantMs >= 0 && modifier >= 1 && plantMs / modifier > LONG_RUN_MS;
  }

  /** A time in ms as seconds, rounded half up to one decimal, which is left out if it is 0. */
  public static String seconds(double milliseconds) {
    double tenths = Math.floor(milliseconds / 100 + 0.5);
    double whole = Math.floor(tenths / 10);
    int rest = (int) (tenths - whole * 10);
    return (long) whole + (rest == 0 ? "" : "." + rest) + " s";
  }
}
