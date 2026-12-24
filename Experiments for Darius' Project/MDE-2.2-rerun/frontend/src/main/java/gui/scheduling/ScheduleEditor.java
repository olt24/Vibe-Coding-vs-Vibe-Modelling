/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.Schedule;
import dtps.commands.SaveSchedule;
import gui.logic.RunForm;
import gui.logic.ScheduleForm;
import gui.logic.ScheduleOptions;
import mc.fenix.input.gemdropdowninputtypes.Option;
import umlp.backendrte.command.CommandManager;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;
import java.util.function.Consumer;

@Component()
public class ScheduleEditor extends ScheduleEditorTOP {

  private List<Option> machines;
  private List<Option> durationUnits;
  private List<Option> repeatUnits;
  private boolean ready;
  private boolean copied;

  @Override
  public void init() {
    super.init();
    ready = true;
    copy();
  }

  /** The schedule may arrive after the editor has been set up. */
  @Override
  public void setSchedule(Schedule schedule) {
    super.setSchedule(schedule);
    copy();
  }

  private void copy() {
    Schedule schedule = getSchedule();
    if (!ready || copied || schedule == null) {
      return;
    }
    copied = true;
    setDescription(schedule.getDescription());
    setMachine(schedule.getMachine());
    setStartDate(schedule.getStartTime().substring(0, 10));
    setStartTime(schedule.getStartTime().substring(11, 16));
    setDuration("" + schedule.getDuration());
    setDurationUnit(schedule.getDurationUnit().name());
    setRepeatEvery("" + schedule.getRepeatEvery());
    setRepeatUnit(schedule.getRepeatUnit().name());
    setApplyToMonitoring(schedule.isApplyToMonitoring());
  }

  @Override
  public List<Option> machineOptions() {
    if (machines == null) {
      machines = ScheduleOptions.machines();
    }
    return machines;
  }

  @Override
  public List<Option> durationUnitOptions() {
    if (durationUnits == null) {
      durationUnits = ScheduleOptions.durationUnits();
    }
    return durationUnits;
  }

  @Override
  public List<Option> repeatUnitOptions() {
    if (repeatUnits == null) {
      repeatUnits = ScheduleOptions.repeatUnits();
    }
    return repeatUnits;
  }

  @Override
  public Boolean hasProblem(String problem) {
    return problem != null && problem.length() > 0;
  }

  /** Takes over the time of day of a suggested slot; saving then confirms the schedule. */
  @Override
  public Consumer<String> pickSlot() {
    return time -> {
      setStartTime(time);
      setTimeWasPicked(true);
    };
  }

  @Override
  public Consumer<Void> saveChanges() {
    return event -> store();
  }

  /** Saves the schedule and closes the editor, or says what keeps it from being saved. */
  private void store() {
    String found = ScheduleForm.editProblem(getDescription(), getMachine(), getStartDate(), getStartTime(),
        getDuration(), getDurationUnit(), getRepeatEvery(), getRepeatUnit());
    setProblem(found);
    if (found.length() > 0) {
      return;
    }
    CommandManager.executeCommand(new SaveSchedule(getSchedule().getGemId(), getDescription(), getMachine(),
        ScheduleForm.dateOfEntry(getStartDate()), ScheduleForm.timeOfEntry(getStartTime()),
        RunForm.wholeNumber(getDuration()), getDurationUnit(), RunForm.wholeNumber(getRepeatEvery()),
        getRepeatUnit(), isApplyToMonitoring(), isTimeWasPicked()));
    getDone().accept(null);
  }
}
