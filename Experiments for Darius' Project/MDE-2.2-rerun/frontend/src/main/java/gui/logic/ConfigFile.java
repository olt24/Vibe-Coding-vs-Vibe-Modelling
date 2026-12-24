/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/** The JSON file in which a run's configuration is exported (SIM-8, I-22). JSweet-safe. */
public class ConfigFile {

  /** Characters that a file name must not contain. */
  private static final String FORBIDDEN = "\\/:*?\"<>|";
  private static final String HEX = "0123456789abcdef";

  /** {@code <simulationName>.json} with every forbidden character replaced by an underscore. */
  public static String fileName(String simulationName) {
    StringBuilder name = new StringBuilder();
    for (int i = 0; i < simulationName.length(); i++) {
      String character = simulationName.substring(i, i + 1);
      name.append(FORBIDDEN.indexOf(character) >= 0 ? "_" : character);
    }
    return name + ".json";
  }

  /** The configuration as a JSON object holding exactly the keys of Table 3.3. */
  public static String json(String simulationName, int simulationSpeed, boolean allMachines, String machineKeys,
      double errorChance, double nonRecoverableErrorChance, int maxRetriesPerPackage, long errorRecoveryTimeMs,
      int redPackagesCount, int bluePackagesCount, String packageOrder, int randomSeed, boolean verboseLog) {
    return "{\n"
        + member("simulationName", quoted(simulationName))
        + member("simulationSpeed", "" + simulationSpeed)
        + member("allMachines", "" + allMachines)
        + member("machineKeys", quoted(machineKeys))
        + member("errorChancePercent", "" + percent(errorChance))
        + member("nonRecoverableErrorChancePercent", "" + percent(nonRecoverableErrorChance))
        + member("maxRetriesPerPackage", "" + maxRetriesPerPackage)
        + member("errorRecoveryTimeSec", "" + (int) Math.floor(errorRecoveryTimeMs / 1000.0))
        + member("redPackagesCount", "" + redPackagesCount)
        + member("bluePackagesCount", "" + bluePackagesCount)
        + member("packageOrder", quoted(packageOrder))
        + member("randomSeed", "" + randomSeed)
        + "  \"verboseLog\": " + verboseLog + "\n}\n";
  }

  /** A text as a JSON string. */
  public static String quoted(String text) {
    StringBuilder out = new StringBuilder("\"");
    for (int i = 0; i < text.length(); i++) {
      char c = text.charAt(i);
      if (c == '"') {
        out.append("\\\"");
      } else if (c == '\\') {
        out.append("\\\\");
      } else if (c == '\n') {
        out.append("\\n");
      } else if (c == '\r') {
        out.append("\\r");
      } else if (c == '\t') {
        out.append("\\t");
      } else if (c < ' ') {
        int code = (int) c;
        out.append("\\u00").append(HEX.substring(code / 16, code / 16 + 1))
            .append(HEX.substring(code % 16, code % 16 + 1));
      } else {
        out.append(text.substring(i, i + 1));
      }
    }
    return out.append("\"").toString();
  }

  private static String member(String key, String value) {
    return "  \"" + key + "\": " + value + ",\n";
  }

  private static int percent(double chance) {
    return (int) Math.round(chance * 100);
  }
}
