/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.Schedule;

import java.util.ArrayList;
import java.util.List;

/** The texts of the time-planning view. Plain Java that also runs in the browser. */
public class TimelineText {

  public static final String NO_DRAFT = "No draft yet: apply a suggested hour to record one here.";

  public static final String NO_SCHEDULES = "There are no schedules.";

  private static String two(int number) {
    return (number < 10 ? "0" : "") + number;
  }

  /** "2026-12-03" for day 3 of the timeline's month. */
  public static String dateText(MaintenanceTimeline timeline, int hour) {
    return timeline.getYear() + "-" + two(timeline.getMonth()) + "-" + two(MaintenanceTimeline.dayOf(hour));
  }

  /** The one-hour range of an hour: "03:00-04:00", "23:00-24:00" for the last hour of a day. */
  public static String rangeText(int hour) {
    int hourOfDay = MaintenanceTimeline.hourOfDay(hour);
    return two(hourOfDay) + ":00-" + two(hourOfDay + 1) + ":00";
  }

  /** The throughput as a whole number. */
  public static String throughputText(double throughput) {
    return "" + Math.round(throughput);
  }

  /** A percentage with two decimals, half up: "2.35". */
  public static String percentText(double percent) {
    double hundredths = Math.floor(percent * 100 + 0.5);
    double whole = Math.floor(hundredths / 100);
    double fraction = hundredths - whole * 100;
    return "" + Math.round(whole) + "." + (fraction < 10 ? "0" : "") + Math.round(fraction);
  }

  /** "2026-12-03, 03:00-04:00, throughput 62, error rate 2.35 %". */
  public static String hourText(MaintenanceTimeline timeline, int hour) {
    return dateText(timeline, hour) + ", " + rangeText(hour) + ", throughput "
        + throughputText(timeline.throughputAt(hour)) + ", error rate " + percentText(timeline.errorRateAt(hour))
        + " %";
  }

  public static String bestText(MaintenanceTimeline timeline) {
    return "Best hour: " + hourText(timeline, timeline.getBestHour());
  }

  public static String secondText(MaintenanceTimeline timeline) {
    return "Second-best hour: " + hourText(timeline, timeline.getSecondHour());
  }

  /** "Draft: SortingLine #1, 2026-12-03, 03:00-04:00 (not stored, no schedule created)". */
  public static String draftText(String machineName, MaintenanceTimeline timeline, int hour) {
    return "Draft: " + machineName + ", " + dateText(timeline, hour) + ", " + rangeText(hour)
        + " (shown here only: no schedule is created)";
  }

  /** The title of the chart's series. */
  public static String seriesName(String machineName) {
    return machineName + " throughput";
  }

  /** One line for a schedule: machine, description, start, duration, interval. */
  public static String scheduleLine(Schedule schedule) {
    if (!ScheduleDetailText.isLoaded(schedule)) {
      return "";
    }
    String start = schedule.getStartTime();
    String shown = start.length() == 16 ? start.substring(0, 10) + " " + start.substring(11) : start;
    return ScheduleForm.machineName(schedule.getMachine()) + ": " + schedule.getDescription() + ", starts " + shown
        + ", " + ScheduleLists.durationText(schedule) + ", every "
        + ScheduleLists.count(schedule.getRepeatEvery(), ScheduleCalendar.unitText(schedule));
  }

  /** The lines of all schedules by order of creation. */
  public static List<String> scheduleLines(List<Schedule> schedules) {
    List<String> lines = new ArrayList<>();
    for (Schedule schedule : ScheduleCsv.inCreationOrder(schedules)) {
      lines.add(scheduleLine(schedule));
    }
    return lines;
  }
}
