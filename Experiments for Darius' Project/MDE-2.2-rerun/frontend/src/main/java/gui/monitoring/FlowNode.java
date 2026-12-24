/* (c) https://github.com/MontiCore/monticore */

package gui.monitoring;

import dtps.MonitoringMachine;
import gui.logic.MachineOrder;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;

@Component()
public class FlowNode extends FlowNodeTOP {

  @Override
  public Boolean hasMachine(List<MonitoringMachine> machines, Integer linePosition) {
    return MachineOrder.atLinePosition(machines, linePosition) != null;
  }

  @Override
  public MonitoringMachine machineAt(List<MonitoringMachine> machines, Integer linePosition) {
    return MachineOrder.atLinePosition(machines, linePosition);
  }
}
