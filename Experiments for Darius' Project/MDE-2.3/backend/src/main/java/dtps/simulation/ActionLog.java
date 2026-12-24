package dtps.simulation;

import dtps.DtpsConstants;

import java.time.Clock;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayDeque;
import java.util.Deque;

/**
 * The log of one slot (SIM-7). It holds at most {@link DtpsConstants#MAX_LOG_LINES} lines; once older
 * lines have to go, its first line tells how many were skipped (PER-5). Safe to read from another thread.
 */
public final class ActionLog {

  private static final DateTimeFormatter TIME = DateTimeFormatter.ofPattern("HH:mm:ss.SSS");

  private final Clock clock;
  private final Deque<String> lines = new ArrayDeque<>();
  private long skipped;

  ActionLog(Clock clock) {
    this.clock = clock;
  }

  synchronized String add(String message) {
    String line = LocalTime.now(clock).format(TIME) + " " + message;
    lines.addLast(line);
    while (lines.size() + (skipped > 0 ? 1 : 0) > DtpsConstants.MAX_LOG_LINES) {
      lines.removeFirst();
      skipped++;
    }
    return line;
  }

  /** All lines, joined by line feeds. */
  public synchronized String text() {
    String kept = String.join("\n", lines);
    return skipped > 0 ? skipped + " lines skipped\n" + kept : kept;
  }
}
