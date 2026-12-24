/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.SimulationState;

/** The wording of a run's details (SIM-5, Table 4.3). JSweet-safe. */
public class RunDetailsText {

  /** The failure reason of a run that the user stopped (MOD-7). */
  public static final String STOPPED = "Stopped by user";

  private static final String SKIPPED = " lines skipped";

  /** The status of a run with its duration. */
  public static String summary(SimulationState state, String failureReason, int seconds) {
    String duration = seconds + " s";
    if (state == SimulationState.RUNNING) {
      return "running for " + duration;
    }
    if (state == SimulationState.FINISHED) {
      return "completed in " + duration;
    }
    if (STOPPED.equals(failureReason)) {
      return "stopped by user after " + duration;
    }
    return "failed after " + duration + ": " + failureReason;
  }

  /** The slot key of the slot that runs a process (Table 4.1). */
  public static String slotKey(String processName) {
    if ("sortItem".equals(processName)) {
      return "sortingLine";
    }
    if ("takeItemOffSortingLine".equals(processName)) {
      return "vacuumGripper-1";
    }
    if ("transportItem".equals(processName)) {
      return "conveyorBelt";
    }
    if ("takeItemOffConveyorBelt".equals(processName)) {
      return "vacuumGripper-2";
    }
    if ("handleItem".equals(processName)) {
      return "multiProcessing";
    }
    if ("insertItem".equals(processName)) {
      return "highBay";
    }
    return processName;
  }

  public static String processed(int done, int total) {
    return done + " of " + total;
  }

  public static String milliseconds(long time) {
    return time + " ms";
  }

  public static String seconds(int time) {
    return time + " s";
  }

  public static String wattHours(int energy) {
    return energy + " Wh";
  }

  /** Workpieces per hour with one decimal. */
  public static String throughput(double perHour) {
    double tenths = Math.floor(perHour * 10 + 0.5);
    long whole = (long) Math.floor(tenths / 10);
    return whole + "." + (int) (tenths - whole * 10.0) + " pkg/h";
  }

  /**
   * A log of at most {@link UiConstants#MAX_LOG_LINES} lines: of a longer one the newest lines, led
   * by the number of lines skipped.
   */
  public static String shownLog(String log) {
    if (log == null || log.length() == 0) {
      return "";
    }
    String[] lines = log.split("\n");
    if (lines.length <= UiConstants.MAX_LOG_LINES) {
      return log;
    }
    int first = lines.length - (UiConstants.MAX_LOG_LINES - 1);
    int skipped = first;
    if (lines[0].endsWith(SKIPPED)) {
      int before = RunForm.wholeNumber(lines[0].substring(0, lines[0].length() - SKIPPED.length()));
      if (before >= 0) {
        // the first line counted skipped ones and is not a log line itself
        skipped = before + first - 1;
      }
    }
    StringBuilder shown = new StringBuilder(skipped + SKIPPED);
    for (int i = first; i < lines.length; i++) {
      shown.append("\n").append(lines[i]);
    }
    return shown.toString();
  }
}
