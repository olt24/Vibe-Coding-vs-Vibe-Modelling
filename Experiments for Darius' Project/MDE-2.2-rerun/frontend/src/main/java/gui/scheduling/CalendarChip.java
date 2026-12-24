/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.RepeatUnit;
import dtps.Schedule;
import gui.logic.ScheduleCalendar;
import umlp.jsweet.extension.annotation.Component;

import java.util.function.Consumer;

@Component()
public class CalendarChip extends CalendarChipTOP {

  @Override
  public Boolean isSortingLine(String machine) {
    return "sortingLine".equals(machine);
  }

  @Override
  public Boolean isVacuumGripper1(String machine) {
    return "vacuumGripper1".equals(machine);
  }

  @Override
  public Boolean isConveyorBelt(String machine) {
    return "conveyorBelt".equals(machine);
  }

  @Override
  public Boolean isVacuumGripper2(String machine) {
    return "vacuumGripper2".equals(machine);
  }

  @Override
  public Boolean isMultiProcessing(String machine) {
    return "multiProcessing".equals(machine);
  }

  @Override
  public Boolean isHighBay(String machine) {
    return "highBay".equals(machine);
  }

  @Override
  public Consumer<Void> pick(Schedule schedule, Consumer<Schedule> picked) {
    return event -> picked.accept(schedule);
  }

  @Override
  public Boolean isUnconfirmed(Boolean exactTimeSpecified) {
    return exactTimeSpecified != null && !exactTimeSpecified;
  }

  @Override
  public String label(String startTime, Integer every, RepeatUnit unit, String cell, String description,
      String machine) {
    return ScheduleCalendar.label(ScheduleCalendar.times(startTime, every, unit, cell), description, machine);
  }
}
