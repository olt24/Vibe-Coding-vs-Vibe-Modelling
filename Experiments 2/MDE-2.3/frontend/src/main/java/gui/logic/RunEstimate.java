package gui.logic;

import java.util.ArrayList;
import java.util.List;

/**
 * The estimated duration of the run a form describes (SIM-2, MOD-9): the workpieces times the cycle, the tool
 * swaps of the sorting line and the expected recovery times. Colour surcharges are not part of it. Plain Java
 * that JSweet can transpile, testable on the JVM.
 */
public class RunEstimate {

  /** The estimate in ms of plant time. */
  public double plantMillis;
  /** The estimate in ms of real time. */
  public double realMillis;

  private RunEstimate(double plantMillis, double realMillis) {
    this.plantMillis = plantMillis;
    this.realMillis = realMillis;
  }

  /**
   * @return the estimate, or null while there is no workpiece, no machine, or a value the estimate uses is not
   *     acceptable
   */
  public static RunEstimate of(RunForm form) {
    if (!RunForm.speedPresets().contains(form.speed)
        || !RunForm.isUpTo(form.errorChance, 100)
        || !RunForm.isUpTo(form.recoveryTime, RunForm.MAXIMUM)
        || !RunForm.isUpTo(form.redCount, DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR)
        || !RunForm.isUpTo(form.blueCount, DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR)
        || !RunForm.COLOR_SORTED.equals(form.packageOrder) && !RunForm.RANDOM.equals(form.packageOrder)) {
      return null;
    }
    int red = RunForm.intValue(form.redCount);
    int blue = RunForm.intValue(form.blueCount);
    int workpieces = red + blue;
    if (workpieces == 0 || !form.isFullRun() && form.machineKeys().isEmpty()) {
      return null;
    }
    List<Integer> cycles = numbers(DtpsUiConstants.SLOT_CYCLES_MS);
    List<Integer> transitionCounts = numbers(DtpsUiConstants.SLOT_TRANSITIONS);
    List<String> keys = RunForm.slotKeys();
    // the sorting line is the first slot
    boolean sorts = form.isFullRun() || form.selectedKeys.contains(keys.get(0));
    int cycle = 0;
    int transitions = 0;
    for (int i = 0; i < keys.size(); i++) {
      if (form.isFullRun()) {
        cycle += cycles.get(i);
        transitions += transitionCounts.get(i);
      } else if (form.selectedKeys.contains(keys.get(i)) && cycles.get(i) > cycle) {
        // only a longer cycle replaces one, so that the sorting line wins a tie
        cycle = cycles.get(i);
        transitions = transitionCounts.get(i);
      }
    }
    double plant = 1.0 * workpieces * cycle;
    if (sorts) {
      plant += 1.0 * DtpsUiConstants.TOOL_SWAP_MS * swaps(form.packageOrder, red, blue);
    }
    // percent times seconds is ten times as many ms
    plant += 10.0 * workpieces * transitions * RunForm.intValue(form.errorChance)
        * RunForm.intValue(form.recoveryTime);
    return new RunEstimate(plant, plant / RunForm.intValue(form.speed));
  }

  /** The tool swaps the estimate counts for the sorting line. */
  public static int swaps(String packageOrder, int red, int blue) {
    if (RunForm.RANDOM.equals(packageOrder)) {
      return (red + blue) / 2 + 1;
    }
    return red > 0 && blue > 0 ? 2 : 1;
  }

  /** Whether the real time is one the form flags. */
  public boolean isLong() {
    return realMillis > DtpsUiConstants.LONG_RUN_MS;
  }

  public String text() {
    return "Estimate: " + seconds(plantMillis) + " plant time, " + seconds(realMillis) + " real time";
  }

  /** A duration in seconds with at most three decimals, such as {@code 4.2 s}. */
  public static String seconds(double millis) {
    double rounded = Math.floor(millis + 0.5);
    double whole = Math.floor(rounded / 1000);
    int rest = (int) (rounded - whole * 1000);
    String text = "" + (long) whole;
    if (rest > 0) {
      String decimals = ("" + (1000 + rest)).substring(1);
      while ("0".equals(decimals.substring(decimals.length() - 1))) {
        decimals = decimals.substring(0, decimals.length() - 1);
      }
      text = text + "." + decimals;
    }
    return text + " s";
  }

  private static List<Integer> numbers(String words) {
    List<Integer> numbers = new ArrayList<>();
    for (String word : words.split(" ")) {
      numbers.add(RunForm.intValue(word));
    }
    return numbers;
  }
}
