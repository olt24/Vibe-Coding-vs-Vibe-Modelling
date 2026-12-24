/* (c) https://github.com/MontiCore/monticore */

package gui.common;

import gui.logic.MachineFormat;
import umlp.jsweet.extension.annotation.Component;

@Component()
public class ConveyorBeltDetails extends ConveyorBeltDetailsTOP {

  @Override
  public String yesNo(Boolean value) {
    return MachineFormat.yesNo(value);
  }

  @Override
  public String direction(Boolean forward) {
    return MachineFormat.direction(forward);
  }
}
