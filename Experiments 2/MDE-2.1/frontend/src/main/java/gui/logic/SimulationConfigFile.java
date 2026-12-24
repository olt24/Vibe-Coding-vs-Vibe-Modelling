/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.SimConfig;
import dtps.Simulation;

import java.util.ArrayList;
import java.util.List;

/**
 * The configuration file of a run (SRS SIM-8, SIM-9; Interpretations I-22 and I-23): the text
 * an export writes and the reading of a file that starts a run. Plain Java that also runs in
 * the browser. A file's text is parsed by the browser's JSON.parse ({@link JsonFlat}); this
 * class works on its result, a flat list of triples (key, kind, text) with the kinds
 * {@code s} text, {@code n} number, {@code b} true or false, {@code null} and {@code o} for
 * an array or an object.
 */
public class SimulationConfigFile {

  /** The keys of SRS Table 3.3, in the order of the table. */
  public static final String[] KEYS = {
      "simulationName", "simulationSpeed", "allMachines", "machineKeys", "errorChancePercent",
      "nonRecoverableErrorChancePercent", "maxRetriesPerPackage", "errorRecoveryTimeSec", "redPackagesCount",
      "bluePackagesCount", "packageOrder", "randomSeed", "verboseLog"};

  /** A text that is longer cannot be a configuration; it is refused without being read. */
  public static final int MAX_FILE_LENGTH = 100000;

  private static final String FORBIDDEN_IN_FILE_NAMES = "\\/:*?\"<>|";

  // ---- export

  /** The file name of an export: the run's name with each of {@code \ / : * ? " < > |} replaced by _. */
  public static String fileName(Simulation run) {
    String name = run == null || run.getName() == null ? "" : run.getName();
    String safe = "";
    for (int i = 0; i < name.length(); i++) {
      String c = name.substring(i, i + 1);
      safe = safe + (FORBIDDEN_IN_FILE_NAMES.indexOf(c) >= 0 ? "_" : c);
    }
    return safe + ".json";
  }

  /**
   * The configuration of a run as the text of the file: the 13 keys in order, the values of the
   * run (chances as whole percentages, the recovery time in seconds, the seed that was used).
   */
  public static String exportText(Simulation run) {
    if (run == null || !run.getConfigGem().isPresent()) {
      return "";
    }
    SimConfig config = run.getConfig();
    String text = "{\n";
    text = text + line(KEYS[0], quote(run.getName()), false);
    text = text + line(KEYS[1], "" + config.getSpeedModifier(), false);
    text = text + line(KEYS[2], "" + run.isFullSimulation(), false);
    text = text + line(KEYS[3], quote(run.getMachineKeys()), false);
    text = text + line(KEYS[4], "" + Math.round(config.getErrorChance() * 100), false);
    text = text + line(KEYS[5], "" + Math.round(config.getNonRecoverableErrorChance() * 100), false);
    text = text + line(KEYS[6], "" + config.getMaxRetriesPerPackage(), false);
    text = text + line(KEYS[7], "" + (int) (config.getErrorRecoveryTimeMs() / 1000), false);
    text = text + line(KEYS[8], "" + config.getRedPackagesCount(), false);
    text = text + line(KEYS[9], "" + config.getBluePackagesCount(), false);
    text = text + line(KEYS[10], quote("" + config.getPackageOrder().name()), false);
    text = text + line(KEYS[11], "" + config.getRandomSeed(), false);
    text = text + line(KEYS[12], "" + config.isVerboseLog(), true);
    return text + "}\n";
  }

  private static String line(String key, String value, boolean last) {
    return "  \"" + key + "\": " + value + (last ? "\n" : ",\n");
  }

  /**
   * A text as a JSON string. Backslash, quote, tab, line feed and carriage return are escaped;
   * any other control character becomes a space, so that the file is valid JSON for any name.
   */
  static String quote(String text) {
    String safe = text == null ? "" : text;
    String quoted = "\"";
    for (int i = 0; i < safe.length(); i++) {
      String c = safe.substring(i, i + 1);
      if (c.equals("\\")) {
        quoted = quoted + "\\\\";
      } else if (c.equals("\"")) {
        quoted = quoted + "\\\"";
      } else if (c.equals("\n")) {
        quoted = quoted + "\\n";
      } else if (c.equals("\r")) {
        quoted = quoted + "\\r";
      } else if (c.equals("\t")) {
        quoted = quoted + "\\t";
      } else if (c.compareTo(" ") < 0) {
        quoted = quoted + " ";
      } else {
        quoted = quoted + c;
      }
    }
    return quoted + "\"";
  }

  // ---- import

  /**
   * Reads a parsed file. {@code flat} is null when the text is not a JSON object. A missing or
   * null key takes its default, a key that is not among the 13 is ignored, and anything that no
   * run can have is a message; the first message of a key names it.
   */
  public static ImportedConfig read(String[] flat) {
    ImportedConfig config = new ImportedConfig();
    if (flat == null) {
      config.messages.add("The file is not a JSON object.");
      return config;
    }
    List<String> messages = config.messages;

    String name = text(flat, KEYS[0], messages);
    config.simulationName = name == null ? "" : name;
    if (name != null && name.trim().length() == 0 || name == null && !present(flat, KEYS[0])) {
      messages.add("The name is blank.");
    }

    long speed = whole(flat, KEYS[1], 0, 1, SimulationForm.MAX_VALUE, "a whole number of at least 1", messages);
    config.simulationSpeed = (int) speed;

    boolean all = flag(flat, KEYS[2], messages);
    config.allMachines = all;
    String keys = text(flat, KEYS[3], messages);
    config.machineKeys = all ? "" : machineKeys(keys == null ? "" : keys, messages);

    config.errorChancePercent = (int) percent(flat, KEYS[4], messages);
    config.nonRecoverableErrorChancePercent = (int) percent(flat, KEYS[5], messages);
    config.maxRetriesPerPackage = (int) count(flat, KEYS[6], 2, messages);
    config.errorRecoveryTimeSec = (int) count(flat, KEYS[7], 0, messages);
    long red = count(flat, KEYS[8], 1, messages);
    long blue = count(flat, KEYS[9], 1, messages);
    config.redPackagesCount = (int) red;
    config.bluePackagesCount = (int) blue;
    if (red == 0 && blue == 0) {
      messages.add("No workpiece: the redPackagesCount and bluePackagesCount are both 0.");
    }

    String order = text(flat, KEYS[10], messages);
    if (order == null) {
      order = present(flat, KEYS[10]) ? "" : SimulationForm.COLOR_SORTED;
    }
    if (!order.equals(SimulationForm.COLOR_SORTED) && !order.equals(SimulationForm.RANDOM)) {
      messages.add("The " + KEYS[10] + " must be " + SimulationForm.COLOR_SORTED + " or " + SimulationForm.RANDOM
          + ".");
    }
    config.packageOrder = order;

    config.randomSeed = (int) count(flat, KEYS[11], 0, messages);
    config.verboseLog = flag(flat, KEYS[12], messages);
    return config;
  }

  /** The index of a key's triple in the flat list, or -1; a key that is null counts as missing. */
  private static int find(String[] flat, String key) {
    for (int i = 0; i + 2 < flat.length; i += 3) {
      if (flat[i].equals(key)) {
        return flat[i + 1].equals("null") ? -1 : i;
      }
    }
    return -1;
  }

  /** Whether the key is in the file with a value other than null. */
  private static boolean present(String[] flat, String key) {
    return find(flat, key) >= 0;
  }

  /** The text of a string key, or null if it is missing or not a string (the latter with a message). */
  private static String text(String[] flat, String key, List<String> messages) {
    int at = find(flat, key);
    if (at < 0) {
      return null;
    }
    if (!flat[at + 1].equals("s")) {
      messages.add("The " + key + " must be text.");
      return null;
    }
    return flat[at + 2];
  }

  private static boolean flag(String[] flat, String key, List<String> messages) {
    int at = find(flat, key);
    if (at < 0) {
      return false;
    }
    if (!flat[at + 1].equals("b")) {
      messages.add("The " + key + " must be true or false.");
      return false;
    }
    return flat[at + 2].equals("true");
  }

  /** A whole number of a key in a range; the default if missing. A message if it is not one. */
  private static long whole(String[] flat, String key, long missing, long from, long to, String wanted,
                            List<String> messages) {
    int at = find(flat, key);
    if (at < 0) {
      if (missing < from) {
        messages.add("The " + key + " must be " + wanted + ".");
      }
      return missing;
    }
    long value = flat[at + 1].equals("n") ? SimulationForm.parseWhole(flat[at + 2]) : -1;
    if (value < from || value > to) {
      messages.add("The " + key + " must be " + wanted + ".");
      return missing;
    }
    return value;
  }

  private static long count(String[] flat, String key, long missing, List<String> messages) {
    return whole(flat, key, missing, 0, SimulationForm.MAX_VALUE,
        "a whole number from 0 to " + SimulationForm.MAX_VALUE, messages);
  }

  /** A percentage; above 100 is its own message. */
  private static long percent(String[] flat, String key, List<String> messages) {
    int at = find(flat, key);
    if (at >= 0 && flat[at + 1].equals("n") && SimulationForm.parseWhole(flat[at + 2]) > 100) {
      messages.add("The " + key + " is above 100 %.");
      return 0;
    }
    return whole(flat, key, 0, 0, 100, "a whole number from 0 to 100 %", messages);
  }

  /**
   * The keys of a partial run: split on commas, each one a slot key, sent in line order and each once.
   * A message for a key that is none or when no machine is chosen.
   */
  private static String machineKeys(String keys, List<String> messages) {
    boolean[] chosen = new boolean[SimulationForm.SLOT_KEYS.length];
    String[] parts = keys.split(",");
    boolean unknown = false;
    for (String part : parts) {
      String key = part.trim();
      if (key.length() == 0) {
        continue;
      }
      int index = -1;
      for (int i = 0; i < SimulationForm.SLOT_KEYS.length; i++) {
        if (SimulationForm.SLOT_KEYS[i].equals(key)) {
          index = i;
        }
      }
      if (index < 0) {
        messages.add("Unknown machine key '" + key + "'.");
        unknown = true;
      } else {
        chosen[index] = true;
      }
    }
    String ordered = SimulationForm.machineKeys(chosen);
    if (ordered.length() == 0 && !unknown) {
      messages.add("A partial run needs at least one machine.");
    }
    return ordered;
  }

  /** A new list of the messages; used by pages that show them. */
  public static List<String> copyOf(List<String> messages) {
    return new ArrayList<>(messages);
  }
}
