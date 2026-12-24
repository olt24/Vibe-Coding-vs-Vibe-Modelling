/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.Schedule;
import gui.logic.LocalNow;
import gui.logic.ScheduleOptions;
import gui.logic.Timeline;
import gui.logic.TimelineChart;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData;
import mc.fenix.input.gemdropdowninputtypes.Option;
import umlp.jsweet.extension.annotation.Component;

import java.util.List;
import java.util.function.Consumer;

@Component()
public class TimePlanner extends TimePlannerTOP {

  private List<Option> machines;

  /** Today in the local time of the browser (I-7), {@code yyyy-MM-dd}; replaced in tests. */
  public String today() {
    return LocalNow.text().substring(0, 10);
  }

  @Override
  public List<Option> machineOptions() {
    if (machines == null) {
      machines = ScheduleOptions.machines();
    }
    return machines;
  }

  @Override
  public String headline(String machine) {
    return Timeline.title(machine, today());
  }

  @Override
  public TimeSeriesData timeline(String machine) {
    return TimelineChart.data(machine, today());
  }

  @Override
  public String bestLine(String machine) {
    return Timeline.line(machine, today(), 0);
  }

  @Override
  public String secondLine(String machine) {
    return Timeline.line(machine, today(), 1);
  }

  /** Records a draft on this view; nothing is sent. */
  @Override
  public Consumer<Void> applyBest(String machine) {
    return event -> setDraft(Timeline.draft(machine, today(), 0));
  }

  @Override
  public Consumer<Void> applySecond(String machine) {
    return event -> setDraft(Timeline.draft(machine, today(), 1));
  }

  @Override
  public Boolean hasDraft(String draft) {
    return draft != null && draft.length() > 0;
  }

  @Override
  public Boolean hasNone(List<Schedule> schedules) {
    return schedules == null || schedules.isEmpty();
  }
}
