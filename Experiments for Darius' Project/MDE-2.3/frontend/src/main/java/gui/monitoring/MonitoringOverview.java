package gui.monitoring;

import dtps.MonitoringMachine;
import gui.logic.MachineFormat;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;
import java.util.function.Consumer;

@Component
public class MonitoringOverview extends MonitoringOverviewTOP {

  @Override
  public Boolean isListShown(Boolean listView) {
    return listView != null && listView;
  }

  @Override
  public String getToggleLabel(Boolean listView) {
    return isListShown(listView) ? "Show as cards" : "Show as list";
  }

  @Override
  public Consumer<Void> toggleView() {
    return event -> setListView(!isListShown(isListView()));
  }

  @Override
  public List<MonitoringMachine> getMachinesInLineOrder(List<MonitoringMachine> machines) {
    return MachineFormat.inLineOrder(machines);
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
