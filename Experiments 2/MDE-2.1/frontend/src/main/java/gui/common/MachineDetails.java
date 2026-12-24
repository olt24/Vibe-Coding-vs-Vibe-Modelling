/* (c) https://github.com/MontiCore/monticore */

package gui.common;

import dtps.MonitoringMachine;
import gui.logic.MachineText;

import java.util.ArrayList;
import java.util.List;

@umlp.jsweet.extension.annotation.Component
public class MachineDetails extends MachineDetailsTOP {

  private MonitoringMachine labelledMachine;
  private List<String> detailLabels;

  /**
   * The labels for the shown machine. The same list as long as the machine is the same:
   * the view asks on every redraw and would otherwise rebuild its rows.
   */
  public List<String> getDetailLabels() {
    MonitoringMachine machine = getMachine();
    if (detailLabels == null || labelledMachine != machine) {
      labelledMachine = machine;
      // a nested component is drawn once before its machine has arrived
      detailLabels = machine == null ? new ArrayList<>() : MachineText.detailLabels(machine);
    }
    return detailLabels;
  }

  public String getDetailText(String label) {
    return getMachine() == null ? "" : MachineText.detailValue(getMachine(), label);
  }
}
