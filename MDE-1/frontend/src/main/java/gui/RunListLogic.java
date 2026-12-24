package gui;

import java.util.ArrayList;
import java.util.List;

/**
 * Selection and texts of the run list and the run view (SRS ANA-1, ANA-3, PER-5). Plain Java that
 * is transpiled for the browser: loops instead of streams, no String.format, no Comparator, no
 * locale. Only Java code calls the static methods; the .gui files go through instance helpers of
 * the HWC classes. Every method builds fresh lists and never changes the list it is given.
 */
public final class RunListLogic {

  /** How many runs the list loads and shows at a time. */
  public static final int RUN_PAGE_SIZE = 50;

  /** The prefix of the filter for the newest runs; the backend answers {@code newest:<N>}. */
  public static final String NEWEST_FILTER = "newest:";

  /** The tolerance when a multiplier is compared with 1.0. */
  private static final double EPSILON = 1e-9;

  private RunListLogic() {
  }

  /**
   * The {@code count} highest ids, highest first. Only ids are sorted; the runs behind them are
   * loaded by the caller, only these.
   */
  public static List<Long> newestIds(List<Long> ids, int count) {
    List<Long> sorted = new ArrayList<Long>();
    if (ids == null) {
      return sorted;
    }
    for (int i = 0; i < ids.size(); i++) {
      Long id = ids.get(i);
      int at = sorted.size();
      while (at > 0 && sorted.get(at - 1) < id) {
        at--;
      }
      sorted.add(at, id);
    }
    while (sorted.size() > count) {
      sorted.remove(sorted.size() - 1);
    }
    return sorted;
  }

  /** How many of the multipliers are not equal to 1.0. */
  public static int changedMachines(double[] multipliers) {
    int count = 0;
    for (int i = 0; i < multipliers.length; i++) {
      double difference = multipliers[i] - 1.0;
      if (difference > EPSILON || difference < -EPSILON) {
        count++;
      }
    }
    return count;
  }

  /** For example {@code s = 2, g = 1.0, 1 machines with m ≠ 1.0}. */
  public static String summaryText(int speedMultiplier, double packageGenerationInterval,
      double[] multipliers) {
    return "s = " + speedMultiplier + ", g = " + decimals(packageGenerationInterval, 1) + ", "
        + changedMachines(multipliers) + " machines with m ≠ 1.0";
  }

  /** For example {@code 1 h 15 min 0 s}; below a minute {@code 45 s}. */
  public static String formatDuration(long millis) {
    long seconds = Math.round(Math.max(0L, millis) / 1000.0);
    long hours = seconds / 3600L;
    long minutes = (seconds % 3600L) / 60L;
    long rest = seconds % 60L;
    if (hours > 0) {
      return hours + " h " + minutes + " min " + rest + " s";
    }
    if (minutes > 0) {
      return minutes + " min " + rest + " s";
    }
    return rest + " s";
  }

  /** {@code yyyy-MM-dd HH:mm:ss} from the parts of a local timestamp. */
  public static String startText(int year, int month, int day, int hour, int minute, int second) {
    return year + "-" + two(month) + "-" + two(day) + " " + two(hour) + ":" + two(minute) + ":"
        + two(second);
  }

  private static String two(int value) {
    return value < 10 ? "0" + value : "" + value;
  }

  /** The value rounded to the given number of decimals (0 to 3), without locale or exponent. */
  public static String decimals(double value, int places) {
    long factor = 1L;
    for (int i = 0; i < places; i++) {
      factor = factor * 10L;
    }
    long scaled = Math.round(Math.abs(value) * factor);
    String sign = value < 0 && scaled != 0 ? "-" : "";
    if (places == 0) {
      return sign + scaled;
    }
    String fraction = "" + (scaled % factor);
    while (fraction.length() < places) {
      fraction = "0" + fraction;
    }
    return sign + (scaled / factor) + "." + fraction;
  }

  /** The total energy divided by the number of generated packages; 0 if there are none. */
  public static double energyPerPackage(double totalEnergy, int generatedPackages) {
    if (generatedPackages <= 0) {
      return 0.0;
    }
    return totalEnergy / generatedPackages;
  }

  /** The simulated duration T in minutes from the stored parameters. */
  public static long totalMinutes(int days, int hours, int minutes) {
    return days * 1440L + hours * 60L + minutes;
  }

  /**
   * The difference of generated against expected packages in percent with one decimal, for
   * example {@code -42.7 %}; {@code -} if no package was expected.
   */
  public static String differenceText(int expectedPackages, int generatedPackages) {
    if (expectedPackages <= 0) {
      return "-";
    }
    double percent = (generatedPackages - expectedPackages) * 100.0 / expectedPackages;
    long tenths = Math.round(Math.abs(percent) * 10.0);
    String sign = tenths == 0 ? "" : (percent < 0 ? "-" : "+");
    return sign + (tenths / 10) + "." + (tenths % 10) + " %";
  }
}
