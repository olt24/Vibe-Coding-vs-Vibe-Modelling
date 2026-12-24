package gui;

import ftdt.SimPackage;
import ftdt.SimulationService;
import ftdt.commands.StartRun;
import ftdt.commands.StopRun;
import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;
import umlp.backendrte.command.CommandManager;
import umlp.jsweet.extension.annotation.Component;

/**
 * The simulation page (SRS SIM-1 to SIM-4): the parameters of a run in a form, Start and Stop
 * buttons and the state the backend reports. The form values are page-local strings and are not
 * stored; the form is a view of them. Start sends the command only for a valid form, the
 * backend validates again and answers a rejection in the status message.
 */
@Component()
public class Simulation extends SimulationTOP {

  private List<String> multipliers(String m1, String m2, String m3, String m4, String m5,
      String m6) {
    List<String> list = new ArrayList<String>();
    list.add(m1);
    list.add(m2);
    list.add(m3);
    list.add(m4);
    list.add(m5);
    list.add(m6);
    return list;
  }

  private boolean formValid(String days, String hours, String minutes, String speed,
      String interval, String m1, String m2, String m3, String m4, String m5, String m6) {
    return SimulationFormLogic.isFormValid(days, hours, minutes, speed, interval,
        multipliers(m1, m2, m3, m4, m5, m6));
  }

  // --- events ----------------------------------------------------------------------------

  /** Restore defaults: all eleven values at once. */
  @Override
  public Consumer<Void> restoreDefaults() {
    return v -> {
      setDays(SimulationFormLogic.DEFAULT_DAYS);
      setHours(SimulationFormLogic.DEFAULT_HOURS);
      setMinutes(SimulationFormLogic.DEFAULT_MINUTES);
      setSpeedMultiplier(SimulationFormLogic.DEFAULT_SPEED);
      setPackageGenerationInterval(SimulationFormLogic.DEFAULT_INTERVAL);
      setMSortingLine01(SimulationFormLogic.DEFAULT_MULTIPLIER);
      setMVacuumGripper02(SimulationFormLogic.DEFAULT_MULTIPLIER);
      setMConveyorBelt01(SimulationFormLogic.DEFAULT_MULTIPLIER);
      setMVacuumGripper01(SimulationFormLogic.DEFAULT_MULTIPLIER);
      setMMultiProcessing01(SimulationFormLogic.DEFAULT_MULTIPLIER);
      setMHighBay01(SimulationFormLogic.DEFAULT_MULTIPLIER);
    };
  }

  /** Start run: an invalid form never reaches the backend. */
  @Override
  public Consumer<Void> startRun(String days, String hours, String minutes, String speed,
      String interval, String m1, String m2, String m3, String m4, String m5, String m6) {
    return v -> {
      if (!formValid(days, hours, minutes, speed, interval, m1, m2, m3, m4, m5, m6)) {
        return;
      }
      CommandManager.executeCommand(new StartRun(
          SimulationFormLogic.toInt(days, 0),
          SimulationFormLogic.toInt(hours, 0),
          SimulationFormLogic.toInt(minutes, 0),
          SimulationFormLogic.toInt(speed, 1),
          SimulationFormLogic.toNumber(interval),
          SimulationFormLogic.toNumber(m1),
          SimulationFormLogic.toNumber(m2),
          SimulationFormLogic.toNumber(m3),
          SimulationFormLogic.toNumber(m4),
          SimulationFormLogic.toNumber(m5),
          SimulationFormLogic.toNumber(m6)));
    };
  }

  @Override
  public Consumer<Void> stopRun() {
    return v -> CommandManager.executeCommand(new StopRun());
  }

  // --- state shown by the page -----------------------------------------------------------

  @Override
  public Boolean startDisabled(SimulationService service, String days, String hours,
      String minutes, String speed, String interval, String m1, String m2, String m3, String m4,
      String m5, String m6) {
    if (service != null && service.isRunActive()) {
      return Boolean.TRUE;
    }
    return !formValid(days, hours, minutes, speed, interval, m1, m2, m3, m4, m5, m6);
  }

  @Override
  public Boolean stopDisabled(SimulationService service) {
    return service == null || !service.isRunActive();
  }

  @Override
  public Boolean progressActive(SimulationService service) {
    return service != null && service.isRunActive();
  }

  @Override
  public String runStateText(SimulationService service) {
    if (service != null && service.isRunActive()) {
      return "Run " + service.getActiveRunId() + " active";
    }
    return "No run active";
  }

  @Override
  public String statusText(SimulationService service) {
    if (service == null || service.getStatusMessage() == null) {
      return "";
    }
    return service.getStatusMessage();
  }

  /** The browser holds a copy of the list, so a new package replaces it with a fresh list. */
  @Override
  public void notifySimPackageAdded(SimPackage added) {
    setSimPackages(PackageTrackingLogic.withAdded(getSimPackages(), added));
  }

  @Override
  public void notifySimPackageDeleted(long gemId) {
    setSimPackages(PackageTrackingLogic.without(getSimPackages(), gemId));
  }
}
