/* (c) https://github.com/MontiCore/monticore */

package gui.dashboard;

import dtps.MonitoringMachine;
import gui.logic.MachineOrder;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;

@Component()
public class Dashboard extends DashboardTOP {

  @Override
  public List<MonitoringMachine> inLineOrder(List<MonitoringMachine> machines) {
    return MachineOrder.inLineOrder(machines);
  }

  @Override
  public List<MonitoringMachine> previewOf(List<MonitoringMachine> machines) {
    return MachineOrder.preview(machines);
  }
}
