/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.DurationUnit;
import dtps.Schedule;
import gui.logic.ScheduleMachines;
import gui.logic.ScheduleText;
import umlp.jsweet.extension.annotation.Component;

import java.util.function.Consumer;

@Component()
public class UnconfirmedEntry extends UnconfirmedEntryTOP {

  @Override
  public String machineName(String key) {
    return ScheduleMachines.displayName(key);
  }

  @Override
  public String duration(Integer duration, DurationUnit unit) {
    return ScheduleText.duration(duration, unit);
  }

  @Override
  public Consumer<Void> requestEdit(Schedule schedule, Consumer<Schedule> edit) {
    return event -> edit.accept(schedule);
  }
}
