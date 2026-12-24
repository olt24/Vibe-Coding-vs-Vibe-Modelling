package gui.logic;

import java.util.ArrayList;
import java.util.List;

/**
 * The configuration file of a run (SRS SIM-8 and SIM-9, PLAN.md "JSON and CSV", I-22 and I-23). Plain Java
 * that JSweet can transpile; only {@link #members(String)} is the browser's JSON parser.
 */
public class RunConfigFile {

  /** What reading a file gave: either a problem, or the values of the run to start. */
  public static class Content {
    /** Why no run can be started from the file, or an empty text. */
    public String problem = "";
    /** The values of the run; only without a problem. */
    public RunForm form = new RunForm();
  }

  private static final String FORBIDDEN_IN_NAMES = "\\/:*?\"<>|";
  private static final String HEX = "0123456789abcdef";
  private static final long MAXIMUM = 2147483647L;

  /** The first entry of {@link #members(String)} for a text that is a JSON object. */
  public static final String OBJECT = "object";

  private static final String TEXT = "string";
  private static final String NUMBER = "number";
  private static final String TRUTH = "boolean";
  private static final String NOTHING = "null";

  /** The name of the file of a run: its name, without what a file name cannot hold. */
  public static String fileName(String simulationName) {
    String name = "";
    for (int i = 0; i < simulationName.length(); i++) {
      String character = simulationName.substring(i, i + 1);
      name += FORBIDDEN_IN_NAMES.contains(character) ? "_" : character;
    }
    return name + ".json";
  }

  /** The slot keys of a comma-separated list. */
  public static List<String> keys(String machineKeys) {
    List<String> keys = new ArrayList<>();
    for (String part : machineKeys.split(",")) {
      if (!part.trim().isEmpty()) {
        keys.add(part.trim());
      }
    }
    return keys;
  }

  /** The text of the file for these values, with exactly the keys of Table 3.3. */
  public static String json(RunForm form) {
    return "{\n"
        + "  \"simulationName\": " + quoted(form.name) + ",\n"
        + "  \"simulationSpeed\": " + form.speed + ",\n"
        + "  \"allMachines\": " + form.isFullRun() + ",\n"
        + "  \"machineKeys\": " + quoted(form.machineKeys()) + ",\n"
        + "  \"errorChancePercent\": " + form.errorChance + ",\n"
        + "  \"nonRecoverableErrorChancePercent\": " + form.nonRecoverableShare + ",\n"
        + "  \"maxRetriesPerPackage\": " + form.retries + ",\n"
        + "  \"errorRecoveryTimeSec\": " + form.recoveryTime + ",\n"
        + "  \"redPackagesCount\": " + form.redCount + ",\n"
        + "  \"bluePackagesCount\": " + form.blueCount + ",\n"
        + "  \"packageOrder\": " + quoted(form.packageOrder) + ",\n"
        + "  \"randomSeed\": " + form.seed + ",\n"
        + "  \"verboseLog\": " + form.verboseLog + "\n"
        + "}\n";
  }

  /**
   * Reads a file: missing keys, also those with null, take their defaults, unknown ones are ignored, and
   * everything else must fit. The checks made before a run is created apply as well (SIM-1).
   */
  public Content read(String text) {
    Content content = new Content();
    List<String> members = members(text);
    if (members.isEmpty()) {
      content.problem = "The file is not a JSON object";
      return content;
    }
    RunForm form = content.form;
    form.anySpeed = true;
    form.name = text(content, members, "simulationName", "");
    form.speed = number(content, members, "simulationSpeed", "0", 1, MAXIMUM);
    boolean allMachines = truth(content, members, "allMachines");
    form.mode = allMachines ? RunForm.FULL_RUN : RunForm.PARTIAL_RUN;
    form.selectedKeys = keys(text(content, members, "machineKeys", ""));
    // an error chance above 100 % is named by the checks of the form
    form.errorChance = number(content, members, "errorChancePercent", "0", 0, MAXIMUM);
    form.nonRecoverableShare = number(content, members, "nonRecoverableErrorChancePercent", "0", 0, 100);
    form.retries = number(content, members, "maxRetriesPerPackage", "2", 0, MAXIMUM);
    form.recoveryTime = number(content, members, "errorRecoveryTimeSec", "0", 0, MAXIMUM);
    form.redCount = number(content, members, "redPackagesCount", "1", 0, DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR);
    form.blueCount = number(content, members, "bluePackagesCount", "1", 0, DtpsUiConstants.MAX_WORKPIECES_PER_COLOUR);
    form.packageOrder = text(content, members, "packageOrder", RunForm.COLOR_SORTED);
    form.seed = number(content, members, "randomSeed", "0", 0, MAXIMUM);
    form.verboseLog = truth(content, members, "verboseLog");
    if (!RunForm.COLOR_SORTED.equals(form.packageOrder) && !RunForm.RANDOM.equals(form.packageOrder)) {
      note(content, "packageOrder must be COLOR_SORTED or RANDOM");
    }
    for (String key : form.selectedKeys) {
      if (!RunForm.slotKeys().contains(key)) {
        note(content, "Unknown machine '" + key + "' in machineKeys");
      }
    }
    if (content.problem.isEmpty()) {
      content.problem = form.problem();
    }
    return content;
  }

  /**
   * The members of the JSON object in the text: the entry {@link #OBJECT}, then three entries for each
   * member: key, JavaScript type of the value ("null" for null) and the value as text. An empty list if the
   * text is no JSON object; not null, which the transpiled caller would turn into an empty list anyway. The
   * body is the browser's; tests on the JVM provide one in a subclass.
   */
  @jsweet.lang.Replace("let parsed: any; try { parsed = JSON.parse(text); } catch (error) { return []; } "
      + "if (parsed === null || typeof parsed !== 'object' || Array.isArray(parsed)) { return []; } "
      + "const members: string[] = ['object']; for (const key of Object.keys(parsed)) { const value = parsed[key]; "
      + "members.push(key, value === null ? 'null' : typeof value, String(value)); } return members;")
  protected List<String> members(String text) {
    return null;
  }

  private static String text(Content content, List<String> members, String key, String missing) {
    return value(content, members, key, TEXT, missing, key + " must be text");
  }

  private static boolean truth(Content content, List<String> members, String key) {
    return "true".equals(value(content, members, key, TRUTH, "false", key + " must be true or false"));
  }

  private static String number(Content content, List<String> members, String key, String missing, long minimum,
                               long maximum) {
    String problem = key + " must be a whole number from " + minimum + " to " + maximum;
    String value = value(content, members, key, NUMBER, missing, problem);
    if (!RunForm.isUpTo(value, maximum) || (minimum > 0 && RunForm.isUpTo(value, minimum - 1))) {
      note(content, problem);
    }
    return value;
  }

  private static String value(Content content, List<String> members, String key, String type, String missing,
                              String problem) {
    // the members follow the mark of an object
    for (int i = 1; i + 2 < members.size(); i += 3) {
      if (members.get(i).equals(key) && !NOTHING.equals(members.get(i + 1))) {
        if (!type.equals(members.get(i + 1))) {
          note(content, problem);
          return missing;
        }
        return members.get(i + 2);
      }
    }
    return missing;
  }

  /** Keeps the first problem found. */
  private static void note(Content content, String problem) {
    if (content.problem.isEmpty()) {
      content.problem = problem;
    }
  }

  private static String quoted(String text) {
    String escaped = "";
    for (int i = 0; i < text.length(); i++) {
      String character = text.substring(i, i + 1);
      int code = text.codePointAt(i);
      if ("\"".equals(character) || "\\".equals(character)) {
        escaped += "\\" + character;
      } else if (code < 32) {
        escaped += "\\u00" + HEX.substring(code / 16, code / 16 + 1) + HEX.substring(code % 16, code % 16 + 1);
      } else {
        escaped += character;
      }
    }
    return "\"" + escaped + "\"";
  }
}
