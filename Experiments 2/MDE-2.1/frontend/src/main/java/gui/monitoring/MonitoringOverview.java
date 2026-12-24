/* (c) https://github.com/MontiCore/monticore */

package gui.monitoring;

import dtps.MonitoringMachine;
import gui.logic.MachineOrder;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

@umlp.jsweet.extension.annotation.Component
public class MonitoringOverview extends MonitoringOverviewTOP {

  private List<MonitoringMachine> orderedMachines = new ArrayList<>();
  private List<MonitoringMachine> selection = new ArrayList<>();

  @Override
  public void init() {
    // the generated page leaves parameters without a value null
    setListViewInternal(false);
    setDetailsOpenInternal(false);
    setSelectedTopicInternal("");
    super.init();
  }

  /**
   * The machines in line order. The same list as long as machines and order are unchanged:
   * the view asks on every redraw and would otherwise rebuild its entries.
   */
  public List<MonitoringMachine> getOrderedMachines() {
    List<MonitoringMachine> sorted = MachineOrder.inLineOrder(getMachines());
    if (!MachineOrder.sameMachines(sorted, orderedMachines)) {
      orderedMachines = sorted;
    }
    return orderedMachines;
  }

  public List<MonitoringMachine> getCardMachines() {
    return getOrderedMachines();
  }

  public List<MonitoringMachine> getRowMachines() {
    return getOrderedMachines();
  }

  /** The machine of the dialog, none or one; the same list while the choice is the same. */
  public List<MonitoringMachine> getSelection() {
    List<MonitoringMachine> chosen = MachineOrder.withTopic(getMachines(), getSelectedTopic());
    if (!MachineOrder.sameMachines(chosen, selection)) {
      selection = chosen;
    }
    return selection;
  }

  public Consumer<Void> showCards() {
    return event -> setListView(false);
  }

  public Consumer<Void> showRows() {
    return event -> setListView(true);
  }

  public Consumer<Void> openFromCard(MonitoringMachine machine) {
    return openDetails(machine);
  }

  public Consumer<Void> openFromRow(MonitoringMachine machine) {
    return openDetails(machine);
  }

  private Consumer<Void> openDetails(MonitoringMachine machine) {
    return event -> {
      setSelectedTopic(machine.getMqttTopic());
      setDetailsOpen(true);
    };
  }

  public Consumer<Void> closeDetails() {
    return event -> setDetailsOpen(false);
  }
}
