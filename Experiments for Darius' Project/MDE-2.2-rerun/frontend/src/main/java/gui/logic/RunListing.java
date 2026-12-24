/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.Simulation;
import dtps.SimulationState;

import java.util.ArrayList;
import java.util.List;

/** Filtering, sorting and wording of the run list (SIM-4, I-25). JSweet-safe. */
public class RunListing {

  public static final String ALL = "all";
  public static final String RUNNING = "running";
  public static final String FINISHED = "finished";
  public static final String FAILED = "failed";

  public static final String BY_START = "startTime";
  public static final String BY_STATUS = "status";
  public static final String BY_NAME = "name";

  public static final String ASCENDING = "ascending";
  public static final String DESCENDING = "descending";

  /**
   * The runs as a new list. A page's list grows in place; a new one tells its parts to look again.
   */
  public static List<Simulation> copy(List<Simulation> runs) {
    List<Simulation> copy = new ArrayList<>();
    if (runs != null) {
      for (Simulation run : runs) {
        copy.add(run);
      }
    }
    return copy;
  }

  public static String status(SimulationState state) {
    if (state == SimulationState.FINISHED) {
      return FINISHED;
    }
    if (state == SimulationState.FAILED) {
      return FAILED;
    }
    return RUNNING;
  }

  public static String mode(boolean fullSimulation) {
    return fullSimulation ? RunForm.FULL : RunForm.PARTIAL;
  }

  /**
   * The parts the list is made of: sorted by status one per status, in the order of the direction,
   * otherwise a single one with every status.
   */
  public static List<String> groups(String sortKey, String direction) {
    List<String> groups = new ArrayList<>();
    if (!BY_STATUS.equals(sortKey)) {
      groups.add(ALL);
      return groups;
    }
    boolean descending = DESCENDING.equals(direction);
    groups.add(descending ? FAILED : RUNNING);
    groups.add(FINISHED);
    groups.add(descending ? RUNNING : FAILED);
    return groups;
  }

  /**
   * The runs in their order within a group, as a new list: by start time or name in the chosen
   * direction, equal ones newest first; newest first when sorted by status. None of these values
   * changes during a run.
   */
  public static List<Simulation> ordered(List<Simulation> runs, String sortKey, String direction) {
    List<Simulation> ordered = new ArrayList<>();
    if (runs == null) {
      return ordered;
    }
    for (Simulation run : runs) {
      int position = 0;
      while (position < ordered.size() && compare(ordered.get(position), run, sortKey, direction) <= 0) {
        position++;
      }
      ordered.add(position, run);
    }
    return ordered;
  }

  /** Whether a run in this state shows in the group under the filter. */
  public static boolean isShown(SimulationState state, String filter, String group) {
    String status = status(state);
    return (ALL.equals(filter) || status.equals(filter)) && (ALL.equals(group) || status.equals(group));
  }

  /** The runs the list shows, in their order. */
  public static List<Simulation> select(List<Simulation> runs, String filter, String sortKey, String direction) {
    List<Simulation> selected = new ArrayList<>();
    List<Simulation> ordered = ordered(runs, sortKey, direction);
    for (String group : groups(sortKey, direction)) {
      for (Simulation run : ordered) {
        if (isShown(run.getState(), filter, group)) {
          selected.add(run);
        }
      }
    }
    return selected;
  }

  /** Negative if the first run is listed before the second. */
  private static int compare(Simulation first, Simulation second, String sortKey, String direction) {
    if (BY_STATUS.equals(sortKey)) {
      return newestFirst(first, second);
    }
    int order = BY_NAME.equals(sortKey)
        ? compareText(first.getName().toLowerCase(), second.getName().toLowerCase())
        : compareText(first.getStartTime(), second.getStartTime());
    if (DESCENDING.equals(direction)) {
      order = -order;
    }
    return order != 0 ? order : newestFirst(first, second);
  }

  private static int newestFirst(Simulation first, Simulation second) {
    int byStart = compareText(second.getStartTime(), first.getStartTime());
    if (byStart != 0) {
      return byStart;
    }
    if (first.getGemId() == second.getGemId()) {
      return 0;
    }
    return first.getGemId() > second.getGemId() ? -1 : 1;
  }

  /** By character codes, the same on the JVM and in the browser. */
  private static int compareText(String first, String second) {
    for (int i = 0; i < first.length() && i < second.length(); i++) {
      char a = first.charAt(i);
      char b = second.charAt(i);
      if (a != b) {
        return a < b ? -1 : 1;
      }
    }
    return first.length() - second.length();
  }
}
