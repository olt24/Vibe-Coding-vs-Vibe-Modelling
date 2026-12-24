package gui.dashboard;

import dtps.MonitoringMachine;
import gui.logic.DashboardFormat;
import gui.logic.MachineFormat;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;
import java.util.function.Consumer;

@Component
public class Dashboard extends DashboardTOP {

  @Override
  public List<MonitoringMachine> getStripMachines(List<MonitoringMachine> machines) {
    return MachineFormat.inLineOrder(machines);
  }

  @Override
  public List<MonitoringMachine> getPreviewMachines(List<MonitoringMachine> machines) {
    return DashboardFormat.preview(machines);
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
  public Boolean isActive(MonitoringMachine machine) {
    return "RUNNING".equals(MachineFormat.stateName(machine));
  }

  @Override
  public Consumer<Void> openDetails(MonitoringMachine machine) {
    return event -> {
      setSelectedId(machine.getGemId());
      setDetailsOpen(true);
    };
  }

  @Override
  public List<MonitoringMachine> getSelectedMachines(List<MonitoringMachine> machines, Long selectedId) {
    return MachineFormat.withId(machines, selectedId);
  }
}
