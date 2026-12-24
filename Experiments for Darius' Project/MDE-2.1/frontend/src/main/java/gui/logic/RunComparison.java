/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.SimMachine;
import dtps.SimMachineResult;
import dtps.Simulation;

import java.util.ArrayList;
import java.util.List;

/**
 * The comparison of two runs (SRS SIM-10, Table 4.3): the rows of a side, the aggregates over the
 * machines that have a result, and the texts of a machine's results. Plain Java that also runs in
 * the browser; everything accepts {@code null} and values that have not arrived yet.
 */
public class RunComparison {

  public static final String STATUS = "Status";
  public static final String MODE = "Mode";
  public static final String DURATION = "Duration";
  public static final String TOTAL_CONSUMPTION = "Total consumption";
  public static final String AVERAGE_CONSUMPTION = "Average consumption per machine";
  public static final String AVERAGE_THROUGHPUT = "Average throughput";
  public static final String TOTAL_DOWNTIME = "Total downtime";
  public static final String PROCESSED = "Processed workpieces";
  public static final String ERRORS = "Errors";
  public static final String MACHINES = "Machines";

  /** The rows of a side, in order. */
  public static List<String> labels() {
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

  /** The text of a row for a run, with its unit; empty without a run. */
  public static String valueText(Simulation run, String label) {
    if (run == null) {
      return "";
    }
    if (STATUS.equals(label)) {
      return SimulationList.statusText(run);
    }
    if (MODE.equals(label)) {
      return SimulationList.modeText(run);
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
      return oneDecimal(averageThroughput(run)) + " pkg/h";
    }
    if (TOTAL_DOWNTIME.equals(label)) {
      return secondsText(totalDowntimeMs(run));
    }
    if (PROCESSED.equals(label)) {
      return "" + processed(run);
    }
    if (ERRORS.equals(label)) {
      return "" + errors(run);
    }
    return MACHINES.equals(label) ? "" + run.getCountMachines() : "";
  }

  // ---- the aggregates, over the machines that have a result

  /** The mean of the machines' unrounded throughput in pkg/h; 0 if no machine has a result. */
  public static double averageThroughput(Simulation run) {
    List<SimMachine> slots = slotsWithResult(run);
    if (slots.size() == 0) {
      return 0;
    }
    double sum = 0;
    for (SimMachine slot : slots) {
      sum = sum + slot.getResult().getThroughput();
    }
    return sum / slots.size();
  }

  /** The sum of the machines' downtime in ms. */
  public static long totalDowntimeMs(Simulation run) {
    long sum = 0;
    for (SimMachine slot : slotsWithResult(run)) {
      sum = sum + slot.getResult().getDowntimeMs();
    }
    return sum;
  }

  public static int processed(Simulation run) {
    int sum = 0;
    for (SimMachine slot : slotsWithResult(run)) {
      sum = sum + slot.getResult().getProcessedPackagesCount();
    }
    return sum;
  }

  public static int errors(Simulation run) {
    int sum = 0;
    for (SimMachine slot : slotsWithResult(run)) {
      sum = sum + slot.getResult().getErrorCount();
    }
    return sum;
  }

  /**
   * The slots of the run that have a result, in line order. A new list on every call; the
   * given run's slots are not changed.
   */
  public static List<SimMachine> slotsWithResult(Simulation run) {
    List<SimMachine> started = new ArrayList<>();
    if (run == null || run.getSlotsList() == null) {
      return started;
    }
    for (SimMachine slot : RunDetailText.inLineOrder(run.getSlotsList())) {
      if (slot.getResultGem().isPresent()) {
        started.add(slot);
      }
    }
    return started;
  }

  // ---- texts

  /** A number rounded half up to one decimal, written with a point: 548.58 gives 548.6. */
  public static String oneDecimal(double value) {
    long tenths = Math.round(value * 10);
    long whole = (long) Math.floor(tenths / 10.0);
    return whole + "." + (tenths - whole * 10);
  }

  /** Milliseconds as seconds: "30 s", or with one decimal when not whole, "1.5 s". */
  public static String secondsText(long ms) {
    if (ms % 1000 == 0) {
      return (long) Math.floor(ms / 1000.0) + " s";
    }
    return oneDecimal(ms / 1000.0) + " s";
  }

  // ---- one machine's results (Table 4.3)

  public static String machineKey(SimMachine slot) {
    return RunDetailText.slotKey(slot);
  }

  public static String processedOf(SimMachine slot) {
    return slot != null && slot.getResultGem().isPresent() ? "" + slot.getResult().getProcessedPackagesCount() : "";
  }

  public static String errorsOf(SimMachine slot) {
    return slot != null && slot.getResultGem().isPresent() ? "" + slot.getResult().getErrorCount() : "";
  }

  public static String downtimeMsOf(SimMachine slot) {
    return slot != null && slot.getResultGem().isPresent() ? slot.getResult().getDowntimeMs() + " ms" : "";
  }

  public static String plantMsOf(SimMachine slot) {
    return slot != null && slot.getResultGem().isPresent() ? slot.getResult().getSimulatedDurationMs() + " ms" : "";
  }

  public static String realMsOf(SimMachine slot) {
    return slot != null && slot.getResultGem().isPresent() ? slot.getResult().getRealDurationMs() + " ms" : "";
  }

  public static String realSecondsOf(SimMachine slot) {
    return slot != null && slot.getResultGem().isPresent() ? slot.getResult().getDuration() + " s" : "";
  }

  public static String consumptionOf(SimMachine slot) {
    return slot != null && slot.getResultGem().isPresent() ? slot.getResult().getConsumption() + " Wh" : "";
  }

  public static String throughputOf(SimMachine slot) {
    if (slot == null || !slot.getResultGem().isPresent()) {
      return "";
    }
    SimMachineResult result = slot.getResult();
    return oneDecimal(result.getThroughput()) + " pkg/h";
  }
}
