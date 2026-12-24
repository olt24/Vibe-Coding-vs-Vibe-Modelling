package gui;

import java.util.ArrayList;
import java.util.List;

/**
 * Figures of the charts and of the machine table of the run results page (SRS ANA-4, ANA-5).
 * Plain static code without framework types, so it is JSweet-safe and tested on the JVM.
 */
public final class RunCharts {

  /** Up to this configured duration the energy series is per minute, above it per hour. */
  public static final int MINUTE_SERIES_LIMIT = 300;

  private RunCharts() {
  }

  /**
   * The share of each machine in the total energy in percent, rounded to one decimal so that the
   * shares sum to exactly 100.0 (largest remainder); all 0 if the energies sum to 0.
   */
  public static List<Double> shares(List<Double> energies) {
    int n = energies.size();
    double total = 0.0;
    for (int i = 0; i < n; i++) {
      total = total + energies.get(i);
    }
    List<Double> result = new ArrayList<Double>();
    if (total <= 0.0) {
      for (int i = 0; i < n; i++) {
        result.add(0.0);
      }
      return result;
    }
    long[] tenths = new long[n];
    double[] rest = new double[n];
    long assigned = 0;
    for (int i = 0; i < n; i++) {
      double exact = energies.get(i) / total * 1000.0;
      tenths[i] = (long) Math.floor(exact);
      rest[i] = exact - tenths[i];
      assigned = assigned + tenths[i];
    }
    long missing = 1000L - assigned;
    while (missing > 0) {
      int best = 0;
      for (int i = 1; i < n; i++) {
        if (rest[i] > rest[best]) {
          best = i;
        }
      }
      tenths[best] = tenths[best] + 1;
      rest[best] = -1.0;
      missing--;
    }
    for (int i = 0; i < n; i++) {
      result.add(tenths[i] / 10.0);
    }
    return result;
  }

  /** Energy per generated package, 0 if no package was generated. */
  public static double energyPerPackage(double energy, int generated) {
    return generated <= 0 ? 0.0 : energy / generated;
  }

  /** The highest overheating counter, 0 for no machine. */
  public static int maxOverheating(List<Integer> counters) {
    int max = 0;
    for (int i = 0; i < counters.size(); i++) {
      if (counters.get(i) > max) {
        max = counters.get(i);
      }
    }
    return max;
  }

  /** All machines tied at the maximum, in the given order; none if the maximum is 0. */
  public static List<String> mostOverheating(List<String> names, List<Integer> counters) {
    List<String> result = new ArrayList<String>();
    int max = maxOverheating(counters);
    if (max <= 0) {
      return result;
    }
    for (int i = 0; i < names.size() && i < counters.size(); i++) {
      if (counters.get(i) == max) {
        result.add(names.get(i));
      }
    }
    return result;
  }

  /** The line below the table. */
  public static String mostOverheatingText(List<String> names, List<Integer> counters) {
    List<String> most = mostOverheating(names, counters);
    if (most.size() == 0) {
      return "No machine overheated in this run.";
    }
    String joined = "";
    for (int i = 0; i < most.size(); i++) {
      joined = joined + (i > 0 ? ", " : "") + most.get(i);
    }
    return (most.size() == 1 ? "Most overheating events: " : "Most overheating events (tied): ")
        + joined + " (" + maxOverheating(counters) + ")";
  }

  /** "h0", "h1", ... one per stored hour. */
  public static List<String> hourLabels(int count) {
    List<String> labels = new ArrayList<String>();
    for (int i = 0; i < count; i++) {
      labels.add("h" + i);
    }
    return labels;
  }

  /** "1", "2", ... one per entry of the energy series (minutes or hours, see unit). */
  public static List<String> energyLabels(int count) {
    List<String> labels = new ArrayList<String>();
    for (int i = 0; i < count; i++) {
      labels.add(String.valueOf(i + 1));
    }
    return labels;
  }

  /** The unit of the energy series for the configured duration in minutes. */
  public static String energyUnit(long totalMinutes) {
    return totalMinutes <= MINUTE_SERIES_LIMIT ? "min" : "h";
  }

  /** The title of the energy chart, naming the unit of its x axis. */
  public static String energyTitle(long totalMinutes) {
    return "Energy over simulated time (Wh per " + (totalMinutes <= MINUTE_SERIES_LIMIT
        ? "minute" : "hour") + ")";
  }

  /** Cells of one table row: machine, energy, share, energy per package, overheating. */
  public static List<String> tableRow(String machine, double energy, double share,
      double energyPerPackage, int overheating) {
    List<String> cells = new ArrayList<String>();
    cells.add(machine);
    cells.add(SimulationFormRules.oneDecimal(energy));
    cells.add(SimulationFormRules.oneDecimal(share));
    cells.add(SimulationFormRules.oneDecimal(energyPerPackage));
    cells.add(String.valueOf(overheating));
    return cells;
  }

  /** The header cells of the machine table. */
  public static List<String> tableHeader() {
    List<String> cells = new ArrayList<String>();
    cells.add("Machine");
    cells.add("Energy (Wh)");
    cells.add("Share (%)");
    cells.add("Energy per package (Wh)");
    cells.add("Overheating events");
    return cells;
  }
}
