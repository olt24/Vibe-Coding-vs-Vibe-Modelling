package gui.logic;

import dtps.SimMachine;
import dtps.SimulationState;

import java.util.ArrayList;
import java.util.List;

/**
 * How the details of a run are read out (SIM-5, PER-5). Plain Java that JSweet can transpile, testable on the
 * JVM.
 */
public class RunDetailsFormat {

  /** The failure reason of a run that a user stopped (MOD-7). */
  public static final String STOP_REASON = "Stopped by user";

  private static final String SKIPPED = " lines skipped";

  /**
   * @param durationSec the duration of the run in s
   */
  public static String summary(SimulationState state, long durationSec, String failureReason) {
    if (state == SimulationState.RUNNING) {
      return "running for " + durationSec + " s";
    }
    if (state == SimulationState.FINISHED) {
      return "completed in " + durationSec + " s";
    }
    if (STOP_REASON.equals(failureReason)) {
      return "stopped by user after " + durationSec + " s";
    }
    return "failed after " + durationSec + " s: " + failureReason;
  }

  /** The slot key of the slot with this process name, or the name itself if there is none. */
  public static String slotKey(String processName) {
    int index = lineIndex(processName);
    return index < 0 ? processName : RunForm.slotKeys().get(index);
  }

  /** The slots in line order. */
  public static List<SimMachine> inLineOrder(List<SimMachine> slots) {
    List<SimMachine> ordered = new ArrayList<>();
    if (slots == null) {
      return ordered;
    }
    for (SimMachine slot : slots) {
      int index = lineIndex(slot.getConfig().getProcessName());
      int position = 0;
      while (position < ordered.size() && lineIndex(ordered.get(position).getConfig().getProcessName()) < index) {
        position++;
      }
      ordered.add(position, slot);
    }
    return ordered;
  }

  /**
   * The log as a view shows it: at most {@link DtpsUiConstants#MAX_LOG_LINES} lines. Of a longer one the
   * newest are kept behind a line that tells how many are missing, counting those a first line of the log
   * already reports.
   */
  public static String visibleLog(String log) {
    if (log == null || log.isEmpty()) {
      return "";
    }
    String[] lines = log.split("\n");
    if (lines.length <= DtpsUiConstants.MAX_LOG_LINES) {
      return log;
    }
    int from = lines.length - DtpsUiConstants.MAX_LOG_LINES + 1;
    long skipped = from;
    if (lines[0].endsWith(SKIPPED)) {
      skipped = skipped - 1 + Long.parseLong(lines[0].substring(0, lines[0].length() - SKIPPED.length()));
    }
    StringBuilder shown = new StringBuilder();
    shown.append(skipped).append(SKIPPED);
    for (int i = from; i < lines.length; i++) {
      shown.append("\n").append(lines[i]);
    }
    return shown.toString();
  }

  private static int lineIndex(String processName) {
    String[] names = DtpsUiConstants.PROCESS_NAMES.split(" ");
    for (int i = 0; i < names.length; i++) {
      if (names[i].equals(processName)) {
        return i;
      }
    }
    return -1;
  }
}
