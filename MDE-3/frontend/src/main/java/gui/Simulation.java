package gui;

import ftdt.SimulationService;
import java.util.function.Consumer;
import umlp.jsweet.extension.annotation.Component;

/**
 * The Simulation page (SRS SIM-1 to SIM-4): the parameter form, Start and Stop and the status of
 * the run control. The form state lives in this page and is never stored; start and stop call the
 * commands of the SimulationService singleton, whose status attributes are synchronised.
 */
@Component
public class Simulation extends SimulationTOP {

  /** The run control singleton, or null if it is not there. */
  public SimulationService findService() {
    return getSimulationService();
  }

  private String[] multiplierEntries() {
    return new String[] {getSortingLine01Entry(), getVacuumGripper02Entry(),
        getConveyorBelt01Entry(), getVacuumGripper01Entry(), getMultiProcessing01Entry(),
        getHighBay01Entry()};
  }

  /** The first problem of the input, or null if the input is valid. */
  public String findError() {
    return SimulationFormRules.firstError(getDaysEntry(), getHoursEntry(), getMinutesEntry(),
        getSpeedEntry(), getIntervalEntry(), multiplierEntries());
  }

  public Boolean isRunActive() {
    SimulationService s = findService();
    if (s == null) {
      return false;
    }
    Boolean active = s.isRunActive();
    return active != null && active;
  }

  /** Start is off while a run is active or the input is invalid. */
  public Boolean isStartDisabled() {
    return isRunActive() || findError() != null;
  }

  /** Stop is only on while a run is active. */
  public Boolean isStopDisabled() {
    return !isRunActive();
  }

  public String getRunText() {
    SimulationService s = findService();
    if (s == null) {
      return "Run control is not available.";
    }
    if (isRunActive()) {
      return "A run is active (run " + s.getActiveRunId() + ").";
    }
    return "No run is active.";
  }

  /** The status message of the run control, e.g. the reason a start was rejected (SIM-3). */
  public String getStatusText() {
    SimulationService s = findService();
    if (s == null || s.getStatusMessage() == null) {
      return "";
    }
    return s.getStatusMessage();
  }

  /** Click handler of "Start run": starts a run with the entered values. */
  public Consumer<Void> startRun() {
    return v -> {
      if (findError() != null) {
        return;
      }
      String[] m = multiplierEntries();
      SimulationService.executeStartRun(
          SimulationFormRules.parseInteger(getDaysEntry()).intValue(),
          SimulationFormRules.parseInteger(getHoursEntry()).intValue(),
          SimulationFormRules.parseInteger(getMinutesEntry()).intValue(),
          SimulationFormRules.parseInteger(getSpeedEntry()).intValue(),
          SimulationFormRules.parseOneDecimal(getIntervalEntry()).doubleValue(),
          SimulationFormRules.parseOneDecimal(m[0]).doubleValue(),
          SimulationFormRules.parseOneDecimal(m[1]).doubleValue(),
          SimulationFormRules.parseOneDecimal(m[2]).doubleValue(),
          SimulationFormRules.parseOneDecimal(m[3]).doubleValue(),
          SimulationFormRules.parseOneDecimal(m[4]).doubleValue(),
          SimulationFormRules.parseOneDecimal(m[5]).doubleValue());
    };
  }

  /** Click handler of "Stop run". */
  public Consumer<Void> stopRun() {
    return v -> {
      SimulationService.executeStopRun();
    };
  }
}
