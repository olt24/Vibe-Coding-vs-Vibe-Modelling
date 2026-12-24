package gui;

import java.util.ArrayList;
import java.util.List;

/**
 * The figures of the run comparison (SRS ANA-2, PER-5). Plain static code transpiled by JSweet: no
 * exceptions, no integer division, no <code>String.format</code>, no streams. Every list it
 * returns is new.
 */
public final class RunCompareRules {

  /** How many runs are compared: the runs with the three highest IDs. */
  public static final int COMPARE_COUNT = 3;

  private RunCompareRules() {
  }

  /** The IDs of the runs to compare: the highest {@link #COMPARE_COUNT}, newest first. */
  public static List<Long> newestIds(List<Long> ids) {
    return RunWindow.firstN(RunWindow.sortDescending(ids), COMPARE_COUNT);
  }

  /** (generated - expected) / expected x 100; 0 if nothing was expected. */
  public static double differencePercent(int expected, int generated) {
    if (expected <= 0) {
      return 0.0;
    }
    return ((double) generated - (double) expected) / (double) expected * 100.0;
  }

  /**
   * The difference as text: "-42.7 %", "12.5 %", "0.0 %", or "n/a" if nothing was expected. The
   * magnitude is rounded half up to one decimal, the sign is written only if the rounded value is
   * not zero.
   */
  public static String differenceText(int expected, int generated) {
    if (expected <= 0) {
      return "n/a";
    }
    double difference = differencePercent(expected, generated);
    double magnitude = Math.abs(difference);
    boolean zero = Math.floor(magnitude * 10.0 + 0.5) <= 0.0;
    String sign = difference < 0 && !zero ? "-" : "";
    return sign + SimulationFormRules.oneDecimal(magnitude) + " %";
  }

  /**
   * The text lines of one column: start, real duration, packages per hour (the real throughput),
   * total energy, expected and generated packages and their difference.
   */
  public static List<String> columnLines(String start, String duration, double realThroughput,
      double totalEnergy, int expected, int generated) {
    List<String> lines = new ArrayList<String>();
    lines.add("Started: " + start);
    lines.add("Real duration: " + duration);
    lines.add("Packages per hour: " + SimulationFormRules.oneDecimal(realThroughput));
    lines.add("Total energy: " + SimulationFormRules.oneDecimal(totalEnergy) + " Wh");
    lines.add("Expected packages: " + expected);
    lines.add("Generated packages: " + generated);
    lines.add("Difference: " + differenceText(expected, generated));
    return lines;
  }
}
