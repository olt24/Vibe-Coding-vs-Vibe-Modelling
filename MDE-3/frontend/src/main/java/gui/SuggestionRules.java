package gui;

import java.util.ArrayList;
import java.util.List;

/**
 * Texts and rows of the parameter suggestions (SRS OPT-4, OPT-5). Plain static code transpiled by
 * JSweet: no exceptions, no streams, no <code>String.format</code>. Every list it returns is new.
 */
public final class SuggestionRules {

  private static final String[] GOALS = {"Most packages per hour", "Least energy per hour",
      "Least energy per package"};

  private static final String[] MACHINES = SimulationFormRules.MACHINES;

  private SuggestionRules() {
  }

  /** The number of goals; the suggestions come in this order. */
  public static int goalCount() {
    return GOALS.length;
  }

  /** The label of a goal; the first goal for an index outside the range. */
  public static String goalLabel(int index) {
    return index >= 0 && index < GOALS.length ? GOALS[index] : GOALS[0];
  }

  /** The head of the suggestion table. */
  public static List<String> header() {
    List<String> head = new ArrayList<String>();
    head.add("Parameter");
    head.add("Current value");
    head.add("Suggested value");
    return head;
  }

  /**
   * The table rows: name, current value, suggested value for g and for each machine multiplier
   * that is not fixed, g first, then the machines in process order.
   *
   * @param fixM six flags in process order
   */
  public static List<List<String>> rows(boolean fixG, boolean[] fixM, double currentG,
      List<Double> currentM, double suggestedG, List<Double> suggestedM) {
    List<List<String>> rows = new ArrayList<List<String>>();
    if (!fixG) {
      rows.add(row("Package generation interval g", currentG, suggestedG));
    }
    for (int i = 0; i < MACHINES.length; i++) {
      if (!fixM[i]) {
        rows.add(row(MACHINES[i] + " multiplier m", currentM.get(i).doubleValue(),
            suggestedM.get(i).doubleValue()));
      }
    }
    return rows;
  }

  private static List<String> row(String name, double current, double suggested) {
    List<String> cells = new ArrayList<String>();
    cells.add(name);
    cells.add(SimulationFormRules.oneDecimal(current));
    cells.add(SimulationFormRules.oneDecimal(suggested));
    return cells;
  }

  /** A checkbox value that may be missing as a plain boolean. */
  public static boolean isTrue(Boolean value) {
    return value != null && value.booleanValue();
  }

  /** A whole number as the text of a form entry. */
  public static String wholeEntry(int value) {
    return String.valueOf(value);
  }

  /** A number with one decimal as the text of a form entry. */
  public static String decimalEntry(double value) {
    return SimulationFormRules.oneDecimal(value);
  }

  /** The label of the checkbox that keeps the multiplier of a machine fixed. */
  public static String keepLabel(int machine) {
    return "keep m of " + MACHINES[machine] + " fixed";
  }
}
