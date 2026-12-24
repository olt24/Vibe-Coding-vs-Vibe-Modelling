/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.DurationUnit;
import dtps.RepeatUnit;
import dtps.Schedule;
import dtps.commands.DeleteSchedule;
import gui.logic.ScheduleMachines;
import gui.logic.ScheduleText;
import umlp.backendrte.command.CommandManager;
import umlp.jsweet.extension.annotation.Component;

import java.util.function.Consumer;

@Component()
public class ScheduleDetails extends ScheduleDetailsTOP {

  @Override
  public String machineName(String key) {
    return ScheduleMachines.displayName(key);
  }

  @Override
  public String start(String startTime) {
    return ScheduleText.start(startTime);
  }

  @Override
  public String duration(Integer duration, DurationUnit unit) {
    return ScheduleText.duration(duration, unit);
  }

  @Override
  public String interval(Integer every, RepeatUnit unit) {
    return ScheduleText.interval(every, unit);
  }

  @Override
  public String yesNo(Boolean value) {
    return value ? "yes" : "no";
  }

  @Override
  public Boolean isUnconfirmed(Boolean exactTimeSpecified) {
    return exactTimeSpecified != null && !exactTimeSpecified;
  }

  /** Closes first, so that nothing shows a schedule that is gone. */
  @Override
  public Consumer<Void> removeSchedule(Schedule schedule, Consumer<Void> done) {
    return event -> {
      long id = schedule.getGemId();
      done.accept(null);
      CommandManager.executeCommand(new DeleteSchedule(id));
    };
  }
}
