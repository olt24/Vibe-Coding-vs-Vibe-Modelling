package gui.common;

import dtps.MonitoringMachine;
import gui.logic.MachineFormat;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;

@Component
public class MachineDetails extends MachineDetailsTOP {

  @Override
  public String getTitle(MonitoringMachine machine) {
    return machine.getDisplayName();
  }

  @Override
  public String getStateName(MonitoringMachine machine) {
    return MachineFormat.stateName(machine);
  }

  @Override
  public List<String> getDetailLabels(MonitoringMachine machine) {
    return MachineFormat.labels(machine);
  }

  @Override
  public String getDetailValue(MonitoringMachine machine, String label) {
    return MachineFormat.value(machine, label);
  }
}
