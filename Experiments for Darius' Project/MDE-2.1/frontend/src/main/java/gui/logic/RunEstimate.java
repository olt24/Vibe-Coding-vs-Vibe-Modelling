/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/**
 * The estimated plant time and real time of a run configuration (SRS SIM-2, MOD-9, Table 4.1).
 * Plant time = workpieces N × cycle + 500 ms × swaps (if the sorting line takes part) + N ×
 * transitions × error chance × recovery time. Plain Java that also runs in the browser. The sums are
 * in {@code double}: exact for every realistic value (below 2^53 ms), without overflow for the
 * extreme ones the form still allows.
 */
public class RunEstimate {

  /** The cycle of each slot in plant ms, in the line order of {@link SimulationForm#SLOT_KEYS} (Table 4.1); a test compares it with the backend's. */
  public static final long[] CYCLE_MS = {4000, 7000, 4000, 7000, 12000, 10000};

  /** The transitions of each slot's process in the same order. */
  public static final int[] TRANSITIONS = {4, 6, 3, 6, 9, 8};

  /** The cycle of a full run: the six cycles together. */
  public static final long FULL_CYCLE_MS = 44000;

  /** The transitions of a full run. */
  public static final int FULL_TRANSITIONS = 36;

  /** The sorting line's delay for a colour change (SRS TOOL_SWAP_MS). */
  public static final long TOOL_SWAP_MS = 500;

  /** Where a view that has no estimate finds it. */
  public static final int PLANT = 0;
  public static final int REAL = 1;
  public static final int LONG_FLAG = 2;

  /**
   * The estimate as {plant ms, real ms, 1 if the real time is above 10 min else 0}, or an empty array
   * if there is none: no workpiece, a partial run without a machine, or an entry the estimate needs
   * that is not valid (the error chance a whole percent from 0 to 100, the recovery time whole
   * seconds, the speed a preset, the order one of the two).
   */
  public static double[] estimate(boolean fullRun, boolean[] chosen, String speed, String errorChance,
                                  String recoverySec, String red, String blue, String order) {
    long redCount = SimulationForm.parseWhole(red);
    long blueCount = SimulationForm.parseWhole(blue);
    long percent = SimulationForm.parseWhole(errorChance);
    long recovery = SimulationForm.parseWhole(recoverySec);
    if (redCount < 0 || blueCount < 0 || redCount > SimulationForm.MAX_VALUE || blueCount > SimulationForm.MAX_VALUE
        || redCount + blueCount < 1 || percent < 0 || percent > 100 || recovery < 0 || recovery > SimulationForm.MAX_VALUE
        || !SimulationForm.isSpeedPreset(speed)
        || (!SimulationForm.COLOR_SORTED.equals(order) && !SimulationForm.RANDOM.equals(order))) {
      return new double[0];
    }
    int slot = -1;
    if (!fullRun) {
      // the largest cycle; the earlier slot wins a tie, so the sorting line wins over the conveyor belt
      for (int i = 0; i < CYCLE_MS.length; i++) {
        if (chosen != null && i < chosen.length && chosen[i] && (slot < 0 || CYCLE_MS[i] > CYCLE_MS[slot])) {
          slot = i;
        }
      }
      if (slot < 0) {
        return new double[0];
      }
    }
    double workpieces = (double) (redCount + blueCount);
    double cycle = fullRun ? FULL_CYCLE_MS : CYCLE_MS[slot];
    double transitions = fullRun ? FULL_TRANSITIONS : TRANSITIONS[slot];
    boolean sortingLine = fullRun || (chosen != null && chosen.length > 0 && chosen[0]);
    double swaps = 0;
    if (sortingLine) {
      if (SimulationForm.RANDOM.equals(order)) {
        swaps = Math.floor(workpieces / 2) + 1;
      } else {
        swaps = redCount > 0 && blueCount > 0 ? 2 : 1;
      }
    }
    // error chance as a fraction (percent ÷ 100) times the recovery time in ms (seconds × 1000)
    double plant = workpieces * cycle + TOOL_SWAP_MS * swaps + workpieces * transitions * percent * recovery * 10;
    double speedValue = (double) SimulationForm.parseWhole(speed);
    double real = plant / speedValue;
    // real > limit exactly when plant > limit × speed
    boolean longRun = plant > UiConstants.LONG_RUN_SECONDS * 1000.0 * speedValue;
    return new double[] {plant, real, longRun ? 1 : 0};
  }

  /**
   * Seconds from milliseconds: rounded half up to two decimals, written without trailing zeros and
   * without an exponent ("89 s", "4.2 s", "0.01 s"). From 10^12 s on only "more than 1000000000000 s".
   */
  public static String secondsText(double milliseconds) {
    if (milliseconds >= 1e15) {
      return "more than 1000000000000 s";
    }
    long hundredths = (long) Math.floor(milliseconds / 10 + 0.5);
    long whole = (long) Math.floor(hundredths / 100.0);
    long fraction = hundredths - whole * 100;
    String text = "" + whole;
    if (fraction > 0) {
      String digits = (fraction < 10 ? "0" : "") + fraction;
      if (digits.endsWith("0")) {
        digits = digits.substring(0, 1);
      }
      text = text + "." + digits;
    }
    return text + " s";
  }

  /** "89 s", or empty if there is no estimate. */
  public static String plantText(double[] estimate) {
    return estimate == null || estimate.length == 0 ? "" : secondsText(estimate[PLANT]);
  }

  public static String realText(double[] estimate) {
    return estimate == null || estimate.length == 0 ? "" : secondsText(estimate[REAL]);
  }

  /** Whether the real time is above 10 minutes. */
  public static boolean isLong(double[] estimate) {
    return estimate != null && estimate.length > 0 && estimate[LONG_FLAG] == 1;
  }
}
