package gui;

import ftdt.SimPackage;
import ftdt.SimulationService;
import java.util.List;
import umlp.jsweet.extension.annotation.Component;

/**
 * The package tracking page (SRS SIM-8): while a run is active the packages of the run, newest
 * first, and the statistics of the run from the SimulationService singleton; otherwise a hint.
 * Lists are rebuilt on every call and never mutated in place.
 */
@Component
public class PackageTracking extends PackageTrackingTOP {

  public SimulationService findService() {
    return getSimulationService();
  }

  public Boolean isRunActive() {
    SimulationService s = findService();
    if (s == null) {
      return false;
    }
    Boolean active = s.isRunActive();
    return active != null && active;
  }

  /** The packages of the run, highest ID first (at most the last 100 exist). */
  public List<SimPackage> getRows() {
    return PackageRules.newestFirst(getSimPackages());
  }

  public String getIdText(SimPackage p) {
    return String.valueOf(p.getPackageId());
  }

  public String getColourOf(SimPackage p) {
    return PackageRules.colourText(p.getColour());
  }

  public String getMachineOf(SimPackage p) {
    return p.getMachineName();
  }

  public String getProgressOf(SimPackage p) {
    Integer percent = p.getProgressPercent();
    return PackageRules.progressText(percent == null ? 0 : percent);
  }

  private int count(Integer value) {
    return value == null ? 0 : value;
  }

  /** "Packages per colour: red 12, blue 10, white 9". */
  public String getColourCountsText() {
    SimulationService s = findService();
    if (s == null) {
      return "Packages per colour: red 0, blue 0, white 0";
    }
    return "Packages per colour: red " + count(s.getPackagesRed()) + ", blue "
        + count(s.getPackagesBlue()) + ", white " + count(s.getPackagesWhite());
  }

  /** "Average lead time: 173.3 s". */
  public String getLeadTimeText() {
    SimulationService s = findService();
    Double seconds = s == null ? null : s.getAverageLeadTimeSeconds();
    return "Average lead time: " + PackageRules.leadTimeText(seconds == null ? 0 : seconds);
  }

  /** "Real throughput: 36.0 packages/h". */
  public String getThroughputText() {
    SimulationService s = findService();
    Double perHour = s == null ? null : s.getRealThroughput();
    return "Real throughput: " + PackageRules.throughputText(perHour == null ? 0 : perHour);
  }
}
