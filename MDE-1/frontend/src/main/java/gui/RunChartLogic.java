package gui;

import java.util.ArrayList;
import java.util.List;

/**
 * The numbers, labels and texts of the charts and the machine table of the run view (SRS ANA-4,
 * ANA-5). Plain Java that is transpiled for the browser: loops instead of streams, no
 * String.format, no Comparator, no locale. Only Java code calls the static methods; the .gui files
 * go through instance helpers of the HWC class.
 */
public final class RunChartLogic {

  /** The energy series has one entry per minute up to this duration, otherwise one per hour. */
  public static final int MINUTE_SERIES_LIMIT = 300;

  private RunChartLogic() {
  }

  /**
   * The share of every energy in the total, in percent with one decimal. The last non-zero entry
   * takes the rounding difference, so that the shares add up to 100.0; all are 0 for a total of 0.
   */
  public static double[] shares(double[] energies) {
    double[] result = new double[energies.length];
    double total = 0.0;
    for (int i = 0; i < energies.length; i++) {
      total += energies[i];
    }
    if (total <= 0.0) {
      return result;
    }
    long sumTenths = 0;
    int last = -1;
    for (int i = 0; i < energies.length; i++) {
      long tenths = Math.round(energies[i] / total * 1000.0);
      result[i] = tenths / 10.0;
      sumTenths += tenths;
      if (energies[i] > 0.0) {
        last = i;
      }
    }
    if (last >= 0) {
      long corrected = Math.round(result[last] * 10.0) + (1000L - sumTenths);
      result[last] = corrected / 10.0;
    }
    return result;
  }

  /** The energy divided by the generated packages; 0 if there are none. */
  public static double energyPerPackage(double energy, int generatedPackages) {
    if (generatedPackages <= 0) {
      return 0.0;
    }
    return energy / generatedPackages;
  }

  /** The indices of the machines with the most overheating events; none if the maximum is 0. */
  public static List<Integer> mostOverheating(int[] counts) {
    List<Integer> result = new ArrayList<Integer>();
    int max = 0;
    for (int i = 0; i < counts.length; i++) {
      if (counts[i] > max) {
        max = counts[i];
      }
    }
    if (max <= 0) {
      return result;
    }
    for (int i = 0; i < counts.length; i++) {
      if (counts[i] == max) {
        result.add(i);
      }
    }
    return result;
  }

  /** For example {@code Most overheating events (5): VacuumGripper01}. */
  public static String mostOverheatingText(String[] names, int[] counts) {
    List<Integer> most = mostOverheating(counts);
    if (most.isEmpty()) {
      return "No machine overheated";
    }
    String text = "";
    for (int i = 0; i < most.size(); i++) {
      text = text + (i == 0 ? "" : ", ") + names[most.get(i)];
    }
    return "Most overheating events (" + counts[most.get(0)] + "): " + text;
  }

  /** The labels {@code h0, h1, ...} of the packages per hour. */
  public static List<String> hourLabels(int count) {
    List<String> labels = new ArrayList<String>();
    for (int i = 0; i < count; i++) {
      labels.add("h" + i);
    }
    return labels;
  }

  /** The labels of the energy series: minutes if T is at most 300 minutes, otherwise hours. */
  public static List<String> seriesLabels(int count, long totalMinutes) {
    List<String> labels = new ArrayList<String>();
    String unit = totalMinutes <= MINUTE_SERIES_LIMIT ? " min" : " h";
    for (int i = 1; i <= count; i++) {
      labels.add(i + unit);
    }
    return labels;
  }

  /** The unit of the x axis of the energy series. */
  public static String seriesUnit(long totalMinutes) {
    return totalMinutes <= MINUTE_SERIES_LIMIT ? "minutes" : "hours";
  }

  /** A whole number for a bar chart. */
  public static int whole(double value) {
    return (int) Math.round(value);
  }

  /** Watt hours as whole milliwatt hours, so that small energies do not collapse to 0. */
  public static int milliWattHours(double wattHours) {
    return (int) Math.round(wattHours * 1000.0);
  }

  /** Minutes as whole seconds. */
  public static int seconds(double minutes) {
    return (int) Math.round(minutes * 60.0);
  }
}
