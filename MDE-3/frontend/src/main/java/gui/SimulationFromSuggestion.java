package gui;

import ftdt.FtdtManager;
import ftdt.OptimizationService;
import ftdt.SimulationService;
import ftdt.Suggestion;
import java.util.List;
import java.util.Optional;
import java.util.function.Consumer;
import umlp.jsweet.extension.annotation.Component;

/**
 * The Simulation page with the form prefilled from a suggestion (SRS OPT-5). The start and stop
 * code is the one of {@link Simulation}, which cannot be shared because both are page classes.
 * The suggestion is loaded with the optional lookup, so an unknown id is not an error; the values
 * are copied into the eleven form entries and the request the suggestion belongs to is deleted,
 * because the page of the results hands the request over instead of deleting it.
 */
@Component
public class SimulationFromSuggestion extends SimulationFromSuggestionTOP {

  private boolean found = false;
  private String goalText = "";

  // ---------------------------------------------------------------- loading

  /** Replaces the generated initialisation of the suggestion: an unknown id is not an error. */
  @Override
  @jsweet.lang.Async
  protected void initSuggestion() {
    found = false;
    if (_suggestionSetExternally) {
      found = true;
      takeValues(getSuggestion());
      initDaysEntry();
      return;
    }
    Integer id = gui_SimulationFromSuggestion_suggestion_RoutingId;
    if (id != null) {
      Optional<Suggestion> opt = FtdtManager.suggestionOpt(id);
      if (opt.isPresent()) {
        Suggestion s = opt.get();
        setSuggestionInternal(s);
        found = true;
        takeValues(s);
        // the entries are set, so the defaults of the generated chain are skipped
        initDaysEntry();
        deleteOwner(s);
        return;
      }
    }
    // the generated code also sets an empty suggestion when there is no id
    setSuggestionInternal(FtdtManager.suggestionBuilder());
    initDaysEntry();
  }

  /** Copies the values of the suggestion into the entries of the form. */
  private void takeValues(Suggestion s) {
    goalText = "Values of the suggestion for the goal: " + goalName(s);
    setDaysEntry(SuggestionRules.wholeEntry(s.getSimulationDays()));
    setHoursEntry(SuggestionRules.wholeEntry(s.getSimulationHours()));
    setMinutesEntry(SuggestionRules.wholeEntry(s.getSimulationMinutes()));
    setSpeedEntry(SuggestionRules.wholeEntry(s.getSpeedMultiplier()));
    setIntervalEntry(SuggestionRules.decimalEntry(s.getPackageGenerationInterval()));
    List<Double> m = s.getMachinePowerMultipliersList();
    setSortingLine01Entry(SuggestionRules.decimalEntry(m.get(0)));
    setVacuumGripper02Entry(SuggestionRules.decimalEntry(m.get(1)));
    setConveyorBelt01Entry(SuggestionRules.decimalEntry(m.get(2)));
    setVacuumGripper01Entry(SuggestionRules.decimalEntry(m.get(3)));
    setMultiProcessing01Entry(SuggestionRules.decimalEntry(m.get(4)));
    setHighBay01Entry(SuggestionRules.decimalEntry(m.get(5)));
  }

  private String goalName(Suggestion s) {
    if (s.getGoal() == ftdt.Goal.MAX_PACKAGES_PER_HOUR) {
      return SuggestionRules.goalLabel(0);
    }
    if (s.getGoal() == ftdt.Goal.MIN_ENERGY_PER_HOUR) {
      return SuggestionRules.goalLabel(1);
    }
    return SuggestionRules.goalLabel(2);
  }

  /** Deletes the request the suggestion belongs to; the suggestion carries its ID. */
  @jsweet.lang.Async
  private void deleteOwner(Suggestion s) {
    long owner = s.getRequestId();
    if (owner != 0L) {
      OptimizationService.executeDiscardRequest(owner);
    }
  }

  public String getSuggestionText() {
    getHighBay01Entry();
    return found ? goalText : "Suggestion not found";
  }

  // ---------------------------------------------------------------- the Simulation page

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
