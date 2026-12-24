/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.DtpsConstants;

import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;

/**
 * The action log of a slot, at most MAX_LOG_LINES long (PER-5): once older lines have to go,
 * its first line says how many, and the newest lines follow. Thread safe.
 */
@jsweet.lang.Erased
public final class ActionLog {

  private final Deque<String> lines = new ArrayDeque<>();
  private int skipped;

  public synchronized void add(String line) {
    lines.addLast(line);
    // the line that counts the skipped ones takes one of the places
    int room = skipped == 0 ? DtpsConstants.MAX_LOG_LINES : DtpsConstants.MAX_LOG_LINES - 1;
    if (lines.size() > room) {
      while (lines.size() > DtpsConstants.MAX_LOG_LINES - 1) {
        lines.removeFirst();
        skipped++;
      }
    }
  }

  public synchronized List<String> lines() {
    List<String> result = new ArrayList<>(lines.size() + 1);
    if (skipped > 0) {
      result.add(skipped + " lines skipped");
    }
    result.addAll(lines);
    return result;
  }

  /** The lines joined by a line feed, as a slot's {@code actionLog} holds them. */
  public String text() {
    return String.join("\n", lines());
  }
}
