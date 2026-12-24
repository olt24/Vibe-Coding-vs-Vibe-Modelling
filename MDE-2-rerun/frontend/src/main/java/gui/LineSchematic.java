package gui;

import ftdt.SimPackage;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;

@Component
public class LineSchematic extends LineSchematicTOP {

  @Override
  public Boolean hasPackages(List<SimPackage> packages) {
    return packages != null && packages.size() > 0;
  }

  /** A package of the legend: ID, colour and the machine holding it (MON-2). */
  @Override
  public String getLegendText(SimPackage entry) {
    return "#" + entry.getPackageId() + " " + entry.getColour().name() + " in " + entry.getMachineName();
  }
}
