package gui;

import ftdt.SimulationService;
import umlp.jsweet.extension.annotation.Component;

/**
 * The progress of the active run (SRS SIM-7): a bar, the percentage with the elapsed and total
 * simulated time, and the package figures. All values come from the singleton on every call.
 */
@Component()
public class RunProgressBlock extends RunProgressBlockTOP {

  @Override
  public String timeInfo(SimulationService service) {
    if (service == null) {
      return "";
    }
    return RunProgressLogic.timeText(service.getElapsedSimSeconds(), service.getTotalSimSeconds());
  }

  @Override
  public String fillWidth(SimulationService service) {
    if (service == null) {
      return "0%";
    }
    return RunProgressLogic.barWidth(service.getElapsedSimSeconds(), service.getTotalSimSeconds());
  }

  @Override
  public String packagesInfo(SimulationService service) {
    if (service == null) {
      return "";
    }
    return RunProgressLogic.packagesText(service.getExpectedPackages(),
        service.getGeneratedPackages(), service.getCompletedPackages(),
        service.getOverheatingEvents());
  }
}
