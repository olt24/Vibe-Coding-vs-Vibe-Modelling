package gui;

import ftdt.SimulationRun;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * The window of the run list (SRS PER-5): run IDs newest first, the first n of them, and the
 * loaded runs in that order. Plain static code transpiled by JSweet: the sort is a hand-written
 * merge sort on a number array (no comparators), and every list is new.
 */
public final class RunWindow {

  /** Runs shown at first and added by each "Show more" (the plan's RUN_PAGE_SIZE). */
  public static final int RUN_PAGE_SIZE = 50;

  private RunWindow() {
  }

  /** The IDs sorted descending, in a new list; the input is not changed. */
  public static List<Long> sortDescending(List<Long> ids) {
    int n = ids == null ? 0 : ids.size();
    double[] values = new double[n];
    for (int i = 0; i < n; i++) {
      values[i] = ids.get(i).doubleValue();
    }
    double[] buffer = new double[n];
    mergeSortDescending(values, buffer, 0, n);
    List<Long> sorted = new ArrayList<Long>();
    for (int i = 0; i < n; i++) {
      sorted.add(Long.valueOf((long) values[i]));
    }
    return sorted;
  }

  private static void mergeSortDescending(double[] a, double[] buffer, int from, int to) {
    if (to - from < 2) {
      return;
    }
    int middle = from + (int) Math.floor((to - from) / 2.0);
    mergeSortDescending(a, buffer, from, middle);
    mergeSortDescending(a, buffer, middle, to);
    int left = from;
    int right = middle;
    int out = from;
    while (left < middle && right < to) {
      if (a[left] >= a[right]) {
        buffer[out++] = a[left++];
      } else {
        buffer[out++] = a[right++];
      }
    }
    while (left < middle) {
      buffer[out++] = a[left++];
    }
    while (right < to) {
      buffer[out++] = a[right++];
    }
    for (int i = from; i < to; i++) {
      a[i] = buffer[i];
    }
  }

  /** The first n IDs of the list (all if it is shorter), in a new list. */
  public static List<Long> firstN(List<Long> ids, int n) {
    List<Long> window = new ArrayList<Long>();
    int count = ids == null ? 0 : (ids.size() < n ? ids.size() : n);
    for (int i = 0; i < count; i++) {
      window.add(ids.get(i));
    }
    return window;
  }

  /**
   * The loaded runs in the order of the IDs; IDs without a loaded run are skipped. The IDs are
   * matched as text, because the IDs of the ID list can arrive as numbers or as strings.
   */
  public static List<SimulationRun> orderLike(List<SimulationRun> loaded, List<Long> order) {
    Map<String, SimulationRun> byId = new HashMap<String, SimulationRun>();
    if (loaded != null) {
      for (int i = 0; i < loaded.size(); i++) {
        SimulationRun run = loaded.get(i);
        byId.put(String.valueOf(run.getGemId()), run);
      }
    }
    List<SimulationRun> ordered = new ArrayList<SimulationRun>();
    for (int i = 0; i < order.size(); i++) {
      SimulationRun run = byId.get(String.valueOf(order.get(i)));
      if (run != null) {
        ordered.add(run);
      }
    }
    return ordered;
  }

  /** Whether more runs exist than the window shows. */
  public static boolean hasMore(int total, int shown) {
    return total > shown;
  }
}
