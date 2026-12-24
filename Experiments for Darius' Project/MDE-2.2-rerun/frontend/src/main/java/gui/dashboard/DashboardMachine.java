/* (c) https://github.com/MontiCore/monticore */

package gui.dashboard;

import dtps.MachineState;
import umlp.jsweet.extension.annotation.Component;

@Component()
public class DashboardMachine extends DashboardMachineTOP {

  @Override
  public Boolean isActive(MachineState state) {
    return state == MachineState.RUNNING;
  }
}
