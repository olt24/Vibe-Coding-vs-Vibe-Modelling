/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.Simulation;
import dtps.SimulationState;

import java.util.ArrayList;
import java.util.List;

/**
 * The list of runs on the simulation overview (SRS SIM-4, Interpretation I-25): texts, filter
 * and sort. The state is mapped to text explicitly, as the browser would print an enum's
 * ordinal. Plain Java that also runs in the browser.
 */
public class SimulationList {

  public static final String ALL = "All";
  public static final String RUNNING = "Running";
  public static final String FINISHED = "Finished";
  public static final String FAILED = "Failed";

  public static final String BY_START_TIME = "Start time";
  public static final String BY_STATUS = "Status";
  public static final String BY_NAME = "Name";

  public static final String ASCENDING = "Ascending";
  public static final String DESCENDING = "Descending";

  /** The status filters, the first being the default. */
  public static List<String> filterTexts() {
    List<String> texts = new ArrayList<>();
    texts.add(ALL);
    texts.add(RUNNING);
    texts.add(FINISHED);
    texts.add(FAILED);
    return texts;
  }

  public static List<String> sortKeyTexts() {
    List<String> texts = new ArrayList<>();
    texts.add(BY_START_TIME);
    texts.add(BY_STATUS);
    texts.add(BY_NAME);
    return texts;
  }

  public static List<String> directionTexts() {
    List<String> texts = new ArrayList<>();
    texts.add(DESCENDING);
    texts.add(ASCENDING);
    return texts;
  }

  /** The status of a run as text: Running, Finished or Failed. */
  public static String statusText(Simulation run) {
    return statusText(run.getState());
  }

  public static String statusText(SimulationState state) {
    if (state == null) {
      return "";
    }
    if (state == SimulationState.RUNNING) {
      return RUNNING;
    }
    return state == SimulationState.FINISHED ? FINISHED : FAILED;
  }

  /** Full or Partial. */
  public static String modeText(Simulation run) {
    return run.isFullSimulation() ? "Full" : "Partial";
  }

  /**
   * The runs that pass the status filter, in the order asked for. A new list; the given one is
   * not changed. Runs with an equal sort value are ordered newest first, whatever the
   * direction (I-25): by start time, then by identifier.
   */
  public static List<Simulation> select(List<Simulation> runs, String filter, String sortKey,
                                        boolean ascending) {
    List<Simulation> sorted = new ArrayList<>();
    if (runs == null) {
      return sorted;
    }
    for (Simulation run : runs) {
      if (!passes(run, filter)) {
        continue;
      }
      int position = 0;
      while (position < sorted.size() && !comesBefore(run, sorted.get(position), sortKey, ascending)) {
        position++;
      }
      sorted.add(position, run);
    }
    return sorted;
  }

  /** Whether two lists hold the same runs in the same order. */
  public static boolean sameRuns(List<Simulation> a, List<Simulation> b) {
    if (a.size() != b.size()) {
      return false;
    }
    for (int i = 0; i < a.size(); i++) {
      if (a.get(i) != b.get(i)) {
        return false;
      }
    }
    return true;
  }

  private static boolean passes(Simulation run, String filter) {
    return filter == null || ALL.equals(filter) || statusText(run).equals(filter);
  }

  /** Whether a belongs before b; an equal run goes after the ones already placed. */
  private static boolean comesBefore(Simulation a, Simulation b, String sortKey, boolean ascending) {
    int order = compareBy(a, b, sortKey);
    if (order != 0) {
      return ascending ? order < 0 : order > 0;
    }
    return newerThan(a, b);
  }

  private static int compareBy(Simulation a, Simulation b, String sortKey) {
    if (BY_STATUS.equals(sortKey)) {
      return rank(a) - rank(b);
    }
    if (BY_NAME.equals(sortKey)) {
      return compareText(safe(a.getName()).toLowerCase(), safe(b.getName()).toLowerCase());
    }
    return compareText(safe(a.getStartTime()), safe(b.getStartTime()));
  }

  private static int rank(Simulation run) {
    SimulationState state = run.getState();
    if (state == SimulationState.RUNNING) {
      return 0;
    }
    return state == SimulationState.FINISHED ? 1 : 2;
  }

  /** A run that was just added may not have its values yet: they count as empty. */
  private static String safe(String text) {
    return text == null ? "" : text;
  }

  private static int compareText(String a, String b) {
    int order = a.compareTo(b);
    return order < 0 ? -1 : order > 0 ? 1 : 0;
  }

  private static boolean newerThan(Simulation a, Simulation b) {
    int byTime = compareText(safe(a.getStartTime()), safe(b.getStartTime()));
    return byTime != 0 ? byTime > 0 : a.getGemId() > b.getGemId();
  }
}
