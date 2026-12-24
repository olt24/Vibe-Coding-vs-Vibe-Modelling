package gui;

import java.util.function.Consumer;
import umlp.jsweet.extension.annotation.Component;

/**
 * The run parameter form (SRS Table 3.2, SIM-1, SIM-2): eleven text entries, the checks of their
 * ranges, the durations they imply and "Restore defaults". The entries are two-way bound to the
 * page that uses the form, so setting them here also sets them there. Parsing and checking is in
 * {@link SimulationFormRules}.
 */
@Component
public class SimulationParameterForm extends SimulationParameterFormTOP {

  /** The six multiplier entries in process order (SRS Table 1.2). */
  public String[] getMultiplierEntries() {
    return new String[] {getSortingLine01Entry(), getVacuumGripper02Entry(),
        getConveyorBelt01Entry(), getVacuumGripper01Entry(), getMultiProcessing01Entry(),
        getHighBay01Entry()};
  }

  /** The first problem of the input, or null if the input is valid. */
  public String findError() {
    return SimulationFormRules.firstError(getDaysEntry(), getHoursEntry(), getMinutesEntry(),
        getSpeedEntry(), getIntervalEntry(), getMultiplierEntries());
  }

  public Boolean hasError() {
    return findError() != null;
  }

  public String getErrorText() {
    String error = findError();
    return error == null ? "" : error;
  }

  /** "Simulated duration T: 150 minutes" (SIM-2). */
  public String getDurationLine() {
    return "Simulated duration T: "
        + SimulationFormRules.durationText(getDaysEntry(), getHoursEntry(), getMinutesEntry());
  }

  /** "Real duration: 4500 seconds" = T x 60 / s (SIM-2). */
  public String getRealDurationLine() {
    return "Real duration: " + SimulationFormRules.realDurationText(getDaysEntry(),
        getHoursEntry(), getMinutesEntry(), getSpeedEntry());
  }

  /** Click handler of "Restore defaults": sets all eleven entries in one action. */
  public Consumer<Void> restoreDefaults() {
    return new Consumer<Void>() {
      @Override
      public void accept(Void v) {
        setDaysEntry(SimulationFormRules.DEFAULT_DAYS);
        setHoursEntry(SimulationFormRules.DEFAULT_HOURS);
        setMinutesEntry(SimulationFormRules.DEFAULT_MINUTES);
        setSpeedEntry(SimulationFormRules.DEFAULT_SPEED);
        setIntervalEntry(SimulationFormRules.DEFAULT_INTERVAL);
        setSortingLine01Entry(SimulationFormRules.DEFAULT_MULTIPLIER);
        setVacuumGripper02Entry(SimulationFormRules.DEFAULT_MULTIPLIER);
        setConveyorBelt01Entry(SimulationFormRules.DEFAULT_MULTIPLIER);
        setVacuumGripper01Entry(SimulationFormRules.DEFAULT_MULTIPLIER);
        setMultiProcessing01Entry(SimulationFormRules.DEFAULT_MULTIPLIER);
        setHighBay01Entry(SimulationFormRules.DEFAULT_MULTIPLIER);
      }
    };
  }
}
