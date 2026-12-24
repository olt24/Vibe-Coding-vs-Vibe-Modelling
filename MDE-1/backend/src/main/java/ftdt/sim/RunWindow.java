/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * The window of the newest runs for the run list (SRS ANA-1, PER-5). The page asks the manager for
 * the filtered run list {@code newest:<N>}; the backend answers with the ids of the N runs with the
 * highest ids, so the page loads only those runs and never all of them.
 */
@jsweet.lang.Erased
public final class RunWindow {

  /** The prefix of the filter that asks for the newest runs. */
  public static final String NEWEST = "newest:";

  private RunWindow() {
  }

  /** The count asked for by a filter {@code newest:<N>}, or -1 if the filter is something else. */
  public static int newestCount(String filter) {
    if (filter == null || !filter.startsWith(NEWEST)) {
      return -1;
    }
    try {
      int count = Integer.parseInt(filter.substring(NEWEST.length()).trim());
      return count < 0 ? -1 : count;
    } catch (NumberFormatException e) {
      return -1;
    }
  }

  /** The filter for the newest {@code count} runs. */
  public static String newestFilter(int count) {
    return NEWEST + count;
  }

  /** The {@code count} highest ids, highest first. */
  public static List<Long> newestIds(List<Long> ids, int count) {
    List<Long> sorted = new ArrayList<>(ids);
    Collections.sort(sorted, Collections.reverseOrder());
    return new ArrayList<>(sorted.subList(0, Math.min(count, sorted.size())));
  }
}
