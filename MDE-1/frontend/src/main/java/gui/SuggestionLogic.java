package gui;

/**
 * Names and texts of the parameter suggestions (SRS OPT-1, OPT-2, OPT-4, OPT-5). Plain Java that
 * is transpiled for the browser. Only Java code calls the static methods; the .gui files go
 * through instance helpers of the HWC classes.
 */
public final class SuggestionLogic {

  /** The goals in the order of the model enum {@code Goal}. */
  public static final String MAX_PACKAGES = "MAX_PACKAGES_PER_HOUR";
  public static final String MIN_ENERGY_HOUR = "MIN_ENERGY_PER_HOUR";
  public static final String MIN_ENERGY_PACKAGE = "MIN_ENERGY_PER_PACKAGE";

  /** The parameters in the order of the table: g, then the six machines in process order. */
  private static final String[] NAMES = {"g", "m SortingLine01", "m VacuumGripper02",
      "m ConveyorBelt01", "m VacuumGripper01", "m MultiProcessing01", "m HighBay01"};

  private SuggestionLogic() {
  }

  /** The name of the parameter at the position (0 = g, 1 to 6 = the machines). */
  public static String parameterName(int position) {
    return NAMES[position];
  }

  /** The number of parameters (g and the six multipliers). */
  public static int parameterCount() {
    return NAMES.length;
  }

  /** The position of a parameter name, or -1. */
  public static int positionOf(String name) {
    for (int i = 0; i < NAMES.length; i++) {
      if (NAMES[i].equals(name)) {
        return i;
      }
    }
    return -1;
  }

  /** The label of a goal. */
  public static String goalLabel(String goal) {
    if (MAX_PACKAGES.equals(goal)) {
      return "Most packages per hour";
    }
    if (MIN_ENERGY_HOUR.equals(goal)) {
      return "Least energy per hour";
    }
    if (MIN_ENERGY_PACKAGE.equals(goal)) {
      return "Least energy per package";
    }
    return "";
  }

  /** The text above the table, naming the goal that is shown. */
  public static String goalInfo(String goal) {
    return "Suggestion for the goal: " + goalLabel(goal);
  }

  /**
   * The eleven values of the Simulation form for a suggestion, as the texts of the inputs: days,
   * hours, minutes, speed multiplier, g and the six multipliers in process order.
   */
  public static String[] formStrings(int days, int hours, int minutes, int speed, double g,
      double[] multipliers) {
    String[] values = new String[11];
    values[0] = "" + days;
    values[1] = "" + hours;
    values[2] = "" + minutes;
    values[3] = "" + speed;
    values[4] = RunListLogic.decimals(g, 1);
    for (int i = 0; i < 6; i++) {
      values[5 + i] = RunListLogic.decimals(multipliers[i], 1);
    }
    return values;
  }
}
