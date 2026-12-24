package gui.scheduling;

import dtps.Schedule;
import gui.logic.CalendarMath;
import gui.logic.MonthView;
import gui.logic.ScheduleCsv;
import gui.logic.ScheduleInput;
import gui.logic.ScheduleLists;
import gui.logic.Timeline;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeries;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesDataPoint;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesEvent;
import mc.fenix.input.gemdropdowninputtypes.Option;
import umlp.jsweet.extension.annotation.Component;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.function.Consumer;

@Component
public class TimePlanning extends TimePlanningTOP {

  /** The machine and month of the timeline kept here. */
  private String computedFor;
  private Timeline computed;
  /** The machine and month of the chart data kept here. */
  private String chartFor;
  private TimeSeriesData chartData;

  @Override
  public void init() {
    super.init();
    String now = now();
    setMonth(MonthView.monthOf(now.substring(0, 10)));
  }

  /** The local date and time as {@code yyyy-MM-ddTHH:mm} (interpretation I-7); tests replace it. */
  protected String now() {
    LocalDateTime time = LocalDateTime.now();
    return CalendarMath.formatDate(time.getYear(), time.getMonthValue(), time.getDayOfMonth()) + "T"
        + CalendarMath.formatTime(time.getHour() * 60 + time.getMinute());
  }

  @Override
  public List<Option> getMachineOptions() {
    List<Option> options = new ArrayList<>();
    for (String key : ScheduleInput.machineKeys()) {
      options.add(new Option(key, MonthView.machineName(key)));
    }
    return options;
  }

  @Override
  public String getTimelineTitle(String machine, String month) {
    return "Throughput per hour, " + MonthView.machineName(machine) + ", " + MonthView.title(month);
  }

  /** One line of the throughput; the same object as long as machine and month stay, so that it is drawn once. */
  @Override
  public TimeSeriesData getChartData(String machine, String month) {
    String key = machine + " " + month;
    if (key.equals(chartFor)) {
      return chartData;
    }
    Timeline timeline = timeline(machine, month);
    TimeSeriesData data = timeline == null ? null : series(timeline);
    // in the browser these calls can overlap: key and data are only set together, after everything is built
    if (!key.equals(chartFor)) {
      chartData = data;
      chartFor = key;
    }
    return chartData;
  }

  @Override
  public String getBestText(String machine, String month) {
    Timeline timeline = timeline(machine, month);
    return timeline == null ? "" : "Best: " + timeline.describe(timeline.best);
  }

  @Override
  public String getSecondText(String machine, String month) {
    Timeline timeline = timeline(machine, month);
    return timeline == null ? "" : "Second best: " + timeline.describe(timeline.second);
  }

  @Override
  public Consumer<Void> applyBest() {
    return event -> {
      Timeline timeline = timeline(getMachine(), getMonth());
      if (timeline != null) {
        note(timeline.when(timeline.best));
      }
    };
  }

  @Override
  public Consumer<Void> applySecond() {
    return event -> {
      Timeline timeline = timeline(getMachine(), getMonth());
      if (timeline != null) {
        note(timeline.when(timeline.second));
      }
    };
  }

  @Override
  public Boolean hasNoDraft(String drafts) {
    return getDraftLines(drafts).isEmpty();
  }

  @Override
  public List<String> getDraftLines(String drafts) {
    List<String> lines = new ArrayList<>();
    if (drafts != null && !drafts.isEmpty()) {
      for (String line : drafts.split("\n")) {
        lines.add(line);
      }
    }
    return lines;
  }

  @Override
  public List<Schedule> getListed(List<Schedule> schedules) {
    return ScheduleCsv.inOrderOfCreation(schedules);
  }

  @Override
  public String getScheduleLine(Schedule schedule) {
    return MonthView.machineName(schedule.getMachine()) + ": " + schedule.getDescription() + ", from "
        + ScheduleLists.startText(schedule) + ", " + ScheduleLists.durationText(schedule) + ", "
        + ScheduleLists.intervalText(schedule)
        + (schedule.isExactTimeSpecified() ? ", confirmed" : ", unconfirmed");
  }

  /** Notes a draft of the chosen machine, once. It is page state: nothing is stored or sent. */
  private void note(String when) {
    String draft = MonthView.machineName(getMachine()) + ": " + when;
    List<String> lines = getDraftLines(getDrafts());
    if (!lines.contains(draft)) {
      setDrafts(lines.isEmpty() ? draft : getDrafts() + "\n" + draft);
    }
  }

  private Timeline timeline(String machine, String month) {
    String key = machine + " " + month;
    if (key.equals(computedFor)) {
      return computed;
    }
    Timeline timeline = Timeline.of(machine, month);
    computed = timeline;
    computedFor = key;
    return timeline;
  }

  private TimeSeriesData series(Timeline timeline) {
    List<TimeSeriesDataPoint> points = new ArrayList<>();
    for (Timeline.Hour hour : timeline.hours) {
      LocalDateTime start = LocalDateTime.of(timeline.year, timeline.month, hour.day, hour.hour, 0);
      points.add(new TimeSeriesDataPoint(start, (double) hour.throughput));
    }
    List<TimeSeries> lines = new ArrayList<>();
    lines.add(new TimeSeries(1L, "Throughput", Optional.of("#2f6fdf"), false, false, points));
    List<TimeSeriesEvent> events = new ArrayList<>();
    return new TimeSeriesData(lines, events);
  }
}
