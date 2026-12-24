/* (c) https://github.com/MontiCore/monticore */

package gui.scheduling;

import dtps.DtpsManager;
import dtps.Schedule;
import dtps.ScheduleAllObserver;
import gui.logic.MaintenanceTimeline;
import gui.logic.ScheduleDates;
import gui.logic.ScheduleForm;
import gui.logic.TimelineText;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesBuilder;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesData;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesDataBuilder;
import mc.fenix.charts.gemtimeseriescharttypes.TimeSeriesDataPointBuilder;
import mc.fenix.input.gemdropdowninputtypes.Option;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.function.Consumer;

/**
 * The time-planning view, a prototype (SRS SCH-9): a simulated hourly throughput timeline of the current
 * month for the chosen machine, its best and second-best maintenance hour, a draft and all schedules.
 * The numbers are {@link MaintenanceTimeline}, the texts {@link TimelineText}. Nothing is stored: the
 * chosen machine and the draft are page parameters, and applying an hour sets only the draft: no
 * schedule is created or changed and no command is sent. The schedules are read in plain Java, which
 * the view does not observe, so every schedule is watched and the list is handed on when one changes.
 */
@umlp.jsweet.extension.annotation.Component
public class TimePlanning extends TimePlanningTOP {

  private List<Option> machineOptions = new ArrayList<>();
  private List<Schedule> watched = new ArrayList<>();
  private int year = 0;
  private int month = 0;
  private MaintenanceTimeline timeline = null;
  private String timelineOf = "";
  private TimeSeriesData chart = null;

  @Override
  public void init() {
    // built here, not in field initialisers: those run in the browser constructor
    machineOptions = new ArrayList<>();
    for (int i = 0; i < ScheduleForm.MACHINE_KEYS.length; i++) {
      machineOptions.add(new Option(ScheduleForm.MACHINE_KEYS[i], ScheduleForm.MACHINE_NAMES[i]));
    }
    int[] today = ScheduleDates.parseDate(todayText());
    year = today[0];
    month = today[1];
    // the generated page leaves parameters without a value null
    setMachineEntryInternal(ScheduleForm.MACHINE_KEYS[0]);
    setDraftTextInternal("");
    super.init();
  }

  /**
   * Today's date as yyyy-MM-dd in the browser's local time; a test gives the page another one. The
   * body is the browser's own Date: the translation of java.util.Date's month is not usable.
   */
  @jsweet.lang.Replace("const d = new Date(); const two = (n: number): string => (n < 10 ? '0' : '') + n; "
      + "return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate());")
  protected String todayText() {
    return null;
  }

  // ---- the schedules (read only)

  @Override
  public void notifyScheduleAdded(Schedule schedule) {
    setSchedules(currentSchedules());
  }

  @Override
  public void notifyScheduleDeleted(Long gemId) {
    setSchedules(currentSchedules());
  }

  /** Whenever the schedules are set, new ones are watched. */
  @Override
  public void setSchedules(List<Schedule> val) {
    super.setSchedules(val);
    watchNewSchedules();
  }

  /** The loaded schedules are set this way, not through the public setter. */
  @Override
  protected void setSchedulesInternal(List<Schedule> val) {
    super.setSchedulesInternal(val);
    watchNewSchedules();
  }

  private void watchNewSchedules() {
    if (getSchedules() == null) {
      return;
    }
    for (Schedule schedule : getSchedules()) {
      if (!watched.contains(schedule)) {
        watched.add(schedule);
        schedule.addObserver(new ScheduleAllObserver(event -> setSchedules(currentSchedules())));
      }
    }
  }

  /** A new instance of all schedules the client knows: always start from the manager, not from the page's copy. */
  private List<Schedule> currentSchedules() {
    return new ArrayList<>(DtpsManager.getScheduleList());
  }

  /** The lines of all schedules by order of creation. */
  public List<String> getScheduleLines() {
    return TimelineText.scheduleLines(getSchedules());
  }

  // ---- the machine and its timeline

  public List<Option> getMachineOptions() {
    return machineOptions;
  }

  /** The index of the chosen machine in line order, -1 while there is no valid choice. */
  private int machineIndex() {
    String key = getMachineEntry();
    for (int i = 0; i < ScheduleForm.MACHINE_KEYS.length; i++) {
      if (ScheduleForm.MACHINE_KEYS[i].equals(key)) {
        return i;
      }
    }
    return -1;
  }

  /** The timeline of the chosen machine; the same object while the machine is the same. */
  private MaintenanceTimeline currentTimeline() {
    int index = machineIndex();
    if (index < 0 || month == 0) {
      return timeline;
    }
    String key = index + "|" + year + "|" + month;
    if (timeline == null || !key.equals(timelineOf)) {
      timeline = new MaintenanceTimeline(index, year, month);
      timelineOf = key;
      chart = null;
    }
    return timeline;
  }

  /** One point per hour of the month, drawn as a line; the same data while the machine is the same. */
  public TimeSeriesData getTimelineChart() {
    MaintenanceTimeline current = currentTimeline();
    if (chart == null && current != null) {
      TimeSeriesBuilder series = new TimeSeriesBuilder().identifier(1L).name(
          TimelineText.seriesName(ScheduleForm.machineName(getMachineEntry()))).color(Optional.of("#00549F"));
      for (int h = 0; h < current.getHours(); h++) {
        series.addDatapoints(new TimeSeriesDataPointBuilder()
            .timestamp(LocalDateTime.of(year, month, MaintenanceTimeline.dayOf(h), MaintenanceTimeline.hourOfDay(h), 0))
            .value(current.throughputAt(h)));
      }
      TimeSeriesDataBuilder data = new TimeSeriesDataBuilder();
      data.addSeries(series);
      chart = data;
    }
    return chart;
  }

  // ---- the suggested hours and the draft

  public String getBestText() {
    MaintenanceTimeline current = currentTimeline();
    return current == null ? "" : TimelineText.bestText(current);
  }

  public String getSecondText() {
    MaintenanceTimeline current = currentTimeline();
    return current == null ? "" : TimelineText.secondText(current);
  }

  public String getDraftLine() {
    return getDraftText().length() == 0 ? TimelineText.NO_DRAFT : getDraftText();
  }

  public Consumer<Void> applyBest() {
    return event -> apply(true);
  }

  public Consumer<Void> applySecond() {
    return event -> apply(false);
  }

  /** The draft is page state only: nothing is created, saved or sent. */
  private void apply(boolean best) {
    MaintenanceTimeline current = currentTimeline();
    if (current == null) {
      return;
    }
    int hour = best ? current.getBestHour() : current.getSecondHour();
    setDraftText(TimelineText.draftText(ScheduleForm.machineName(getMachineEntry()), current, hour));
  }

  public Consumer<Void> clearDraft() {
    return event -> setDraftText("");
  }
}
