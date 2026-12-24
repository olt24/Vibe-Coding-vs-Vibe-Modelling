/* (c) https://github.com/MontiCore/monticore */

package gui.common;

import dtps.MonitoringConveyorBelt;
import dtps.MonitoringHighBay;
import dtps.MonitoringMachine;
import dtps.MonitoringMultiProcessing;
import dtps.MonitoringSortingLine;
import dtps.MonitoringVacuumGripper;
import gui.logic.MachineFormat;
import umlp.jsweet.extension.annotation.Component;

@Component()
public class MachineDetails extends MachineDetailsTOP {

  @Override
  public String celsius(Double temperature) {
    return MachineFormat.celsius(temperature);
  }

  @Override
  public String number(Integer value) {
    return "" + value;
  }

  @Override
  public Boolean isSortingLine(MonitoringMachine machine) {
    return machine instanceof MonitoringSortingLine;
  }

  @Override
  public MonitoringSortingLine asSortingLine(MonitoringMachine machine) {
    return (MonitoringSortingLine) machine;
  }

  @Override
  public Boolean isVacuumGripper(MonitoringMachine machine) {
    return machine instanceof MonitoringVacuumGripper;
  }

  @Override
  public MonitoringVacuumGripper asVacuumGripper(MonitoringMachine machine) {
    return (MonitoringVacuumGripper) machine;
  }

  @Override
  public Boolean isConveyorBelt(MonitoringMachine machine) {
    return machine instanceof MonitoringConveyorBelt;
  }

  @Override
  public MonitoringConveyorBelt asConveyorBelt(MonitoringMachine machine) {
    return (MonitoringConveyorBelt) machine;
  }

  @Override
  public Boolean isMultiProcessing(MonitoringMachine machine) {
    return machine instanceof MonitoringMultiProcessing;
  }

  @Override
  public MonitoringMultiProcessing asMultiProcessing(MonitoringMachine machine) {
    return (MonitoringMultiProcessing) machine;
  }

  @Override
  public Boolean isHighBay(MonitoringMachine machine) {
    return machine instanceof MonitoringHighBay;
  }

  @Override
  public MonitoringHighBay asHighBay(MonitoringMachine machine) {
    return (MonitoringHighBay) machine;
  }
}
