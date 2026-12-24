package gui;

import java.util.ArrayList;
import java.util.List;

/**
 * Figures of the run progress display (SRS SIM-7): the percentage, the time text and the bar
 * segments. Plain static code transpiled by JSweet, so no integer division and no
 * <code>String.format</code> are used.
 */
public final class RunProgressRules {

  /** Number of segments of the progress bar; each stands for 2 percent. */
  public static final int SEGMENTS = 50;

  /** Marker for a filled segment in the bar list. */
  public static final String FILLED = "on";

  /** Marker for an empty segment in the bar list. */
  public static final String EMPTY = "off";

  private RunProgressRules() {
  }

  /** elapsed / total x 100 rounded down, limited to 0..100; 0 if the total is not positive. */
  public static long percent(long elapsedSeconds, long totalSeconds) {
    if (totalSeconds <= 0 || elapsedSeconds <= 0) {
      return 0;
    }
    double p = Math.floor(elapsedSeconds * 100.0 / totalSeconds);
    if (p > 100) {
      return 100;
    }
    return (long) p;
  }

  /** Seconds as "m min s s", e.g. 300 gives "5 min 0 s". */
  public static String minutesAndSeconds(long seconds) {
    long s = seconds < 0 ? 0 : seconds;
    double minutes = Math.floor(s / 60.0);
    long rest = s - (long) minutes * 60;
    return (long) minutes + " min " + rest + " s";
  }

  /** The number of filled segments for a percentage: floor(percent / 2), at most SEGMENTS. */
  public static int filledSegments(long percent) {
    long filled = (long) Math.floor(percent / 2.0);
    if (filled < 0) {
      return 0;
    }
    if (filled > SEGMENTS) {
      return SEGMENTS;
    }
    return (int) filled;
  }

  /** A fresh list of SEGMENTS markers, the first filledSegments(percent) of them FILLED. */
  public static List<String> segments(long percent) {
    int filled = filledSegments(percent);
    List<String> list = new ArrayList<String>();
    for (int i = 0; i < SEGMENTS; i++) {
      list.add(i < filled ? FILLED : EMPTY);
    }
    return list;
  }

  /** The route of the results page of a run, e.g. "/gui/RunView/7". */
  public static String resultsRoute(long runId) {
    return "/gui/RunView/" + runId;
  }
}
