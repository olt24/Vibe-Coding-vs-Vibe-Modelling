/* (c) https://github.com/MontiCore/monticore */

package gui.common;

import gui.logic.MachineText;

/** One method per state, because the GUI generator allows no method with a changing argument. */
@umlp.jsweet.extension.annotation.Component
public class StateBadge extends StateBadgeTOP {

  public Boolean showsStopped() {
    return isIn("STOPPED");
  }

  public Boolean showsRunning() {
    return isIn("RUNNING");
  }

  public Boolean showsUninitializedIdle() {
    return isIn("UNINITIALIZED_IDLE");
  }

  public Boolean showsInitializedIdle() {
    return isIn("INITIALIZED_IDLE");
  }

  public Boolean showsUninitializedActive() {
    return isIn("UNINITIALIZED_ACTIVE");
  }

  public Boolean showsInitializedActive() {
    return isIn("INITIALIZED_ACTIVE");
  }

  public Boolean showsError() {
    return isIn("ERROR");
  }

  private boolean isIn(String name) {
    // a nested component is drawn once before its machine has arrived
    return getMachine() != null && MachineText.stateName(getMachine().getState()).equals(name);
  }
}
