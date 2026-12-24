/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.SimMachine;
import gui.logic.RunComparison;
import gui.logic.RunDetailText;

import java.util.ArrayList;
import java.util.List;

/**
 * The results of every machine of one run that has one. A nested component is drawn once before
 * its run has arrived: everything accepts null.
 */
@umlp.jsweet.extension.annotation.Component
public class ComparisonMachines extends ComparisonMachinesTOP {

  private List<SimMachine> slots = new ArrayList<>();

  /** The machines with a result in line order; the same list while they are the same. */
  public List<SimMachine> getSlots() {
    List<SimMachine> started = RunComparison.slotsWithResult(getRun());
    if (!RunDetailText.sameSlots(started, slots)) {
      slots = started;
    }
    return slots;
  }

  /** Names the run whose machines are listed, so that two open sides can be told apart. */
  public String getTitle() {
    String id = RunDetailText.idText(getRun());
    return id.length() == 0 ? "" : "Machines of run " + id + " - " + getRun().getName();
  }

  public String keyOf(SimMachine slot) {
    return RunComparison.machineKey(slot);
  }

  public String processedOf(SimMachine slot) {
    return RunComparison.processedOf(slot);
  }

  public String errorsOf(SimMachine slot) {
    return RunComparison.errorsOf(slot);
  }

  public String downtimeOf(SimMachine slot) {
    return RunComparison.downtimeMsOf(slot);
  }

  public String plantOf(SimMachine slot) {
    return RunComparison.plantMsOf(slot);
  }

  public String realMsOf(SimMachine slot) {
    return RunComparison.realMsOf(slot);
  }

  public String realSecondsOf(SimMachine slot) {
    return RunComparison.realSecondsOf(slot);
  }

  public String consumptionOf(SimMachine slot) {
    return RunComparison.consumptionOf(slot);
  }

  public String throughputOf(SimMachine slot) {
    return RunComparison.throughputOf(slot);
  }
}
