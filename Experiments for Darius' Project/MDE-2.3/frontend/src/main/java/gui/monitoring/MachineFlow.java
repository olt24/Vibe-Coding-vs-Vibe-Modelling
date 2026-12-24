package gui.monitoring;

import dtps.MonitoringMachine;
import gui.logic.FlowLayout;
import gui.logic.MachineFormat;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;
import java.util.function.Consumer;

@Component
public class MachineFlow extends MachineFlowTOP {

  @Override
  public List<MonitoringMachine> getSortingLine(List<MonitoringMachine> machines) {
    return FlowLayout.withMachineId(machines, FlowLayout.SORTING_LINE);
  }

  @Override
  public List<MonitoringMachine> getFirstGripper(List<MonitoringMachine> machines) {
    return FlowLayout.withMachineId(machines, FlowLayout.FIRST_GRIPPER);
  }

  @Override
  public List<MonitoringMachine> getConveyorBelt(List<MonitoringMachine> machines) {
    return FlowLayout.withMachineId(machines, FlowLayout.CONVEYOR_BELT);
  }

  @Override
  public List<MonitoringMachine> getSecondGripper(List<MonitoringMachine> machines) {
    return FlowLayout.withMachineId(machines, FlowLayout.SECOND_GRIPPER);
  }

  @Override
  public List<MonitoringMachine> getMultiProcessing(List<MonitoringMachine> machines) {
    return FlowLayout.withMachineId(machines, FlowLayout.MULTI_PROCESSING);
  }

  @Override
  public List<MonitoringMachine> getHighBay(List<MonitoringMachine> machines) {
    return FlowLayout.withMachineId(machines, FlowLayout.HIGH_BAY);
  }

  @Override
  public String getName(MonitoringMachine machine) {
    return machine.getDisplayName();
  }

  @Override
  public String getStateName(MonitoringMachine machine) {
    return MachineFormat.stateName(machine);
  }

  @Override
  public Consumer<Void> openDetails(MonitoringMachine machine) {
    return event -> {
      setSelectedId(machine.getGemId());
      setDetailsOpen(true);
    };
  }

  /** The machine whose details the dialog shows: none or one. */
  @Override
  public List<MonitoringMachine> getSelectedMachines(List<MonitoringMachine> machines, Long selectedId) {
    return MachineFormat.withId(machines, selectedId);
  }
}
