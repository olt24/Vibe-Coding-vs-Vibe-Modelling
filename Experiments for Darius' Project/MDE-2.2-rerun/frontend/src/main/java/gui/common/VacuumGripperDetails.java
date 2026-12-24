/* (c) https://github.com/MontiCore/monticore */

package gui.common;

import gui.logic.MachineFormat;
import umlp.jsweet.extension.annotation.Component;

@Component()
public class VacuumGripperDetails extends VacuumGripperDetailsTOP {

  @Override
  public String yesNo(Boolean value) {
    return MachineFormat.yesNo(value);
  }

  @Override
  public String vertical(Boolean up, Boolean down) {
    return MachineFormat.axis(up, down, "up", "down");
  }

  @Override
  public String turning(Boolean right, Boolean left) {
    return MachineFormat.axis(right, left, "right", "left");
  }

  @Override
  public String arm(Boolean out, Boolean in) {
    return MachineFormat.axis(out, in, "out", "in");
  }

  @Override
  public String degrees(Double angle) {
    return MachineFormat.degrees(angle);
  }

  @Override
  public String millimetres(Integer length) {
    return MachineFormat.millimetres(length);
  }
}
