/* (c) https://github.com/MontiCore/monticore */

package gui.monitoring;

import dtps.MonitoringMachine;
import gui.logic.MachineOrder;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

/**
 * The machine flow. A node asks for its machine, none or one, by its position in the line;
 * the GUI generator allows one call site per method, hence a list and a click method per node.
 * A list is replaced only when its content changes, so that the view does not rebuild a node.
 */
@umlp.jsweet.extension.annotation.Component
public class MachineFlow extends MachineFlowTOP {

  private static final int NODES = 6;

  private final List<List<MonitoringMachine>> nodes = new ArrayList<>();
  private List<MonitoringMachine> selection = new ArrayList<>();

  @Override
  public void init() {
    // the generated page leaves parameters without a value null
    setDetailsOpenInternal(false);
    setSelectedTopicInternal("");
    super.init();
  }

  /** The machine at a position of the line, 0 to 5 in the order of SRS Table 1.2. */
  private List<MonitoringMachine> node(int position) {
    while (nodes.size() < NODES) {
      nodes.add(new ArrayList<>());
    }
    List<MonitoringMachine> found = MachineOrder.withMachineId(getMachines(), MachineOrder.lineId(position));
    if (!MachineOrder.sameMachines(found, nodes.get(position))) {
      nodes.set(position, found);
    }
    return nodes.get(position);
  }

  public List<MonitoringMachine> getSortingLine() {
    return node(0);
  }

  public List<MonitoringMachine> getFirstGripper() {
    return node(1);
  }

  public List<MonitoringMachine> getBelt() {
    return node(2);
  }

  public List<MonitoringMachine> getSecondGripper() {
    return node(3);
  }

  public List<MonitoringMachine> getOven() {
    return node(4);
  }

  public List<MonitoringMachine> getHighBay() {
    return node(5);
  }

  /** The machine of the dialog, none or one. */
  public List<MonitoringMachine> getSelection() {
    List<MonitoringMachine> chosen = MachineOrder.withTopic(getMachines(), getSelectedTopic());
    if (!MachineOrder.sameMachines(chosen, selection)) {
      selection = chosen;
    }
    return selection;
  }

  public Consumer<Void> openSortingLine(MonitoringMachine machine) {
    return openDetails(machine);
  }

  public Consumer<Void> openFirstGripper(MonitoringMachine machine) {
    return openDetails(machine);
  }

  public Consumer<Void> openBelt(MonitoringMachine machine) {
    return openDetails(machine);
  }

  public Consumer<Void> openSecondGripper(MonitoringMachine machine) {
    return openDetails(machine);
  }

  public Consumer<Void> openOven(MonitoringMachine machine) {
    return openDetails(machine);
  }

  public Consumer<Void> openHighBay(MonitoringMachine machine) {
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
