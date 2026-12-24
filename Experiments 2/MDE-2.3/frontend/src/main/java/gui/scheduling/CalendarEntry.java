package gui.scheduling;

import dtps.Schedule;
import gui.logic.MonthView;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;
import java.util.function.Consumer;

@Component
public class CalendarEntry extends CalendarEntryTOP {

  @Override
  public Consumer<Void> select() {
    return event -> getSelected().accept(null);
  }

  @Override
  public List<String> getTimes(Schedule schedule, String day) {
    return MonthView.times(schedule, day);
  }

  @Override
  public String getLabel(Schedule schedule, String time) {
    return MonthView.label(schedule, time);
  }

  @Override
  public Boolean isSortingLine(Schedule schedule) {
    return "sortingLine".equals(schedule.getMachine());
  }

  @Override
  public Boolean isFirstGripper(Schedule schedule) {
    return "vacuumGripper1".equals(schedule.getMachine());
  }

  @Override
  public Boolean isConveyorBelt(Schedule schedule) {
    return "conveyorBelt".equals(schedule.getMachine());
  }

  @Override
  public Boolean isSecondGripper(Schedule schedule) {
    return "vacuumGripper2".equals(schedule.getMachine());
  }

  @Override
  public Boolean isMultiProcessing(Schedule schedule) {
    return "multiProcessing".equals(schedule.getMachine());
  }

  @Override
  public Boolean isHighBay(Schedule schedule) {
    return "highBay".equals(schedule.getMachine());
  }
}
