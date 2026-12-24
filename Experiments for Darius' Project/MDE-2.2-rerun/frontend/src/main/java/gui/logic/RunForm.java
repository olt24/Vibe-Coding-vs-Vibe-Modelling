/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/** The rules of the form for a new run (Table 3.3, SIM-1). JSweet-safe. */
public class RunForm {

  public static final String PARTIAL = "partial";
  public static final String FULL = "full";

  private static final String DIGITS = "0123456789";
  private static final int MAX_DIGITS = 10;
  private static final double MAX_WHOLE = 2147483647.0;

  /** The proposed name of the next run. */
  public static String defaultName(int numberOfRuns) {
    return "Simulation " + (numberOfRuns + 1);
  }

  /** The value of a whole number from 0 to 2^31 - 1, or -1 if the text is none. */
  public static int wholeNumber(String text) {
    if (text == null) {
      return -1;
    }
    String trimmed = text.trim();
    if (trimmed.length() == 0 || trimmed.length() > MAX_DIGITS) {
      return -1;
    }
    double value = 0;
    for (int i = 0; i < trimmed.length(); i++) {
      int digit = DIGITS.indexOf(trimmed.substring(i, i + 1));
      if (digit < 0) {
        return -1;
      }
      value = value * 10 + digit;
    }
    return value > MAX_WHOLE ? -1 : (int) value;
  }

  public static boolean isSpeedPreset(int speed) {
    for (int i = 0; i < UiConstants.SPEED_PRESETS.length; i++) {
      if (UiConstants.SPEED_PRESETS[i] == speed) {
        return true;
      }
    }
    return false;
  }

  /** The chosen slot keys in line order, comma-separated. */
  public static String machineKeys(boolean sortingLine, boolean vacuumGripper1, boolean conveyorBelt,
      boolean vacuumGripper2, boolean multiProcessing, boolean highBay) {
    String keys = "";
    keys = add(keys, sortingLine, "sortingLine");
    keys = add(keys, vacuumGripper1, "vacuumGripper-1");
    keys = add(keys, conveyorBelt, "conveyorBelt");
    keys = add(keys, vacuumGripper2, "vacuumGripper-2");
    keys = add(keys, multiProcessing, "multiProcessing");
    return add(keys, highBay, "highBay");
  }

  /**
   * What keeps the configuration from starting a run, as a message for the user, or the empty text
   * if nothing does.
   */
  public static String problem(String name, String speed, boolean partial, String machineKeys, String errorChance,
      String nonRecoverableShare, String retries, String recoveryTime, String red, String blue, String seed) {
    if (name == null || name.trim().length() == 0) {
      return "Enter a name for the run.";
    }
    if (!isSpeedPreset(wholeNumber(speed))) {
      return "Speed modifier: choose a value from the list.";
    }
    if (partial && machineKeys.length() == 0) {
      return "Select at least one machine for a partial run.";
    }
    if (wholeNumber(red) < 0) {
      return "Red workpieces must be a whole number of 0 or more.";
    }
    if (wholeNumber(blue) < 0) {
      return "Blue workpieces must be a whole number of 0 or more.";
    }
    if (wholeNumber(red) == 0 && wholeNumber(blue) == 0) {
      return "There is no workpiece: add at least one red or blue one.";
    }
    if ((double) wholeNumber(red) + wholeNumber(blue) > MAX_WHOLE) {
      return "There are too many workpieces.";
    }
    int chance = wholeNumber(errorChance);
    if (chance < 0) {
      return "Error chance must be a whole number from 0 to 100 %.";
    }
    if (chance > 100) {
      return "The error chance must not be above 100 %.";
    }
    int share = wholeNumber(nonRecoverableShare);
    if (share < 0 || share > 100) {
      return "Non-recoverable share must be a whole number from 0 to 100 %.";
    }
    if (wholeNumber(retries) < 0) {
      return "Retries per workpiece must be a whole number of 0 or more.";
    }
    if (wholeNumber(recoveryTime) < 0) {
      return "Recovery time must be a whole number of seconds, 0 or more.";
    }
    if (wholeNumber(seed) < 0) {
      return "Seed must be a whole number from 0 to 2147483647.";
    }
    return "";
  }

  private static String add(String keys, boolean chosen, String key) {
    if (!chosen) {
      return keys;
    }
    return keys.length() == 0 ? key : keys + "," + key;
  }
}
