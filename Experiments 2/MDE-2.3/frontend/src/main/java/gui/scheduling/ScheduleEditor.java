package gui.scheduling;

import dtps.Schedule;
import gui.logic.MonthView;
import gui.logic.ScheduleInput;
import mc.fenix.input.gemdropdowninputtypes.Option;
import umlp.backendrte.command.CommandManager;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

@Component
public class ScheduleEditor extends ScheduleEditorTOP {

  /** The identifier of the schedule whose stored values the fields have been given. */
  private long filledFrom;

  /** Whether a suggested slot has been picked, which confirms the schedule when it is saved. */
  private boolean timePicked;

  /**
   * Gives the fields the stored values when the schedule arrives. That can be after {@code init}: in a
   * dialog the component may be created before the value of its parameter is there. A later hand-over of the
   * same schedule leaves the fields alone, so that what the user has typed stays.
   */
  @Override
  public void setSchedule(Schedule schedule) {
    super.setSchedule(schedule);
    if (schedule != null && schedule.getGemId() != filledFrom) {
      filledFrom = schedule.getGemId();
      timePicked = false;
      fill(ScheduleInput.of(schedule));
    }
  }

  private void fill(ScheduleInput stored) {
    setDescription(stored.description);
    setMachine(stored.machine);
    setStartDate(stored.startDate);
    setStartTime(stored.startTime);
    setDuration(stored.duration);
    setDurationUnit(stored.durationUnit);
    setInterval(stored.interval);
    setIntervalUnit(stored.intervalUnit);
    setApplyToMonitoring(stored.applyToMonitoring);
  }

  @Override
  public List<Option> getMachineOptions() {
    List<Option> options = new ArrayList<>();
    for (String key : ScheduleInput.machineKeys()) {
      options.add(new Option(key, MonthView.machineName(key)));
    }
    return options;
  }

  @Override
  public List<Option> getDurationUnitOptions() {
    return unitOptions(ScheduleInput.durationUnits());
  }

  @Override
  public List<Option> getIntervalUnitOptions() {
    return unitOptions(ScheduleInput.repeatUnits());
  }

  @Override
  public Boolean hasMessage(String formMessage) {
    return formMessage != null && !formMessage.isEmpty();
  }

  /** Saves the fields and closes, or says why they cannot be saved. */
  @Override
  public Consumer<Void> submit() {
    return event -> {
      ScheduleInput input = values();
      String problem = input.editProblem();
      setFormMessage(problem);
      if (problem.isEmpty()) {
        CommandManager.executeCommand(input.saveCommand(getSchedule().getGemId(), timePicked));
        getClosed().accept(null);
      }
    };
  }

  /** Takes the time of day of a suggested slot; the date stays as entered. */
  @Override
  public Consumer<String> pickTime() {
    return time -> {
      String date = ScheduleInput.dateOf(getStartDate());
      // the time input reads a time of day behind a date
      setStartTime((date.length() == 10 ? date : "1970-01-01") + "T" + time);
      timePicked = true;
    };
  }

  @Override
  public Consumer<Void> cancel() {
    return event -> getClosed().accept(null);
  }

  private ScheduleInput values() {
    ScheduleInput input = new ScheduleInput();
    input.description = getDescription();
    input.machine = getMachine();
    input.startDate = getStartDate();
    input.startTime = getStartTime();
    input.duration = getDuration();
    input.durationUnit = getDurationUnit();
    input.interval = getInterval();
    input.intervalUnit = getIntervalUnit();
    input.applyToMonitoring = isApplyToMonitoring() != null && isApplyToMonitoring();
    return input;
  }

  private List<Option> unitOptions(List<String> units) {
    List<Option> options = new ArrayList<>();
    for (String unit : units) {
      options.add(new Option(unit, unit.toLowerCase()));
    }
    return options;
  }
}
