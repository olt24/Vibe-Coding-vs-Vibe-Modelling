package gui;

import ftdt.Colour;
import ftdt.SimPackage;
import java.util.ArrayList;
import java.util.List;

/**
 * The selection and the texts of the package tracking view and of the markers and the legend of
 * the schematic (SRS SIM-8, MON-2). Plain Java that is transpiled for the browser: loops instead
 * of streams, no String.format, no Comparator. Only Java code calls the static methods; the .gui
 * files go through instance helpers of the HWC classes. Every method builds fresh lists and never
 * changes the list it is given.
 */
public final class PackageTrackingLogic {

  /** The marker drawn for one package in the box of its machine. */
  public static final String MARKER = "●";

  private PackageTrackingLogic() {
  }

  /** A copy of the packages ordered by id, newest (highest id) first. */
  public static List<SimPackage> newestFirst(List<SimPackage> packages) {
    List<SimPackage> result = new ArrayList<SimPackage>();
    if (packages == null) {
      return result;
    }
    for (int i = 0; i < packages.size(); i++) {
      SimPackage p = packages.get(i);
      int at = result.size();
      while (at > 0 && result.get(at - 1).getPackageId() < p.getPackageId()) {
        at--;
      }
      result.add(at, p);
    }
    return result;
  }

  /**
   * A fresh list with the added package; the given list may already contain it (the generated
   * list of the Java side is live), then it is not added twice. The list the browser holds is a
   * copy taken at start, so the pages replace it with a fresh list on every change.
   */
  public static List<SimPackage> withAdded(List<SimPackage> current, SimPackage added) {
    List<SimPackage> result = new ArrayList<SimPackage>();
    boolean known = false;
    if (current != null) {
      for (int i = 0; i < current.size(); i++) {
        SimPackage p = current.get(i);
        result.add(p);
        if (p.getGemId() == added.getGemId()) {
          known = true;
        }
      }
    }
    if (!known) {
      result.add(added);
    }
    return result;
  }

  /** A fresh list without the package with the given GemId. */
  public static List<SimPackage> without(List<SimPackage> current, long gemId) {
    List<SimPackage> result = new ArrayList<SimPackage>();
    if (current != null) {
      for (int i = 0; i < current.size(); i++) {
        SimPackage p = current.get(i);
        if (p.getGemId() != gemId) {
          result.add(p);
        }
      }
    }
    return result;
  }

  /** The packages in the line (not completed) ordered by id, oldest first. */
  public static List<SimPackage> inTheLine(List<SimPackage> packages) {
    List<SimPackage> result = new ArrayList<SimPackage>();
    if (packages == null) {
      return result;
    }
    for (int i = 0; i < packages.size(); i++) {
      SimPackage p = packages.get(i);
      if (p.isCompleted()) {
        continue;
      }
      int at = result.size();
      while (at > 0 && result.get(at - 1).getPackageId() > p.getPackageId()) {
        at--;
      }
      result.add(at, p);
    }
    return result;
  }

  /** One marker glyph per package of the colour in the machine; empty without a run. */
  public static String markers(String machine, Colour colour, List<SimPackage> packages,
      boolean runActive) {
    String text = "";
    if (!runActive) {
      return text;
    }
    List<SimPackage> line = inTheLine(packages);
    for (int i = 0; i < line.size(); i++) {
      SimPackage p = line.get(i);
      if (p.getColour() == colour && machine != null && machine.equals(p.getMachineName())) {
        text = text + MARKER;
      }
    }
    return text;
  }

  /** The legend entries, for example {@code Package 12 (RED) in ConveyorBelt01}. */
  public static List<String> legendLines(List<SimPackage> packages, boolean runActive) {
    List<String> lines = new ArrayList<String>();
    if (!runActive) {
      return lines;
    }
    List<SimPackage> line = inTheLine(packages);
    for (int i = 0; i < line.size(); i++) {
      SimPackage p = line.get(i);
      lines.add(MARKER + " Package " + p.getPackageId() + " (" + p.getColour().name() + ") in "
          + p.getMachineName());
    }
    return lines;
  }

  /** For example {@code 50 %} or {@code 100 % (completed)}. */
  public static String progressText(int percent, boolean completed) {
    return percent + " %" + (completed ? " (completed)" : "");
  }

  /** A number with one decimal, for example 12.3; values are not negative. */
  public static String oneDecimal(double value) {
    long tenths = Math.round(value * 10.0);
    if (tenths < 0) {
      tenths = 0;
    }
    return (tenths / 10) + "." + (tenths % 10);
  }

  public static String colourSummary(int red, int blue, int white) {
    return "Packages per colour: red " + red + ", blue " + blue + ", white " + white;
  }

  public static String statisticsSummary(double averageLeadTimeSeconds, double throughputPerHour) {
    return "Average lead time: " + oneDecimal(averageLeadTimeSeconds) + " s, real throughput: "
        + oneDecimal(throughputPerHour) + " packages per hour";
  }
}
