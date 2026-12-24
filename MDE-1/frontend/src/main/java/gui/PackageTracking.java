package gui;

import ftdt.SimPackage;
import ftdt.SimulationService;
import java.util.List;
import umlp.jsweet.extension.annotation.Component;

/**
 * The package tracking view (SRS SIM-8): while a run is active the most recent packages with ID,
 * colour, machine and progress, and the statistics of the service singleton; otherwise a hint.
 */
@Component()
public class PackageTracking extends PackageTrackingTOP {

  @Override
  public Boolean isTrackingActive(SimulationService service) {
    return service != null && service.isRunActive();
  }

  @Override
  public Boolean isTrackingIdle(SimulationService service) {
    return service == null || !service.isRunActive();
  }

  @Override
  public List<SimPackage> newestFirst(List<SimPackage> packages) {
    return PackageTrackingLogic.newestFirst(packages);
  }

  @Override
  public String idText(SimPackage p) {
    return "" + p.getPackageId();
  }

  @Override
  public String colourText(SimPackage p) {
    return p.getColour().name();
  }

  @Override
  public String machineText(SimPackage p) {
    return p.getMachineName();
  }

  @Override
  public String progressInfo(SimPackage p) {
    return PackageTrackingLogic.progressText(p.getProgressPercent(), p.isCompleted());
  }

  @Override
  public String colourInfo(SimulationService s) {
    if (s == null) {
      return "";
    }
    return PackageTrackingLogic.colourSummary(s.getPackagesRed(), s.getPackagesBlue(),
        s.getPackagesWhite());
  }

  @Override
  public String statisticsInfo(SimulationService s) {
    if (s == null) {
      return "";
    }
    return PackageTrackingLogic.statisticsSummary(s.getAverageLeadTimeSeconds(),
        s.getRealThroughput());
  }
}
