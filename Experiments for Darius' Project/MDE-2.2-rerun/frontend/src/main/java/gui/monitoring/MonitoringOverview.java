/* (c) https://github.com/MontiCore/monticore */

package gui.monitoring;

import dtps.MonitoringMachine;
import gui.logic.MachineOrder;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;
import java.util.function.Consumer;

@Component()
public class MonitoringOverview extends MonitoringOverviewTOP {

  @Override
  public List<MonitoringMachine> inLineOrder(List<MonitoringMachine> machines) {
    return MachineOrder.inLineOrder(machines);
  }

  @Override
  public Consumer<Void> showCards() {
    return event -> setListView(false);
  }

  @Override
  public Consumer<Void> showList() {
    return event -> setListView(true);
  }
}
