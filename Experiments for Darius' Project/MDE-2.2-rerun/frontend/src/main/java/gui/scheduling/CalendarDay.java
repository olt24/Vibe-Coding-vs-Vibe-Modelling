/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.Schedule;
import gui.logic.ScheduleCalendar;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;

@Component()
public class CalendarDay extends CalendarDayTOP {

  @Override
  public Boolean isOutside(String cell) {
    return cell != null && ScheduleCalendar.isOutside(cell);
  }

  @Override
  public String dayLabel(String cell) {
    return cell == null ? "" : ScheduleCalendar.dayLabel(cell);
  }

  @Override
  public List<Schedule> onDay(List<Schedule> schedules, String cell) {
    return ScheduleCalendar.onDay(schedules, cell);
  }
}
