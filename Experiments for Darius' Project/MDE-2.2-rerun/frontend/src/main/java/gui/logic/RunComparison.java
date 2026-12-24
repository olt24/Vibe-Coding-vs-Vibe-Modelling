/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.SimMachine;
import dtps.SimMachineResult;
import dtps.Simulation;

import java.util.ArrayList;
import java.util.List;

/**
 * What the comparison of two runs computes from the results of a run's machines (SIM-10). A machine
 * that has not started has no result and does not count. JSweet-safe.
 */
public class RunComparison {

  public static final String NOT_AVAILABLE = "not available";

  /** The mean of the unrounded throughputs of the machines with a result, or -1 if there is none. */
  public static double averageThroughput(Simulation run) {
    double sum = 0;
    int count = 0;
    for (SimMachineResult result : results(run)) {
      sum += result.getThroughput();
      count++;
    }
    return count == 0 ? -1 : sum / count;
  }

  public static String throughputText(Simulation run) {
    double average = averageThroughput(run);
    return average < 0 ? NOT_AVAILABLE : RunDetailsText.throughput(average);
  }

  public static long downtimeMs(Simulation run) {
    long sum = 0;
    for (SimMachineResult result : results(run)) {
      sum += result.getDowntimeMs();
    }
    return sum;
  }

  public static int processed(Simulation run) {
    int sum = 0;
    for (SimMachineResult result : results(run)) {
      sum += result.getProcessedPackagesCount();
    }
    return sum;
  }

  public static int errors(Simulation run) {
    int sum = 0;
    for (SimMachineResult result : results(run)) {
      sum += result.getErrorCount();
    }
    return sum;
  }

  /** A time in ms as seconds, with only as many decimals as it needs. */
  public static String inSeconds(long time) {
    String text = "" + (time / 1000);
    int rest = (int) (time % 1000);
    if (rest != 0) {
      String decimals = ("" + (1000 + rest)).substring(1);
      while (decimals.endsWith("0")) {
        decimals = decimals.substring(0, decimals.length() - 1);
      }
      text = text + "." + decimals;
    }
    return text + " s";
  }

  /** How a run is offered for choosing; nothing in it changes while it runs. */
  public static String label(Simulation run) {
    return run.getName() + " (ID " + run.getSimulationId() + ")";
  }

  /** The run with the identifier, as a list of one, or an empty list. */
  public static List<Simulation> chosen(List<Simulation> runs, String simulationId) {
    List<Simulation> chosen = new ArrayList<>();
    if (runs != null) {
      for (Simulation run : runs) {
        if (run.getSimulationId().equals(simulationId)) {
          chosen.add(run);
        }
      }
    }
    return chosen;
  }

  private static List<SimMachineResult> results(Simulation run) {
    List<SimMachineResult> results = new ArrayList<>();
    if (run != null) {
      for (SimMachine slot : run.getSlotsList()) {
        if (slot.isPresentResult()) {
          results.add(slot.getResult());
        }
      }
    }
    return results;
  }
}
