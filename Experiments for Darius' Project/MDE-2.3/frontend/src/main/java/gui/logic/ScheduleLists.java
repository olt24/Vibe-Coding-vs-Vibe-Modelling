package gui.logic;

import dtps.DurationUnit;
import dtps.RepeatUnit;
import dtps.Schedule;

import java.util.ArrayList;
import java.util.List;

/**
 * The lists beside the calendar (SCH-3) and the values of a schedule in readable form (SCH-4). Plain Java
 * that JSweet can transpile, testable on the JVM. A time is written {@code yyyy-MM-ddTHH:mm}.
 */
public class ScheduleLists {

  /** The first confirmed schedules by their next occurrence from now, soonest first. */
  public static List<Schedule> upcoming(List<Schedule> schedules, String now) {
    double from = CalendarMath.minuteStamp(now);
    List<Schedule> ordered = new ArrayList<>();
    List<Double> times = new ArrayList<>();
    // taken in the order of creation, which equal times keep
    for (Schedule schedule : ScheduleCsv.inOrderOfCreation(schedules)) {
      if (schedule.isExactTimeSpecified()) {
        double next = next(schedule, from);
        int position = 0;
        while (position < times.size() && times.get(position) <= next) {
          position++;
        }
        ordered.add(position, schedule);
        times.add(position, next);
      }
    }
    return first(ordered);
  }

  /** The first unconfirmed schedules in the order of creation (interpretation I-8). */
  public static List<Schedule> unconfirmed(List<Schedule> schedules) {
    List<Schedule> found = new ArrayList<>();
    for (Schedule schedule : ScheduleCsv.inOrderOfCreation(schedules)) {
      if (!schedule.isExactTimeSpecified()) {
        found.add(schedule);
      }
    }
    return first(found);
  }

  /** The date and time of the next occurrence from now. */
  public static String nextText(Schedule schedule, String now) {
    double next = next(schedule, CalendarMath.minuteStamp(now));
    if (next >= Occurrences.none()) {
      return "after the year 9999";
    }
    CalendarMath.Day day = CalendarMath.dayOf((int) Math.floor(next / 1440));
    return CalendarMath.formatDate(day.year, day.month, day.day) + " " + CalendarMath.formatTime(next);
  }

  public static String startText(Schedule schedule) {
    return schedule.getStartTime().substring(0, 10) + " " + schedule.getStartTime().substring(11, 16);
  }

  public static String durationText(Schedule schedule) {
    return counted(schedule.getDuration(), schedule.getDurationUnit() == DurationUnit.HOURS ? "hour" : "minute");
  }

  public static String intervalText(Schedule schedule) {
    return "every " + counted(schedule.getRepeatEvery(), unitName(schedule.getRepeatUnit()));
  }

  /** The labels of the lines of a schedule's details. */
  public static List<String> detailLabels() {
    List<String> labels = new ArrayList<>();
    labels.add("Description");
    labels.add("Machine");
    labels.add("Start");
    labels.add("Duration");
    labels.add("Interval");
    labels.add("Applied to monitoring");
    return labels;
  }

  public static String detail(Schedule schedule, String label) {
    if ("Description".equals(label)) {
      return schedule.getDescription();
    }
    if ("Machine".equals(label)) {
      return MonthView.machineName(schedule.getMachine());
    }
    if ("Start".equals(label)) {
      return startText(schedule);
    }
    if ("Duration".equals(label)) {
      return durationText(schedule);
    }
    if ("Interval".equals(label)) {
      return intervalText(schedule);
    }
    return schedule.isApplyToMonitoring() ? "yes" : "no";
  }

  private static double next(Schedule schedule, double from) {
    return Occurrences.next(schedule.getStartTime(), schedule.getRepeatEvery(), schedule.getRepeatUnit(), from);
  }

  private static String unitName(RepeatUnit unit) {
    if (unit == RepeatUnit.HOURS) {
      return "hour";
    }
    if (unit == RepeatUnit.DAYS) {
      return "day";
    }
    if (unit == RepeatUnit.MONTHS) {
      return "month";
    }
    return unit == RepeatUnit.YEARS ? "year" : "week";
  }

  private static String counted(int number, String unit) {
    return number + " " + unit + (number == 1 ? "" : "s");
  }

  private static List<Schedule> first(List<Schedule> schedules) {
    List<Schedule> first = new ArrayList<>();
    for (int i = 0; i < schedules.size() && i < DtpsUiConstants.PREVIEW_COUNT; i++) {
      first.add(schedules.get(i));
    }
    return first;
  }
}
