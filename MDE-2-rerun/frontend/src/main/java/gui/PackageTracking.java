package gui;

import ftdt.SimPackage;
import ftdt.SimulationService;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;

@Component
public class PackageTracking extends PackageTrackingTOP {

  @Override
  public Boolean isRunActive() {
    return activeOf(SimulationServiceAccess.service());
  }

  @Override
  public Boolean isNoRun() {
    return !activeOf(SimulationServiceAccess.service());
  }

  @Override
  public String getColourText() {
    return coloursOf(SimulationServiceAccess.service());
  }

  @Override
  public String getLeadTimeText() {
    return leadTimeOf(SimulationServiceAccess.service());
  }

  @Override
  public String getThroughputText() {
    return throughputOf(SimulationServiceAccess.service());
  }

  /* Methods of their own with the service as parameter, so that the page observes it. */
  public boolean activeOf(SimulationService service) {
    return service.isRunActive();
  }

  public String coloursOf(SimulationService service) {
    return "Red " + service.getPackagesRed() + " · Blue " + service.getPackagesBlue()
        + " · White " + service.getPackagesWhite();
  }

  public String leadTimeOf(SimulationService service) {
    return "Average lead time: " + oneDecimal(service.getAverageLeadTimeSeconds()) + " s";
  }

  public String throughputOf(SimulationService service) {
    return "Real throughput: " + oneDecimal(service.getRealThroughput()) + " packages/h";
  }

  /** The tracked packages, newest first. */
  @Override
  public List<SimPackage> getListed(List<SimPackage> simPackages) {
    return Packages.newestFirst(simPackages);
  }

  @Override
  public String getIdText(SimPackage shown) {
    return "#" + shown.getPackageId();
  }

  @Override
  public String getColourName(SimPackage shown) {
    return shown.getColour().name();
  }

  @Override
  public String getMachineText(SimPackage shown) {
    return shown.getMachineName();
  }

  @Override
  public String getProgressText(SimPackage shown) {
    return shown.getProgressPercent() + " %";
  }

  /* A non-negative number with one decimal; floor is spelled out for the browser. */
  private String oneDecimal(double value) {
    int tenths = (int) Math.round(value * 10);
    int whole = (int) Math.floor(tenths / 10.0);
    return whole + "." + (tenths - whole * 10);
  }
}
