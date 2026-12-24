package gui;

import ftdt.MachineState;
import umlp.jsweet.extension.annotation.Component;

/**
 * One machine of the line schematic. The component draws exactly one of three variants, chosen
 * with the predicates below: grey for IDLE, green for RUNNING, red for OVERHEATED. An unknown
 * state counts as IDLE, so one variant is always drawn.
 */
@Component
public class MachineBox extends MachineBoxTOP {

  public Boolean isRunning() {
    return getState() == MachineState.RUNNING;
  }

  public Boolean isOverheated() {
    return getState() == MachineState.OVERHEATED;
  }

  public Boolean isIdle() {
    return !isRunning() && !isOverheated();
  }

  /** Whether the machine holds a package that is shown as a marker. */
  public Boolean hasPackage() {
    String label = getPackageLabel();
    return label != null && label.length() > 0;
  }

  /** The state as text (transpiled enums would print as numbers). */
  public String getStateText() {
    if (isRunning()) {
      return "RUNNING";
    }
    if (isOverheated()) {
      return "OVERHEATED";
    }
    return "IDLE";
  }
}
