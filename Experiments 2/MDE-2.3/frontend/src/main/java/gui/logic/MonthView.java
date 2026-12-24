package gui.logic;

import dtps.Schedule;

import java.util.ArrayList;
import java.util.List;

/**
 * What the month calendar shows (SCH-2): the month, its days and what happens on them. A month is written
 * {@code yyyy-MM}, a day {@code yyyy-MM-dd}; a blank day fills a week outside the month. Plain Java that
 * JSweet can transpile, testable on the JVM.
 */
public class MonthView {

  public static final String WARNING_MARK = "⚠";

  private static final String NAMES =
      "January February March April May June July August September October November December";

  /** The month of a day. */
  public static String monthOf(String day) {
    return day.substring(0, 7);
  }

  /** The month so many months later, or earlier for a negative number; the first year is the earliest. */
  public static String shifted(String month, int months) {
    CalendarMath.Day first = CalendarMath.parseDate(month + "-01");
    int index = first.year * 12 + first.month - 1 + months;
    index = Math.max(12, Math.min(index, 9999 * 12 + 11));
    return monthOf(CalendarMath.formatDate(index / 12, index % 12 + 1, 1));
  }

  public static String title(String month) {
    CalendarMath.Day first = CalendarMath.parseDate(month + "-01");
    if (first == null) {
      return "";
    }
    return NAMES.split(" ")[first.month - 1] + " " + first.year;
  }

  /** The cells of the month in whole weeks from Monday: its days, with blanks around them. */
  public static List<String> days(String month) {
    List<String> days = new ArrayList<>();
    CalendarMath.Day first = CalendarMath.parseDate(month + "-01");
    if (first == null) {
      return days;
    }
    int blanks = CalendarMath.weekday(CalendarMath.dayNumber(first.year, first.month, 1));
    for (int i = 0; i < blanks; i++) {
      days.add("");
    }
    for (int day = 1; day <= CalendarMath.daysInMonth(first.year, first.month); day++) {
      days.add(CalendarMath.formatDate(first.year, first.month, day));
    }
    while (days.size() % 7 != 0) {
      days.add("");
    }
    return days;
  }

  public static String dayNumberText(String day) {
    return day.isEmpty() ? "" : "" + CalendarMath.parseDate(day).day;
  }

  /** The times of day, as {@code HH:mm}, at which the schedule occurs on the day. */
  public static List<String> times(Schedule schedule, String day) {
    List<String> times = new ArrayList<>();
    CalendarMath.Day date = CalendarMath.parseDate(day);
    if (date == null) {
      return times;
    }
    double start = CalendarMath.dayNumber(date.year, date.month, date.day) * 1440.0;
    for (Double stamp : Occurrences.within(schedule.getStartTime(), schedule.getRepeatEvery(),
        schedule.getRepeatUnit(), start, start + 1439)) {
      times.add(CalendarMath.formatTime(stamp));
    }
    return times;
  }

  /** The schedules that occur on the day, in the order of the list. */
  public static List<Schedule> schedulesOn(List<Schedule> schedules, String day) {
    List<Schedule> found = new ArrayList<>();
    if (schedules == null || day.isEmpty()) {
      return found;
    }
    for (Schedule schedule : schedules) {
      if (!times(schedule, day).isEmpty()) {
        found.add(schedule);
      }
    }
    return found;
  }

  public static String machineName(String scheduleKey) {
    int index = ScheduleInput.machineKeys().indexOf(scheduleKey);
    return index < 0 ? scheduleKey : DtpsUiConstants.MACHINE_NAMES.split(";")[index];
  }

  /**
   * The label of an occurrence: time, description and machine, behind a warning mark while the schedule is
   * unconfirmed.
   */
  public static String label(Schedule schedule, String time) {
    String mark = schedule.isExactTimeSpecified() ? "" : WARNING_MARK + " ";
    return mark + time + " " + schedule.getDescription() + " · " + machineName(schedule.getMachine());
  }
}
