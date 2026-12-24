/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.RepeatUnit;
import dtps.Schedule;

import java.util.ArrayList;
import java.util.List;

/**
 * The month calendar (SCH-2). A cell is the date of a day of the shown month, or the date led by
 * {@link #OUTSIDE} for a day of a neighbouring month that fills a week; such a day stays empty.
 * JSweet-safe.
 */
public class ScheduleCalendar {

  public static final String OUTSIDE = "~";

  private static final String[] MONTHS = {"January", "February", "March", "April", "May", "June", "July",
      "August", "September", "October", "November", "December"};

  public static String title(int year, int month) {
    return month < 1 || month > 12 ? "" : MONTHS[month - 1] + " " + year;
  }

  /** The Mondays of the weeks that hold days of the month. */
  public static List<String> weeks(int year, int month) {
    List<String> weeks = new ArrayList<>();
    if (month < 1 || month > 12) {
      return weeks;
    }
    int first = CalendarDates.dayNumber(year, month, 1);
    int last = first + CalendarDates.daysInMonth(year, month) - 1;
    // 1970-01-01 was a Thursday
    int sinceMonday = ((first + 3) % 7 + 7) % 7;
    for (int monday = first - sinceMonday; monday <= last; monday += 7) {
      weeks.add(CalendarDates.dateOf(monday));
    }
    return weeks;
  }

  /** The seven cells of a week of the shown month. */
  public static List<String> cells(int year, int month, String monday) {
    List<String> cells = new ArrayList<>();
    int day = CalendarDates.parseDay(monday);
    for (int i = 0; i < 7; i++) {
      int[] parts = CalendarDates.dateOfDay(day + i);
      String date = CalendarDates.dateOf(day + i);
      cells.add(parts[0] == year && parts[1] == month ? date : OUTSIDE + date);
    }
    return cells;
  }

  public static boolean isOutside(String cell) {
    return cell.startsWith(OUTSIDE);
  }

  /** The number of the day within its month. */
  public static String dayLabel(String cell) {
    String date = isOutside(cell) ? cell.substring(1) : cell;
    return "" + RunForm.wholeNumber(date.substring(8, 10));
  }

  /** The times at which a schedule occurs on the day of a cell. */
  public static List<String> times(String startTime, int every, RepeatUnit unit, String cell) {
    List<String> times = new ArrayList<>();
    if (cell == null || startTime == null || isOutside(cell)) {
      return times;
    }
    double from = (double) CalendarDates.parseDay(cell) * CalendarDates.MINUTES_PER_DAY;
    List<Double> occurrences = CalendarDates.occurrences(CalendarDates.moment(startTime), every, unit, from,
        from + CalendarDates.MINUTES_PER_DAY);
    for (Double at : occurrences) {
      times.add(CalendarDates.timeOf(at));
    }
    return times;
  }

  /** The schedules that occur on the day of a cell, the earliest first, then the oldest. */
  public static List<Schedule> onDay(List<Schedule> schedules, String cell) {
    List<Schedule> found = new ArrayList<>();
    List<String> firsts = new ArrayList<>();
    if (schedules == null) {
      return found;
    }
    for (Schedule schedule : schedules) {
      List<String> times = times(schedule.getStartTime(), schedule.getRepeatEvery(), schedule.getRepeatUnit(),
          cell);
      if (times.isEmpty()) {
        continue;
      }
      String first = times.get(0);
      int position = 0;
      while (position < found.size() && (firsts.get(position).compareTo(first) < 0
          || firsts.get(position).equals(first) && found.get(position).getGemId() < schedule.getGemId())) {
        position++;
      }
      found.add(position, schedule);
      firsts.add(position, first);
    }
    return found;
  }

  /** The times of the occurrences of a day, the description and the machine. */
  public static String label(List<String> times, String description, String machine) {
    StringBuilder label = new StringBuilder();
    for (String time : times) {
      label.append(label.length() == 0 ? "" : ", ").append(time);
    }
    return label + " " + description + " · " + ScheduleMachines.displayName(machine);
  }
}
