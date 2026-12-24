package gui.logic;

import dtps.Simulation;
import dtps.SimulationState;

import java.util.ArrayList;
import java.util.List;

/**
 * Which runs the overview lists, in which order, and how they are read out (SIM-4, interpretation I-25).
 * Plain Java that JSweet can transpile, testable on the JVM.
 */
public class RunList {

  public static final String ALL = "all";
  public static final String RUNNING = "running";
  public static final String FINISHED = "finished";
  public static final String FAILED = "failed";

  public static final String BY_START_TIME = "startTime";
  public static final String BY_STATUS = "status";
  public static final String BY_NAME = "name";

  public static final String ASCENDING = "ascending";
  public static final String DESCENDING = "descending";

  public static String statusText(Simulation run) {
    SimulationState state = run.getState();
    if (state == SimulationState.FINISHED) {
      return FINISHED;
    }
    if (state == SimulationState.FAILED) {
      return FAILED;
    }
    return RUNNING;
  }

  /** The run with the identifier, as a list of none or one, to iterate over in a view. */
  public static List<Simulation> withId(List<Simulation> runs, Long gemId) {
    List<Simulation> found = new ArrayList<>();
    if (runs == null || gemId == null) {
      return found;
    }
    long id = gemId;
    for (Simulation run : runs) {
      if (run.getGemId() == id) {
        found.add(run);
      }
    }
    return found;
  }

  public static String modeText(boolean fullSimulation) {
    return fullSimulation ? "full" : "partial";
  }

  /**
   * The runs of the status the filter names, or all of them, sorted by the key in the direction given.
   * Runs that are equal under the key are listed newest first in both directions.
   */
  public static List<Simulation> shown(List<Simulation> runs, String filter, String sortBy, String direction) {
    List<Simulation> ordered = new ArrayList<>();
    if (runs == null) {
      return ordered;
    }
    for (Simulation run : runs) {
      if (filter == null || ALL.equals(filter) || filter.equals(statusText(run))) {
        int position = 0;
        while (position < ordered.size() && !precedes(run, ordered.get(position), sortBy, direction)) {
          position++;
        }
        ordered.add(position, run);
      }
    }
    return ordered;
  }

  private static boolean precedes(Simulation first, Simulation second, String sortBy, String direction) {
    int comparison = compare(first, second, sortBy);
    if (comparison != 0) {
      return ASCENDING.equals(direction) ? comparison < 0 : comparison > 0;
    }
    int age = first.getStartTime().compareTo(second.getStartTime());
    return age != 0 ? age > 0 : first.getGemId() > second.getGemId();
  }

  private static int compare(Simulation first, Simulation second, String sortBy) {
    if (BY_STATUS.equals(sortBy)) {
      return rank(first) - rank(second);
    }
    if (BY_NAME.equals(sortBy)) {
      return first.getName().toLowerCase().compareTo(second.getName().toLowerCase());
    }
    return first.getStartTime().compareTo(second.getStartTime());
  }

  private static int rank(Simulation run) {
    String status = statusText(run);
    if (RUNNING.equals(status)) {
      return 0;
    }
    return FINISHED.equals(status) ? 1 : 2;
  }
}
