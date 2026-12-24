/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.commands.CreateSchedule;
import gui.logic.RunForm;
import gui.logic.ScheduleForm;
import gui.logic.ScheduleOptions;
import mc.fenix.input.gemdropdowninputtypes.Option;
import umlp.backendrte.command.CommandManager;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;
import java.util.function.Consumer;

@Component()
public class NewScheduleForm extends NewScheduleFormTOP {

  private List<Option> machines;
  private List<Option> durationUnits;
  private List<Option> repeatUnits;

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

  @Override
  public Consumer<Void> createSchedule() {
    return event -> create();
  }

  /** Creates the schedule and clears the form, or says what keeps it from being created. */
  private void create() {
    String found = ScheduleForm.problem(getDescription(), getMachine(), getStartDate(), getDuration(),
        getDurationUnit(), getRepeatEvery(), getRepeatUnit());
    setProblem(found);
    if (found.length() > 0) {
      return;
    }
    CommandManager.executeCommand(new CreateSchedule(getDescription(), getMachine(),
        ScheduleForm.dateOfEntry(getStartDate()),
        RunForm.wholeNumber(getDuration()), getDurationUnit(), RunForm.wholeNumber(getRepeatEvery()),
        getRepeatUnit()));
    clear();
  }

  private void clear() {
    setDescription("");
    setMachine("");
    setStartDate("");
    setDuration("");
    setDurationUnit("MINUTES");
    setRepeatEvery("");
    setRepeatUnit("WEEKS");
  }
}
