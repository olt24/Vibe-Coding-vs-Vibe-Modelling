package gui.scheduling;

import gui.logic.MonthView;
import gui.logic.ScheduleInput;
import mc.fenix.input.gemdropdowninputtypes.Option;
import umlp.backendrte.command.CommandManager;
import umlp.jsweet.extension.annotation.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

@Component
public class ScheduleForm extends ScheduleFormTOP {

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

  /** Creates a schedule from the fields and clears them, or says why none can be created. */
  @Override
  public Consumer<Void> submit() {
    return event -> {
      ScheduleInput input = values();
      String problem = input.problem();
      setFormMessage(problem);
      if (problem.isEmpty()) {
        CommandManager.executeCommand(input.createCommand());
        clear();
      }
    };
  }

  private ScheduleInput values() {
    ScheduleInput input = new ScheduleInput();
    input.description = getDescription();
    input.machine = getMachine();
    input.startDate = getStartDate();
    input.duration = getDuration();
    input.durationUnit = getDurationUnit();
    input.interval = getInterval();
    input.intervalUnit = getIntervalUnit();
    return input;
  }

  private void clear() {
    ScheduleInput empty = new ScheduleInput();
    setDescription(empty.description);
    setMachine(empty.machine);
    setStartDate(empty.startDate);
    setDuration(empty.duration);
    setDurationUnit(empty.durationUnit);
    setInterval(empty.interval);
    setIntervalUnit(empty.intervalUnit);
  }

  private List<Option> unitOptions(List<String> units) {
    List<Option> options = new ArrayList<>();
    for (String unit : units) {
      options.add(new Option(unit, unit.toLowerCase()));
    }
    return options;
  }
}
