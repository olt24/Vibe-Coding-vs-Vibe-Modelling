/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.Constants;

import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;
import java.util.function.Supplier;

/**
 * The log of one slot: time-stamped lines, at most {@link Constants#MAX_LOG_LINES} including the
 * line that says how many older ones were skipped. Thread-safe.
 */
@jsweet.lang.Erased
public final class ActionLog {

  private static final DateTimeFormatter TIME = DateTimeFormatter.ofPattern("HH:mm:ss.SSS");

  private final Supplier<LocalTime> clock;
  private final Deque<String> kept = new ArrayDeque<>();
  private long skipped;

  public ActionLog(Supplier<LocalTime> clock) {
    this.clock = clock;
  }

  /** Adds a line and returns it with its time stamp. */
  public synchronized String add(String message) {
    String line = TIME.format(clock.get()) + " " + message;
    kept.addLast(line);
    if (kept.size() > Constants.MAX_LOG_LINES || skipped > 0) {
      // one of the lines is taken by the count of the skipped ones
      while (kept.size() > Constants.MAX_LOG_LINES - 1) {
        kept.removeFirst();
        skipped++;
      }
    }
    return line;
  }

  public synchronized List<String> lines() {
    List<String> lines = new ArrayList<>();
    if (skipped > 0) {
      lines.add(skipped + " lines skipped");
    }
    lines.addAll(kept);
    return lines;
  }

  /** The lines joined by line feeds. */
  public String text() {
    return String.join("\n", lines());
  }
}
