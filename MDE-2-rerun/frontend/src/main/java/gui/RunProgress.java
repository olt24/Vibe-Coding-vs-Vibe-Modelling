package gui;

import ftdt.SimulationService;
import umlp.jsweet.extension.annotation.Component;

@Component
public class RunProgress extends RunProgressTOP {

  @Override
  public String getTimeText() {
    return timeTextOf(SimulationServiceAccess.service());
  }

  @Override
  public String getFillWidth() {
    return percentOf(SimulationServiceAccess.service()) + "%";
  }

  @Override
  public String getCountsText() {
    return countsTextOf(SimulationServiceAccess.service());
  }

  /* Methods of their own with the service as parameter, so that the component observes it. */
  public String timeTextOf(SimulationService service) {
    return "Simulated time: " + duration(service.getElapsedSimSeconds()) + " of "
        + duration(service.getTotalSimSeconds()) + " (" + percentOf(service) + " %)";
  }

  public String countsTextOf(SimulationService service) {
    return "Packages: " + service.getExpectedPackages() + " expected, " + service.getGeneratedPackages()
        + " generated, " + service.getCompletedPackages() + " completed · "
        + service.getOverheatingEvents() + " overheating events";
  }

  /** Elapsed of total simulated time in percent, rounded down. */
  public int percentOf(SimulationService service) {
    double elapsed = service.getElapsedSimSeconds();
    double total = service.getTotalSimSeconds();
    if (total <= 0) {
      return 0;
    }
    return (int) Math.floor(elapsed * 100 / total);
  }

  /* Floor is spelled out, because a division of whole numbers need not round down in the browser. */
  private String duration(double seconds) {
    int minutes = (int) Math.floor(seconds / 60);
    int rest = (int) Math.floor(seconds - minutes * 60);
    return minutes + " min " + rest + " s";
  }
}
