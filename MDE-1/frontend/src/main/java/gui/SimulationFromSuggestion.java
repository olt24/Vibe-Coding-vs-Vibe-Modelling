package gui;

import ftdt.Suggestion;
import ftdt.SimulationService;
import ftdt.commands.StartRun;
import ftdt.commands.StopRun;
import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;
import umlp.backendrte.command.CommandManager;
import umlp.jsweet.extension.annotation.Component;

/**
 * The simulation page with the parameter form prefilled from a suggestion (SRS OPT-5); otherwise
 * the same as {@link Simulation} (SRS SIM-1 to SIM-4): the parameters of a run in a form, Start and Stop
 * buttons and the state the backend reports. The form values are page-local strings and are not
 * stored; the form is a view of them. Start sends the command only for a valid form, the
 * backend validates again and answers a rejection in the status message.
 */
@Component()
public class SimulationFromSuggestion extends SimulationFromSuggestionTOP {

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

  /**
   * Sets the eleven form values from the suggestion after the generated initialisation, which
   * loads the suggestion by the id of the route: T as days, hours and minutes, s, g and the six
   * multipliers in process order.
   */
  @Override
  public void init() {
    super.init();
    Suggestion s = getSuggestion();
    if (s != null) {
      List<Double> m = s.getMachinePowerMultipliersList();
      double[] multipliers = new double[6];
      for (int i = 0; i < 6; i++) {
        multipliers[i] = m.get(i);
      }
      String[] values = SuggestionLogic.formStrings(s.getSimulationDays(), s.getSimulationHours(),
          s.getSimulationMinutes(), s.getSpeedMultiplier(), s.getPackageGenerationInterval(),
          multipliers);
      setDays(values[0]);
      setHours(values[1]);
      setMinutes(values[2]);
      setSpeedMultiplier(values[3]);
      setPackageGenerationInterval(values[4]);
      setMSortingLine01(values[5]);
      setMVacuumGripper02(values[6]);
      setMConveyorBelt01(values[7]);
      setMVacuumGripper01(values[8]);
      setMMultiProcessing01(values[9]);
      setMHighBay01(values[10]);
    }
  }
}
