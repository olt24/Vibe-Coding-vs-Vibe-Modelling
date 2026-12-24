/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.DurationUnit;
import dtps.RepeatUnit;
import gui.logic.ScheduleMachines;
import gui.logic.ScheduleText;
import umlp.jsweet.extension.annotation.Component;

@Component()
public class PlanningSchedule extends PlanningScheduleTOP {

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
}
