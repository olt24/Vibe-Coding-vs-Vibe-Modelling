package gui;

import ftdt.Colour;
import ftdt.MachineState;
import ftdt.SimPackage;
import java.util.ArrayList;
import java.util.List;
import umlp.jsweet.extension.annotation.Component;

/**
 * The schematic of the line: the six machines in process order (SRS Table 1.2 and Figure 2), each
 * coloured by its state. The component only knows the six states it is given, so states of
 * simulated twins can be passed the same way as states of live twins.
 */
@Component()
public class LineSchematic extends LineSchematicTOP {

  /** Machines in process order (SRS Table 1.2). */
  private static final String[] PROCESS_ORDER = {
      "SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"
  };

  @Override
  public List<String> getMachineNames() {
    List<String> names = new ArrayList<String>();
    for (int i = 0; i < PROCESS_ORDER.length; i++) {
      names.add(PROCESS_ORDER[i]);
    }
    return names;
  }

  @Override
  public Boolean isRunning(String machine, MachineState sortingLine, MachineState gripper2,
      MachineState belt, MachineState gripper1, MachineState multi, MachineState highBay) {
    return stateFor(machine, sortingLine, gripper2, belt, gripper1, multi, highBay)
        == MachineState.RUNNING;
  }

  @Override
  public Boolean isOverheated(String machine, MachineState sortingLine, MachineState gripper2,
      MachineState belt, MachineState gripper1, MachineState multi, MachineState highBay) {
    return stateFor(machine, sortingLine, gripper2, belt, gripper1, multi, highBay)
        == MachineState.OVERHEATED;
  }

  /** An arrow follows every box except the last. */
  @Override
  public Boolean showArrow(String machine) {
    return !PROCESS_ORDER[PROCESS_ORDER.length - 1].equals(machine);
  }

  /** Markers of the red packages in the machine (one glyph each); empty without a run. */
  @Override
  public String markersRed(String machine, List<SimPackage> packages, Boolean runActive) {
    return PackageTrackingLogic.markers(machine, Colour.RED, packages, active(runActive));
  }

  @Override
  public String markersBlue(String machine, List<SimPackage> packages, Boolean runActive) {
    return PackageTrackingLogic.markers(machine, Colour.BLUE, packages, active(runActive));
  }

  @Override
  public String markersWhite(String machine, List<SimPackage> packages, Boolean runActive) {
    return PackageTrackingLogic.markers(machine, Colour.WHITE, packages, active(runActive));
  }

  private boolean active(Boolean runActive) {
    return runActive != null && runActive;
  }

  /** The legend: each package in the line with its colour and the machine holding it. */
  @Override
  public List<String> legendEntries(List<SimPackage> packages, Boolean runActive) {
    return PackageTrackingLogic.legendLines(packages, active(runActive));
  }

  /** The second link of the package path: VacuumGripper01 carries the package twice. */
  @Override
  public String getLinkText() {
    return "VacuumGripper01 -> HighBay01 (second link: the package is carried twice)";
  }

  /** The state of the machine, or null if the machine is unknown or has no state. */
  private MachineState stateFor(String machine, MachineState sortingLine, MachineState gripper2,
      MachineState belt, MachineState gripper1, MachineState multi, MachineState highBay) {
    if (PROCESS_ORDER[0].equals(machine)) {
      return sortingLine;
    }
    if (PROCESS_ORDER[1].equals(machine)) {
      return gripper2;
    }
    if (PROCESS_ORDER[2].equals(machine)) {
      return belt;
    }
    if (PROCESS_ORDER[3].equals(machine)) {
      return gripper1;
    }
    if (PROCESS_ORDER[4].equals(machine)) {
      return multi;
    }
    if (PROCESS_ORDER[5].equals(machine)) {
      return highBay;
    }
    return null;
  }
}
