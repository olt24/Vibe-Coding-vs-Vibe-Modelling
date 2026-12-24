package gui;

import ftdt.SimPackage;
import java.util.List;
import umlp.jsweet.extension.annotation.Component;

/**
 * The line schematic with the packages that are in the line (SRS MON-2): a marker inside the box
 * of the machine that holds a package, and a legend beside the schematic. The packages come from
 * the page; it passes none while no run is active, so nothing is drawn then. The helpers are one
 * per machine and without arguments, because the GUI generator reads a helper called with
 * different literal arguments as overloading.
 */
@Component
public class LineSchematic extends LineSchematicTOP {

  private String labelOf(String machine) {
    SimPackage p = PackageRules.inMachine(getSimPackages(), machine);
    return p == null ? "" : PackageRules.markerLabel(p);
  }

  private String colourOf(String machine) {
    SimPackage p = PackageRules.inMachine(getSimPackages(), machine);
    return p == null ? "" : PackageRules.colourText(p.getColour());
  }

  public String getSortingLine01Label() {
    return labelOf("SortingLine01");
  }

  public String getSortingLine01Colour() {
    return colourOf("SortingLine01");
  }

  public String getVacuumGripper02Label() {
    return labelOf("VacuumGripper02");
  }

  public String getVacuumGripper02Colour() {
    return colourOf("VacuumGripper02");
  }

  public String getConveyorBelt01Label() {
    return labelOf("ConveyorBelt01");
  }

  public String getConveyorBelt01Colour() {
    return colourOf("ConveyorBelt01");
  }

  public String getVacuumGripper01Label() {
    return labelOf("VacuumGripper01");
  }

  public String getVacuumGripper01Colour() {
    return colourOf("VacuumGripper01");
  }

  public String getMultiProcessing01Label() {
    return labelOf("MultiProcessing01");
  }

  public String getMultiProcessing01Colour() {
    return colourOf("MultiProcessing01");
  }

  public String getHighBay01Label() {
    return labelOf("HighBay01");
  }

  public String getHighBay01Colour() {
    return colourOf("HighBay01");
  }

  /** The legend: "Package 12 (RED) in VacuumGripper02" for each package in the line. */
  public List<String> getLegendLines() {
    return PackageRules.legendLines(getSimPackages());
  }

  /** Whether the legend has entries (and so shows its title). */
  public Boolean hasLegend() {
    return getLegendLines().size() > 0;
  }
}
