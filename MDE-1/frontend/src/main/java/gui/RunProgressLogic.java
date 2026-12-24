package gui;

/**
 * The calculations and texts of the run progress display: the percentage rounded down and times as
 * minutes and seconds. Plain Java that is transpiled for the browser: whole-number arithmetic, no
 * String.format and no regular expressions. Only Java code calls the static methods; the .gui
 * files go through instance helpers of the HWC classes.
 */
public final class RunProgressLogic {

  private RunProgressLogic() {
  }

  /** Elapsed ÷ total × 100 rounded down; 0 if the total is not positive; between 0 and 100. */
  public static int percent(long elapsedSeconds, long totalSeconds) {
    if (totalSeconds <= 0 || elapsedSeconds <= 0) {
      return 0;
    }
    if (elapsedSeconds >= totalSeconds) {
      return 100;
    }
    return (int) ((elapsedSeconds * 100L) / totalSeconds);
  }

  /** Simulated seconds as {@code mm:ss}; the minutes are not limited to 59. */
  public static String formatTime(long seconds) {
    long value = seconds < 0 ? 0 : seconds;
    long minutes = value / 60L;
    long rest = value % 60L;
    return pad(minutes) + ":" + pad(rest);
  }

  private static String pad(long number) {
    return number < 10 ? "0" + number : "" + number;
  }

  /** The width of the bar fill, for example {@code 50%}. */
  public static String barWidth(long elapsedSeconds, long totalSeconds) {
    return percent(elapsedSeconds, totalSeconds) + "%";
  }

  /** For example {@code 50 %, elapsed 02:30 of 05:00}. */
  public static String timeText(long elapsedSeconds, long totalSeconds) {
    return percent(elapsedSeconds, totalSeconds) + " % done, elapsed "
        + formatTime(elapsedSeconds) + " of " + formatTime(totalSeconds) + " simulated";
  }

  /** For example {@code Packages: 10 expected, 7 generated, 5 completed; overheating events: 2}. */
  public static String packagesText(int expected, int generated, int completed, int overheating) {
    return "Packages: " + expected + " expected, " + generated + " generated, " + completed
        + " completed; overheating events: " + overheating;
  }
}
