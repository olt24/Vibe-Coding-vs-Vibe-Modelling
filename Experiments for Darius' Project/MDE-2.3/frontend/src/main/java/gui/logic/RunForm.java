package gui.logic;

import dtps.commands.StartSimulation;

import java.util.ArrayList;
import java.util.List;

/**
 * The values of the new-run form as the user states them (SRS Table 3.3) and the checks made before a run is
 * created (SIM-1, interpretation I-24). Plain Java that JSweet can transpile, testable on the JVM.
 */
public class RunForm {

  public static final String FULL_RUN = "full";
  public static final String PARTIAL_RUN = "partial";
  public static final String COLOR_SORTED = "COLOR_SORTED";
  public static final String RANDOM = "RANDOM";

  /** The largest whole number a field takes, also the largest seed (interpretation I-21). */
  static final long MAXIMUM = 2147483647L;
  private static final String DIGITS = "0123456789";

  public String name = "";
  public String speed = "1";
  public String mode = PARTIAL_RUN;
  /** The selected slot keys, in any order. */
  public List<String> selectedKeys = new ArrayList<>();
  public String errorChance = "0";
  public String nonRecoverableShare = "0";
  public String retries = "2";
  public String recoveryTime = "10";
  public String redCount = "1";
  public String blueCount = "1";
  public String packageOrder = COLOR_SORTED;
  public String seed = "0";
  public boolean verboseLog;
  /** Whether any whole speed from 1 is accepted, as for a file (interpretation I-23), not only a preset. */
  public boolean anySpeed;

  /** The proposed name of the next run when there are this many runs. */
  public static String defaultName(int numberOfRuns) {
    return "Simulation " + (numberOfRuns + 1);
  }

  public static List<String> speedPresets() {
    return words(DtpsUiConstants.SPEED_PRESETS);
  }

  public static List<String> slotKeys() {
    return words(DtpsUiConstants.SLOT_KEYS);
  }

  public boolean isFullRun() {
    return FULL_RUN.equals(mode);
  }

  /** Why no run may be created from these values: the first problem found, or an empty text. */
  public String problem() {
    if (name == null || name.trim().isEmpty()) {
      return "The name is blank";
    }
    if (anySpeed ? number(speed) < 1 || number(speed) > MAXIMUM : !speedPresets().contains(speed)) {
      return "Speed must be one of the offered values";
    }
    if (number(errorChance) < 0) {
      return "Error chance must be a whole number from 0 to 100";
    }
    if (!isUpTo(nonRecoverableShare, 100)) {
      return "Non-recoverable share must be a whole number from 0 to 100";
    }
    if (!isUpTo(retries, MAXIMUM)) {
      return rangeMessage("Retries per workpiece", MAXIMUM);
    }
    if (!isUpTo(recoveryTime, MAXIMUM)) {
      return rangeMessage("Recovery time", MAXIMUM);
    }
    if (!isUpTo(redCount, DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR)) {
      return rangeMessage("Red workpieces", DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR);
    }
    if (!isUpTo(blueCount, DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR)) {
      return rangeMessage("Blue workpieces", DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR);
    }
    if (!COLOR_SORTED.equals(packageOrder) && !RANDOM.equals(packageOrder)) {
      return "Order must be COLOR_SORTED or RANDOM";
    }
    if (!isUpTo(seed, MAXIMUM)) {
      return rangeMessage("Seed", MAXIMUM);
    }
    if (number(errorChance) > 100) {
      return "The error chance is above 100 %";
    }
    if (number(redCount) == 0 && number(blueCount) == 0) {
      return "There is no workpiece";
    }
    if (!isFullRun() && machineKeys().isEmpty()) {
      return "No machine is selected for the partial run";
    }
    return "";
  }

  /** The selected slot keys of a partial run in line order, comma-separated; empty for a full run. */
  public String machineKeys() {
    String keys = "";
    if (isFullRun()) {
      return keys;
    }
    for (String key : slotKeys()) {
      if (selectedKeys.contains(key)) {
        keys = keys.isEmpty() ? key : keys + "," + key;
      }
    }
    return keys;
  }

  /** The value of a field that passed {@link #problem()}. */
  public static int intValue(String text) {
    return (int) number(text);
  }

  /** The whole number a field holds, anything beyond the maximum as maximum + 1; -1 if it holds none. */
  private static long number(String text) {
    String digits = text == null ? "" : text.trim();
    if (digits.isEmpty()) {
      return -1;
    }
    long value = 0;
    for (int i = 0; i < digits.length(); i++) {
      int digit = DIGITS.indexOf(digits.substring(i, i + 1));
      if (digit < 0) {
        return -1;
      }
      value = value * 10 + digit;
      if (value > MAXIMUM) {
        value = MAXIMUM + 1;
      }
    }
    return value;
  }

  /** Whether a field holds a whole number from 0 to the maximum. */
  static boolean isUpTo(String text, long maximum) {
    long value = number(text);
    return value >= 0 && value <= maximum;
  }

  private static String rangeMessage(String field, long maximum) {
    return field + " must be a whole number from 0 to " + maximum;
  }

  /** The command that starts a run from values that passed {@link #problem()}. */
  public StartSimulation startCommand() {
    return new StartSimulation(name, intValue(speed), isFullRun(), machineKeys(), intValue(errorChance),
        intValue(nonRecoverableShare), intValue(retries), intValue(recoveryTime), intValue(redCount),
        intValue(blueCount), packageOrder, intValue(seed), verboseLog);
  }

  private static List<String> words(String text) {
    List<String> words = new ArrayList<>();
    for (String word : text.split(" ")) {
      words.add(word);
    }
    return words;
  }
}
