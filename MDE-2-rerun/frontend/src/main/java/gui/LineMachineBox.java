package gui;

import ftdt.Colour;
import ftdt.MachineState;
import ftdt.SimPackage;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;

@Component
public class LineMachineBox extends LineMachineBoxTOP {

  @Override
  public Boolean isIdle(MachineState state) {
    return state == MachineState.IDLE;
  }

  @Override
  public Boolean isRunning(MachineState state) {
    return state == MachineState.RUNNING;
  }

  @Override
  public Boolean isOverheated(MachineState state) {
    return state == MachineState.OVERHEATED;
  }

  @Override
  public Boolean holdsRed(List<SimPackage> packages, String machineName) {
    return holdsColour(packages, machineName, Colour.RED);
  }

  @Override
  public Boolean holdsBlue(List<SimPackage> packages, String machineName) {
    return holdsColour(packages, machineName, Colour.BLUE);
  }

  @Override
  public Boolean holdsWhite(List<SimPackage> packages, String machineName) {
    return holdsColour(packages, machineName, Colour.WHITE);
  }

  /** The ID of the package the machine holds; a machine holds at most one. */
  @Override
  public String getMarkerText(List<SimPackage> packages, String machineName) {
    if (packages != null) {
      for (SimPackage candidate : packages) {
        if (isAt(candidate, machineName)) {
          return "#" + candidate.getPackageId();
        }
      }
    }
    return "";
  }

  public boolean holdsColour(List<SimPackage> packages, String machineName, Colour colour) {
    if (packages != null) {
      for (SimPackage candidate : packages) {
        if (isAt(candidate, machineName) && hasColour(candidate, colour)) {
          return true;
        }
      }
    }
    return false;
  }

  /* Methods of their own with the package as parameter, so that the box observes it. */
  public boolean isAt(SimPackage candidate, String machineName) {
    return machineName.equals(candidate.getMachineName());
  }

  public boolean hasColour(SimPackage candidate, Colour colour) {
    return candidate.getColour() == colour;
  }
}
