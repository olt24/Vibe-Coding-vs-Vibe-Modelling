/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.RepeatUnit;
import dtps.Schedule;

import java.util.ArrayList;
import java.util.List;

/** The two lists beside the calendar (SCH-3, I-4, I-8). JSweet-safe. */
public class ScheduleLists {

  /** The moment of {@code yyyy-MM-ddTHH:mm:ss}. */
  public static double momentOfNow(String now) {
    return CalendarDates.moment(now) + RunForm.wholeNumber(now.substring(17, 19)) / 60.0;
  }

  private static double next(Schedule schedule, String now) {
    return CalendarDates.next(CalendarDates.moment(schedule.getStartTime()), schedule.getRepeatEvery(),
        schedule.getRepeatUnit(), momentOfNow(now));
  }

  /** The confirmed schedules that occur next, the earliest first, then the oldest. */
  public static List<Schedule> nextConfirmed(List<Schedule> schedules, String now) {
    List<Schedule> ordered = new ArrayList<>();
    List<Double> moments = new ArrayList<>();
    for (Schedule schedule : ScheduleCsv.inOrderOfCreation(schedules)) {
      if (!schedule.isExactTimeSpecified()) {
        continue;
      }
      double at = next(schedule, now);
      if (at > CalendarDates.latest()) {
        continue;
      }
      int position = 0;
      while (position < ordered.size() && moments.get(position) <= at) {
        position++;
      }
      ordered.add(position, schedule);
      moments.add(position, at);
    }
    return first(ordered);
  }

  /** The unconfirmed schedules, the oldest first. */
  public static List<Schedule> unconfirmed(List<Schedule> schedules) {
    List<Schedule> open = new ArrayList<>();
    for (Schedule schedule : ScheduleCsv.inOrderOfCreation(schedules)) {
      if (!schedule.isExactTimeSpecified()) {
        open.add(schedule);
      }
    }
    return first(open);
  }

  /** The date and time of the next occurrence, {@code yyyy-MM-dd HH:mm}. */
  public static String nextText(String startTime, int every, RepeatUnit unit, String now) {
    double at = CalendarDates.next(CalendarDates.moment(startTime), every, unit, momentOfNow(now));
    if (at > CalendarDates.latest()) {
      return "";
    }
    return CalendarDates.dateOf((int) Math.floor(at / CalendarDates.MINUTES_PER_DAY)) + " "
        + CalendarDates.timeOf(at);
  }

  private static List<Schedule> first(List<Schedule> schedules) {
    List<Schedule> first = new ArrayList<>();
    for (int i = 0; i < schedules.size() && i < UiConstants.PREVIEW_COUNT; i++) {
      first.add(schedules.get(i));
    }
    return first;
  }
}
