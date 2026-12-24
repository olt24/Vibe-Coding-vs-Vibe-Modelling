/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import java.util.ArrayList;
import java.util.List;

/**
 * The new-run form (SRS Table 3.3, SIM-1, SIM-3; Interpretations I-21 and I-24): its choices,
 * defaults and the check before a run is created. Plain Java that also runs in the browser;
 * the fields are handled as the texts the user entered.
 */
public class SimulationForm {

  /** The speeds a run may have (SRS SPEED_PRESETS), ascending. */
  public static final int[] SPEED_PRESETS = {1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000};

  /** The slot keys of SRS Table 1.2 in line order; a test compares them with the backend's. */
  public static final String[] SLOT_KEYS = {
      "sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2", "multiProcessing", "highBay"};

  public static final String COLOR_SORTED = "COLOR_SORTED";
  public static final String RANDOM = "RANDOM";

  /** The highest value of an int field and of the seed (I-21). */
  public static final long MAX_VALUE = 2147483647L;

  // the defaults of Table 3.3, as the texts of the fields
  public static final String DEFAULT_SPEED = "1";
  public static final String DEFAULT_ERROR_CHANCE = "0";
  public static final String DEFAULT_NON_RECOVERABLE = "0";
  public static final String DEFAULT_RETRIES = "2";
  public static final String DEFAULT_RECOVERY_SEC = "10";
  public static final String DEFAULT_RED = "1";
  public static final String DEFAULT_BLUE = "1";
  public static final String DEFAULT_ORDER = COLOR_SORTED;
  public static final String DEFAULT_SEED = "0";

  /** The default name: "Simulation n", n the number of runs plus 1. */
  public static String defaultName(int runCount) {
    return "Simulation " + (runCount + 1);
  }

  /** The speed presets as the texts of a choice. */
  public static List<String> speedTexts() {
    List<String> texts = new ArrayList<>();
    for (int speed : SPEED_PRESETS) {
      texts.add("" + speed);
    }
    return texts;
  }

  /** The keys of the chosen slots in line order, separated by commas; "" if none. */
  public static String machineKeys(boolean[] chosen) {
    String keys = "";
    for (int i = 0; i < SLOT_KEYS.length; i++) {
      if (chosen != null && i < chosen.length && chosen[i]) {
        keys = keys + (keys.length() == 0 ? "" : ",") + SLOT_KEYS[i];
      }
    }
    return keys;
  }

  /**
   * A whole number from the text of a field, or -1 if the text is not one: empty, with a sign,
   * a letter or a space inside, or more than ten digits. Surrounding spaces are ignored.
   */
  public static long parseWhole(String text) {
    String digits = text == null ? "" : text.trim();
    if (digits.length() == 0 || digits.length() > 10) {
      return -1;
    }
    long value = 0;
    for (int i = 0; i < digits.length(); i++) {
      int digit = "0123456789".indexOf(digits.substring(i, i + 1));
      if (digit < 0) {
        return -1;
      }
      value = value * 10 + digit;
    }
    return value;
  }

  /**
   * The problems of a configuration, each as a message that names it; empty if a run may be
   * created. {@code chosen} holds one choice for each of {@link #SLOT_KEYS}.
   */
  public static List<String> problems(String name, boolean fullRun, boolean[] chosen, String speed,
                                      String errorChance, String nonRecoverable, String retries,
                                      String recoverySec, String red, String blue, String order, String seed) {
    List<String> messages = new ArrayList<>();
    if (name == null || name.trim().length() == 0) {
      messages.add("The name is blank.");
    }
    percentProblem(messages, "error chance", errorChance);
    percentProblem(messages, "non-recoverable share", nonRecoverable);
    countProblem(messages, "retries per workpiece", retries, MAX_VALUE);
    countProblem(messages, "recovery time in s", recoverySec, MAX_VALUE);
    long redCount = countProblem(messages, "red workpieces", red, MAX_VALUE);
    long blueCount = countProblem(messages, "blue workpieces", blue, MAX_VALUE);
    if (redCount == 0 && blueCount == 0) {
      messages.add("No workpiece: the red and blue workpieces are both 0.");
    }
    if (!fullRun && machineKeys(chosen).length() == 0) {
      messages.add("A partial run needs at least one machine.");
    }
    countProblem(messages, "seed", seed, MAX_VALUE);
    if (!isSpeedPreset(speed)) {
      messages.add("The speed must be one of " + presetsText() + ".");
    }
    if (!COLOR_SORTED.equals(order) && !RANDOM.equals(order)) {
      messages.add("The order must be " + COLOR_SORTED + " or " + RANDOM + ".");
    }
    return messages;
  }

  private static String presetsText() {
    String text = "";
    for (int preset : SPEED_PRESETS) {
      text = text + (text.length() == 0 ? "" : ", ") + preset;
    }
    return text;
  }

  /** Whether a text is one of the speed presets. */
  public static boolean isSpeedPreset(String speed) {
    long value = parseWhole(speed);
    for (int preset : SPEED_PRESETS) {
      if (preset == value) {
        return true;
      }
    }
    return false;
  }

  /** A percentage: a whole number from 0 to 100; above 100 is its own message. */
  private static void percentProblem(List<String> messages, String field, String text) {
    long value = parseWhole(text);
    if (value < 0) {
      messages.add("The " + field + " must be a whole number from 0 to 100 %.");
    } else if (value > 100) {
      messages.add("The " + field + " is above 100 %.");
    }
  }

  /** A count: a whole number from 0 to the limit. Returns it, or -1 after a message. */
  private static long countProblem(List<String> messages, String field, String text, long limit) {
    long value = parseWhole(text);
    if (value < 0 || value > limit) {
      messages.add("The " + field + " must be a whole number from 0 to " + limit + ".");
      return -1;
    }
    return value;
  }
}
