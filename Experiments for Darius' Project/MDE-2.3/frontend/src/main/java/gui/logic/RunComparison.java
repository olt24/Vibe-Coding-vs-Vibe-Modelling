package gui.logic;

import dtps.SimMachineResult;
import dtps.Simulation;

import java.util.ArrayList;
import java.util.List;

/**
 * What the comparison of two runs reads out (SIM-10, Table 4.3), as lines of label and value. Plain Java
 * that JSweet can transpile, testable on the JVM.
 */
public class RunComparison {

  private static final String STATUS = "Status";
  private static final String MODE = "Mode";
  private static final String DURATION = "Duration";
  private static final String TOTAL_CONSUMPTION = "Total consumption";
  private static final String AVERAGE_CONSUMPTION = "Average consumption per machine";
  private static final String AVERAGE_THROUGHPUT = "Average throughput";
  private static final String TOTAL_DOWNTIME = "Total downtime";
  private static final String PROCESSED = "Processed workpieces";
  private static final String ERRORS = "Errors";
  private static final String MACHINES = "Simulated machines";
  private static final String DOWNTIME = "Downtime";
  private static final String PLANT_DURATION = "Plant duration";
  private static final String REAL_DURATION_MS = "Real duration (ms)";
  private static final String REAL_DURATION_S = "Real duration (s)";
  private static final String CONSUMPTION = "Consumption";
  private static final String THROUGHPUT = "Throughput";

  /** The runs as they are offered for a side: newest first. */
  public static List<Simulation> choices(List<Simulation> runs) {
    return RunList.shown(runs, RunList.ALL, RunList.BY_START_TIME, RunList.DESCENDING);
  }

  /** The value by which a choice names a run. */
  public static String key(Simulation run) {
    return "" + run.getGemId();
  }

  public static String choiceText(Simulation run) {
    return run.getName() + " (ID " + run.getGemId() + ")";
  }

  /** The run with the key, as a list of none or one, to iterate over in a view. */
  public static List<Simulation> chosen(List<Simulation> runs, String key) {
    List<Simulation> found = new ArrayList<>();
    if (runs == null || key == null) {
      return found;
    }
    for (Simulation run : runs) {
      if (key(run).equals(key)) {
        found.add(run);
      }
    }
    return found;
  }

  /** The labels of the lines that describe a run. */
  public static List<String> totalLabels() {
    List<String> labels = new ArrayList<>();
    labels.add(STATUS);
    labels.add(MODE);
    labels.add(DURATION);
    labels.add(TOTAL_CONSUMPTION);
    labels.add(AVERAGE_CONSUMPTION);
    labels.add(AVERAGE_THROUGHPUT);
    labels.add(TOTAL_DOWNTIME);
    labels.add(PROCESSED);
    labels.add(ERRORS);
    labels.add(MACHINES);
    return labels;
  }

  /**
   * @param results those of the run's machines that have one
   */
  public static String total(Simulation run, List<SimMachineResult> results, String label) {
    if (STATUS.equals(label)) {
      return RunList.statusText(run);
    }
    if (MODE.equals(label)) {
      return RunList.modeText(run.isFullSimulation());
    }
    if (DURATION.equals(label)) {
      return run.getDuration() + " s";
    }
    if (TOTAL_CONSUMPTION.equals(label)) {
      return run.getTotalConsumption() + " Wh";
    }
    if (AVERAGE_CONSUMPTION.equals(label)) {
      return run.getAvgConsumption() + " Wh";
    }
    if (AVERAGE_THROUGHPUT.equals(label)) {
      return averageThroughput(results);
    }
    if (TOTAL_DOWNTIME.equals(label)) {
      return downtimeSeconds(results) + " s";
    }
    if (PROCESSED.equals(label)) {
      return "" + processed(results);
    }
    if (ERRORS.equals(label)) {
      return "" + errors(results);
    }
    return "" + run.getCountMachines();
  }

  /** The labels of the lines that describe the results of one machine. */
  public static List<String> machineLabels() {
    List<String> labels = new ArrayList<>();
    labels.add(PROCESSED);
    labels.add(ERRORS);
    labels.add(DOWNTIME);
    labels.add(PLANT_DURATION);
    labels.add(REAL_DURATION_MS);
    labels.add(REAL_DURATION_S);
    labels.add(CONSUMPTION);
    labels.add(THROUGHPUT);
    return labels;
  }

  public static String machine(SimMachineResult result, String label) {
    if (PROCESSED.equals(label)) {
      return "" + result.getProcessedPackagesCount();
    }
    if (ERRORS.equals(label)) {
      return "" + result.getErrorCount();
    }
    if (DOWNTIME.equals(label)) {
      return result.getDowntimeMs() + " ms";
    }
    if (PLANT_DURATION.equals(label)) {
      return result.getSimulatedDurationMs() + " ms";
    }
    if (REAL_DURATION_MS.equals(label)) {
      return result.getRealDurationMs() + " ms";
    }
    if (REAL_DURATION_S.equals(label)) {
      return result.getDuration() + " s";
    }
    if (CONSUMPTION.equals(label)) {
      return result.getConsumption() + " Wh";
    }
    return throughputText(result.getThroughput());
  }

  /** The mean of the unrounded throughputs of the machines that have a result, or "-" without any. */
  public static String averageThroughput(List<SimMachineResult> results) {
    if (results.isEmpty()) {
      return "-";
    }
    double sum = 0;
    for (SimMachineResult result : results) {
      sum += result.getThroughput();
    }
    return throughputText(sum / results.size());
  }

  public static String throughputText(double packagesPerHour) {
    return oneDecimal(packagesPerHour) + " pkg/h";
  }

  /** A value that is not negative with one decimal, rounded half up. */
  public static String oneDecimal(double value) {
    double tenths = Math.floor(value * 10 + 0.5);
    double whole = Math.floor(tenths / 10);
    return (long) whole + "." + (long) (tenths - whole * 10);
  }

  /** The downtime of all machines in whole seconds. */
  private static long downtimeSeconds(List<SimMachineResult> results) {
    double milliseconds = 0;
    for (SimMachineResult result : results) {
      milliseconds += result.getDowntimeMs();
    }
    return (long) Math.floor(milliseconds / 1000);
  }

  private static int processed(List<SimMachineResult> results) {
    int sum = 0;
    for (SimMachineResult result : results) {
      sum += result.getProcessedPackagesCount();
    }
    return sum;
  }

  private static int errors(List<SimMachineResult> results) {
    int sum = 0;
    for (SimMachineResult result : results) {
      sum += result.getErrorCount();
    }
    return sum;
  }
}
