package gui;

import ftdt.SimulationService;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;
import java.util.function.Consumer;

@Component
public class Simulation extends SimulationTOP {

  /** Takes over suggested parameters, if the page was opened to use them (OPT-5). */
  @Override
  public void init() {
    super.init();
    if (SuggestionPrefill.isOffered()) {
      List<String> entries = SuggestionPrefill.take();
      setSimulationDays(entries.get(0));
      setSimulationHours(entries.get(1));
      setSimulationMinutes(entries.get(2));
      setSpeedMultiplier(entries.get(3));
      setPackageGenerationInterval(entries.get(4));
      setMSortingLine01(entries.get(5));
      setMVacuumGripper02(entries.get(6));
      setMConveyorBelt01(entries.get(7));
      setMVacuumGripper01(entries.get(8));
      setMMultiProcessing01(entries.get(9));
      setMHighBay01(entries.get(10));
    }
  }

  @Override
  public Boolean isStartDisabled(String days, String hours, String minutes, String speed, String interval,
                                 String sortingLine01, String vacuumGripper02, String conveyorBelt01,
                                 String vacuumGripper01, String multiProcessing01, String highBay01) {
    boolean active = isActive(SimulationServiceAccess.service());
    boolean allowed = areAllowed(days, hours, minutes, speed, interval, sortingLine01, vacuumGripper02,
        conveyorBelt01, vacuumGripper01, multiProcessing01, highBay01);
    return active || !allowed;
  }

  @Override
  public Boolean isStopDisabled() {
    return !isActive(SimulationServiceAccess.service());
  }

  @Override
  public Boolean isProgressShown() {
    return isActive(SimulationServiceAccess.service());
  }

  /** Why the last request was rejected. */
  @Override
  public String getStatusText() {
    return statusOf(SimulationServiceAccess.service());
  }

  /* Methods of their own with the service as parameter, so that the page observes what it shows. */
  public boolean isActive(SimulationService service) {
    return service.isRunActive();
  }

  public String statusOf(SimulationService service) {
    return service.getStatusMessage();
  }

  /** Sets all eleven parameters to the defaults of SRS Table 3.2 (SIM-2). */
  @Override
  public Consumer<Void> restoreDefaults() {
    return unused -> {
      setSimulationDays(RunInput.DEFAULT_DAYS);
      setSimulationHours(RunInput.DEFAULT_HOURS);
      setSimulationMinutes(RunInput.DEFAULT_MINUTES);
      setSpeedMultiplier(RunInput.DEFAULT_SPEED);
      setPackageGenerationInterval(RunInput.DEFAULT_INTERVAL);
      setMSortingLine01(RunInput.DEFAULT_MULTIPLIER);
      setMVacuumGripper02(RunInput.DEFAULT_MULTIPLIER);
      setMConveyorBelt01(RunInput.DEFAULT_MULTIPLIER);
      setMVacuumGripper01(RunInput.DEFAULT_MULTIPLIER);
      setMMultiProcessing01(RunInput.DEFAULT_MULTIPLIER);
      setMHighBay01(RunInput.DEFAULT_MULTIPLIER);
    };
  }

  @Override
  public Consumer<Void> startSimulation() {
    return unused -> {
      if (areAllowed(getSimulationDays(), getSimulationHours(), getSimulationMinutes(), getSpeedMultiplier(),
          getPackageGenerationInterval(), getMSortingLine01(), getMVacuumGripper02(), getMConveyorBelt01(),
          getMVacuumGripper01(), getMMultiProcessing01(), getMHighBay01())) {
        // whether the run starts shows on the service
        SimulationService.executeStartRun(
            RunInput.whole(getSimulationDays()),
            RunInput.whole(getSimulationHours()),
            RunInput.whole(getSimulationMinutes()),
            RunInput.whole(getSpeedMultiplier()),
            RunInput.decimal(getPackageGenerationInterval()),
            RunInput.decimal(getMSortingLine01()),
            RunInput.decimal(getMVacuumGripper02()),
            RunInput.decimal(getMConveyorBelt01()),
            RunInput.decimal(getMVacuumGripper01()),
            RunInput.decimal(getMMultiProcessing01()),
            RunInput.decimal(getMHighBay01()));
      }
    };
  }

  @Override
  public Consumer<Void> stopSimulation() {
    return unused -> SimulationService.executeStopRun();
  }

  private boolean areAllowed(String days, String hours, String minutes, String speed, String interval,
                             String sortingLine01, String vacuumGripper02, String conveyorBelt01,
                             String vacuumGripper01, String multiProcessing01, String highBay01) {
    return RunInput.isDurationValid(days, hours, minutes)
        && RunInput.isValid(RunInput.SPEED, speed)
        && RunInput.isValid(RunInput.INTERVAL, interval)
        && RunInput.isValid(RunInput.MULTIPLIER, sortingLine01)
        && RunInput.isValid(RunInput.MULTIPLIER, vacuumGripper02)
        && RunInput.isValid(RunInput.MULTIPLIER, conveyorBelt01)
        && RunInput.isValid(RunInput.MULTIPLIER, vacuumGripper01)
        && RunInput.isValid(RunInput.MULTIPLIER, multiProcessing01)
        && RunInput.isValid(RunInput.MULTIPLIER, highBay01);
  }
}
