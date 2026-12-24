package gui;

import ftdt.SimulatedActivitySample;
import java.util.ArrayList;
import java.util.List;

/**
 * Selection and texts for the simulated twins on the monitoring page (SRS MON-5). Plain Java that
 * is transpiled for the browser: loops instead of streams, no String.format, no Comparator. Only
 * Java code calls the static methods. Every method builds fresh lists and never changes the list it
 * is given.
 */
public final class SimulatedTwinLogic {

  private SimulatedTwinLogic() {
  }

  /** For example {@code RUNNING (Welding)}; the name of the state is Table 4.2's. */
  public static String stateText(String state, String stateName) {
    if (stateName == null || stateName.length() == 0) {
      return state;
    }
    return state + " (" + stateName + ")";
  }

  /** For example {@code overload 105 %, overheating counter 1}. */
  public static String summaryText(int overloadPercent, int overheatingCounter) {
    return "overload " + overloadPercent + " %, overheating counter " + overheatingCounter;
  }

  /** The newest samples of the machine in creation order, at most {@code limit}. */
  public static List<SimulatedActivitySample> newest(String machine,
      List<SimulatedActivitySample> samples, int limit) {
    List<SimulatedActivitySample> own = new ArrayList<SimulatedActivitySample>();
    if (machine == null || samples == null) {
      return own;
    }
    for (int i = 0; i < samples.size(); i++) {
      SimulatedActivitySample sample = samples.get(i);
      if (sample == null || !machine.equals(sample.getMachineName())
          || sample.getTimestamp() == null) {
        continue;
      }
      // insertion by id keeps the creation order
      int at = own.size();
      while (at > 0 && own.get(at - 1).getGemId() > sample.getGemId()) {
        at--;
      }
      own.add(at, sample);
    }
    while (own.size() > limit) {
      own.remove(0);
    }
    return own;
  }

  /** The 0/1 pattern of the newest samples; only a change of it redraws the chart. */
  public static String pattern(String machine, List<SimulatedActivitySample> samples) {
    List<SimulatedActivitySample> own = newest(machine, samples, 60);
    StringBuilder text = new StringBuilder();
    for (int i = 0; i < own.size(); i++) {
      text.append(own.get(i).isRunning() ? '1' : '0');
    }
    return text.toString();
  }

  /** A fresh list with the added sample, not twice if the list already contains it. */
  public static List<SimulatedActivitySample> withAdded(List<SimulatedActivitySample> current,
      SimulatedActivitySample added) {
    List<SimulatedActivitySample> result = new ArrayList<SimulatedActivitySample>();
    boolean known = false;
    for (int i = 0; current != null && i < current.size(); i++) {
      result.add(current.get(i));
      if (current.get(i).getGemId() == added.getGemId()) {
        known = true;
      }
    }
    if (!known) {
      result.add(added);
    }
    return result;
  }

  /** A fresh list without the sample with the given GemId. */
  public static List<SimulatedActivitySample> without(List<SimulatedActivitySample> current,
      long gemId) {
    List<SimulatedActivitySample> result = new ArrayList<SimulatedActivitySample>();
    for (int i = 0; current != null && i < current.size(); i++) {
      if (current.get(i).getGemId() != gemId) {
        result.add(current.get(i));
      }
    }
    return result;
  }
}
