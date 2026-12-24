/* (c) https://github.com/MontiCore/monticore */

package gui.common;

import gui.logic.MachineFormat;
import umlp.jsweet.extension.annotation.Component;

@Component()
public class HighBayDetails extends HighBayDetailsTOP {

  @Override
  public String yesNo(Boolean value) {
    return MachineFormat.yesNo(value);
  }
}
