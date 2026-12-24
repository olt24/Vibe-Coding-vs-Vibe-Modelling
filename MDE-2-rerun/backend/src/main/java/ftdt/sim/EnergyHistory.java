package ftdt.sim;

import jsweet.lang.Erased;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Collection;
import java.util.Deque;
import java.util.List;

/**
 * The total energy of a run at its full simulated minutes and hours, from which the two energy
 * series of SRS Table 4.3 follow. Only the marks of the most recent minutes are kept.
 */
@Erased
final class EnergyHistory {

  /** How many of the most recent minutes the minute series covers. */
  static final int MINUTES_KEPT = 300;

  private static final long MINUTE = 60_000;
  private static final long HOUR = 60 * MINUTE;

  /** Totals at minute marks, oldest first; one more than the minutes covered. */
  private final Deque<Double> minuteMarks = new ArrayDeque<>(List.of(0.0));
  /** Totals at every hour mark, starting with time 0. */
  private final List<Double> hourMarks = new ArrayList<>(List.of(0.0));
  private long minutes;

  /** The simulated time of the next mark to be noted. */
  long nextMark() {
    return (minutes + 1) * MINUTE;
  }

  /** Notes the total energy at the time of {@link #nextMark()}. */
  void mark(double total) {
    minutes++;
    minuteMarks.addLast(total);
    if (minuteMarks.size() > MINUTES_KEPT + 1) {
      minuteMarks.removeFirst();
    }
    if (minutes % (HOUR / MINUTE) == 0) {
      hourMarks.add(total);
    }
  }

  /**
   * The energy of each of the most recent minutes up to now, a partial last minute included.
   * All marks up to now must have been noted.
   */
  List<Double> perMinute(long now, double total) {
    List<Double> series = differences(minuteMarks, now % MINUTE != 0, total);
    return List.copyOf(series.subList(Math.max(0, series.size() - MINUTES_KEPT), series.size()));
  }

  /** The energy of each hour up to now, a partial last hour included. */
  List<Double> perHour(long now, double total) {
    return List.copyOf(differences(hourMarks, now % HOUR != 0, total));
  }

  private static List<Double> differences(Collection<Double> marks, boolean partial, double total) {
    List<Double> series = new ArrayList<>();
    Double previous = null;
    for (Double mark : marks) {
      if (previous != null) {
        series.add(mark - previous);
      }
      previous = mark;
    }
    if (partial) {
      series.add(total - previous);
    }
    return series;
  }
}
