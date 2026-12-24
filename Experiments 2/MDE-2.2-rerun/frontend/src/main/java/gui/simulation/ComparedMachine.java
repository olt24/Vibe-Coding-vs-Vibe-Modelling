/* (c) https://github.com/MontiCore/monticore */

package gui.simulation;

import dtps.SimMachine;
import gui.logic.RunDetailsText;
import umlp.jsweet.extension.annotation.Component;

@Component()
public class ComparedMachine extends ComparedMachineTOP {

  @Override
  public String keyOf(String processName) {
    return RunDetailsText.slotKey(processName);
  }

  @Override
  public Boolean hasResult(SimMachine slot) {
    return slot.isPresentResult();
  }
}
