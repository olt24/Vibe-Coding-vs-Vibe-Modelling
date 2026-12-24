/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/**
 * Reads an imported configuration file and checks it (SIM-9, SIM-1, I-23). Parsing is done by the
 * browser; on the JVM a subclass has to provide {@link #readEntries}. JSweet-safe.
 */
public class ConfigReader {

  private static final String MISSING = "null";
  private static final double MAX_WHOLE = 2147483647.0;
  private static final String[] SLOT_KEYS = {"sortingLine", "vacuumGripper-1", "conveyorBelt", "vacuumGripper-2",
      "multiProcessing", "highBay"};

  /** The members of the object being read. */
  private String[] entries;
  private String problem;

  /**
   * The members of a JSON object as key, JSON type ({@code string}, {@code number}, {@code boolean},
   * {@code null} or {@code object}) and value as text, one after the other; null if the text is not
   * a JSON object.
   */
  @jsweet.lang.Replace("let value; try { value = JSON.parse(text); } catch (e) { return null; } "
      + "if (value === null || typeof value !== 'object' || Array.isArray(value)) { return null; } "
      + "const entries = []; for (const key of Object.keys(value)) { const member = value[key]; "
      + "entries.push(key, member === null ? 'null' : typeof member, String(member)); } return entries;")
  public String[] readEntries(String text) {
    return null;
  }

  public ImportedConfig read(String text) {
    ImportedConfig config = new ImportedConfig();
    entries = readEntries(text);
    if (entries == null) {
      config.problem = "The file does not hold a JSON object.";
      return config;
    }
    problem = "";
    config.simulationName = text("simulationName", config.simulationName);
    if (config.simulationName.trim().length() == 0) {
      report("simulationName is missing or blank.");
    }
    config.simulationSpeed = whole("simulationSpeed", config.simulationSpeed);
    if (config.simulationSpeed < 1) {
      report("simulationSpeed must be 1 or more.");
    }
    config.allMachines = flag("allMachines", config.allMachines);
    config.machineKeys = machineKeys(text("machineKeys", ""), config.allMachines);
    config.errorChancePercent = percent("errorChancePercent", config.errorChancePercent);
    config.nonRecoverableErrorChancePercent =
        percent("nonRecoverableErrorChancePercent", config.nonRecoverableErrorChancePercent);
    config.maxRetriesPerPackage = whole("maxRetriesPerPackage", config.maxRetriesPerPackage);
    config.errorRecoveryTimeSec = whole("errorRecoveryTimeSec", config.errorRecoveryTimeSec);
    config.redPackagesCount = whole("redPackagesCount", config.redPackagesCount);
    config.bluePackagesCount = whole("bluePackagesCount", config.bluePackagesCount);
    if (config.redPackagesCount == 0 && config.bluePackagesCount == 0) {
      report("There is no workpiece: redPackagesCount and bluePackagesCount are 0.");
    }
    if ((double) config.redPackagesCount + config.bluePackagesCount > MAX_WHOLE) {
      report("There are too many workpieces.");
    }
    config.packageOrder = text("packageOrder", config.packageOrder);
    if (!"COLOR_SORTED".equals(config.packageOrder) && !"RANDOM".equals(config.packageOrder)) {
      report("packageOrder must be COLOR_SORTED or RANDOM.");
    }
    config.randomSeed = whole("randomSeed", config.randomSeed);
    config.verboseLog = flag("verboseLog", config.verboseLog);
    config.problem = problem;
    return config;
  }

  /** Keeps the first problem found. */
  private void report(String found) {
    if (problem.length() == 0) {
      problem = found;
    }
  }

  /** The position of a member that is present and not null, or -1. */
  private int position(String key) {
    for (int i = 0; i + 2 < entries.length; i = i + 3) {
      if (entries[i].equals(key)) {
        return MISSING.equals(entries[i + 1]) ? -1 : i;
      }
    }
    return -1;
  }

  private String text(String key, String missing) {
    int at = position(key);
    if (at < 0) {
      return missing;
    }
    if (!"string".equals(entries[at + 1])) {
      report(key + " must be a text.");
      return missing;
    }
    return entries[at + 2];
  }

  private boolean flag(String key, boolean missing) {
    int at = position(key);
    if (at < 0) {
      return missing;
    }
    if (!"boolean".equals(entries[at + 1])) {
      report(key + " must be true or false.");
      return missing;
    }
    return "true".equals(entries[at + 2]);
  }

  /** A whole number from 0 to 2^31 - 1. */
  private int whole(String key, int missing) {
    int at = position(key);
    if (at < 0) {
      return missing;
    }
    int value = "number".equals(entries[at + 1]) ? RunForm.wholeNumber(entries[at + 2]) : -1;
    if (value < 0) {
      report(key + " must be a whole number from 0 to 2147483647.");
      return missing;
    }
    return value;
  }

  private int percent(String key, int missing) {
    int value = whole(key, missing);
    if (value > 100) {
      report(key + " must not be above 100 %.");
    }
    return value;
  }

  /** Checks the slot keys; a full run takes none. */
  private String machineKeys(String listed, boolean allMachines) {
    String keys = "";
    if (listed.trim().length() > 0) {
      String[] parts = listed.split(",");
      for (int i = 0; i < parts.length; i++) {
        String key = parts[i].trim();
        if (!isSlotKey(key)) {
          report("machineKeys names the unknown machine '" + key + "'.");
        }
        keys = keys.length() == 0 ? key : keys + "," + key;
      }
    }
    if (!allMachines && keys.length() == 0) {
      report("A partial run needs at least one machine in machineKeys.");
    }
    return allMachines ? "" : keys;
  }

  private static boolean isSlotKey(String key) {
    for (int i = 0; i < SLOT_KEYS.length; i++) {
      if (SLOT_KEYS[i].equals(key)) {
        return true;
      }
    }
    return false;
  }
}
