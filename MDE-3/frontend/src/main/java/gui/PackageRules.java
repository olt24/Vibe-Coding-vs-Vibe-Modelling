package gui;

import ftdt.Colour;
import ftdt.SimPackage;
import java.util.ArrayList;
import java.util.List;

/**
 * Texts and orderings for the package display (SRS SIM-8, MON-2): the tracking table, the
 * markers in the schematic and the legend. Plain static code transpiled by JSweet: no streams,
 * no comparators, enums are printed by hand because transpiled enums print as numbers. Every
 * list it returns is new and never mutated afterwards.
 */
public final class PackageRules {

  /** Machine names in process order (SRS Table 1.2). */
  private static final String[] PROCESS_ORDER = SimulationFormRules.MACHINES;

  private PackageRules() {
  }

  /** "RED", "BLUE", "WHITE" or "NONE". */
  public static String colourText(Colour colour) {
    if (colour == Colour.RED) {
      return "RED";
    }
    if (colour == Colour.BLUE) {
      return "BLUE";
    }
    if (colour == Colour.WHITE) {
      return "WHITE";
    }
    return "NONE";
  }

  /** "67 %". */
  public static String progressText(int percent) {
    return percent + " %";
  }

  /** "#12". */
  public static String markerLabel(SimPackage p) {
    return "#" + p.getPackageId();
  }

  /** A fresh list of the packages with the highest ID first. */
  public static List<SimPackage> newestFirst(List<SimPackage> packages) {
    List<SimPackage> sorted = new ArrayList<SimPackage>();
    if (packages == null) {
      return sorted;
    }
    for (int i = 0; i < packages.size(); i++) {
      SimPackage p = packages.get(i);
      long id = p.getPackageId();
      int at = 0;
      while (at < sorted.size() && sorted.get(at).getPackageId() > id) {
        at++;
      }
      sorted.add(at, p);
    }
    return sorted;
  }

  /** The package in the line that a machine holds, or null; completed packages are not in the line. */
  public static SimPackage inMachine(List<SimPackage> packages, String machine) {
    if (packages == null) {
      return null;
    }
    SimPackage found = null;
    for (int i = 0; i < packages.size(); i++) {
      SimPackage p = packages.get(i);
      if (!isCompleted(p) && machine.equals(p.getMachineName())) {
        if (found == null || p.getPackageId() > found.getPackageId()) {
          found = p;
        }
      }
    }
    return found;
  }

  /**
   * One legend line per package in the line, in process order of the machine holding it:
   * "Package 12 (RED) in VacuumGripper02".
   */
  public static List<String> legendLines(List<SimPackage> packages) {
    List<String> lines = new ArrayList<String>();
    for (int m = 0; m < PROCESS_ORDER.length; m++) {
      SimPackage p = inMachine(packages, PROCESS_ORDER[m]);
      if (p != null) {
        lines.add("Package " + p.getPackageId() + " (" + colourText(p.getColour()) + ") in "
            + PROCESS_ORDER[m]);
      }
    }
    return lines;
  }

  /** The average lead time as "173.3 s". */
  public static String leadTimeText(double seconds) {
    return SimulationFormRules.oneDecimal(seconds < 0 ? 0 : seconds) + " s";
  }

  /** The real throughput as "36.0 packages/h". */
  public static String throughputText(double perHour) {
    return SimulationFormRules.oneDecimal(perHour < 0 ? 0 : perHour) + " packages/h";
  }

  private static boolean isCompleted(SimPackage p) {
    Boolean completed = p.isCompleted();
    return completed != null && completed;
  }
}
