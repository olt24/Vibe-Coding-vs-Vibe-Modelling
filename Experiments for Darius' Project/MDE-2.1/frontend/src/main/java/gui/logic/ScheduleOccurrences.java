/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import java.util.ArrayList;
import java.util.List;

/**
 * The occurrences of a schedule (SRS SCH-2; Interpretations I-4 to I-6): the start plus k times its
 * interval, from the start up to and including the start plus two years. Occurrence k is computed
 * from the start. Hours, days and weeks are wall-clock minutes; months and years keep the day of the
 * month of the start and use the last day of a shorter month. Plain Java that also runs in the browser.
 */
public class ScheduleOccurrences {

  /** The calendar horizon in months (SRS CALENDAR_HORIZON, two years). */
  public static final int HORIZON_MONTHS = 24;

  /** The last occurrence that may be shown: the start plus two years, with the start's time of day. */
  public static long horizonEnd(long startMinutes) {
    long startDay = ScheduleDates.dayOf(startMinutes);
    int[] date = ScheduleDates.civilFromDays(startDay);
    long endDay = ScheduleDates.addMonths(date[0], date[1], date[2], HORIZON_MONTHS);
    return endDay * ScheduleDates.MINUTES_PER_DAY + ScheduleDates.minuteOfDay(startMinutes);
  }

  /** The length of a fixed interval unit in minutes, 0 for months and years or an unknown unit. */
  public static long unitMinutes(String unit) {
    if ("hours".equals(unit)) {
      return 60;
    }
    if ("days".equals(unit)) {
      return ScheduleDates.MINUTES_PER_DAY;
    }
    return "weeks".equals(unit) ? 7 * ScheduleDates.MINUTES_PER_DAY : 0;
  }

  /** The minute number of occurrence k. */
  public static long occurrence(long startMinutes, int every, String unit, long k) {
    long step = unitMinutes(unit);
    if (step > 0) {
      return startMinutes + k * every * step;
    }
    int[] date = ScheduleDates.civilFromDays(ScheduleDates.dayOf(startMinutes));
    long months = k * every * ("years".equals(unit) ? 12 : 1);
    long day = ScheduleDates.addMonths(date[0], date[1], date[2], months);
    return day * ScheduleDates.MINUTES_PER_DAY + ScheduleDates.minuteOfDay(startMinutes);
  }

  /**
   * The occurrences, as minute numbers in ascending order, that fall into [from, to] and are not
   * after the horizon. Occurrences before the start do not exist. Only the ones in the range are
   * computed, so an hourly schedule costs no more than its occurrences in the range.
   */
  public static List<Long> between(long startMinutes, int every, String unit, long from, long to) {
    List<Long> found = new ArrayList<>();
    if (startMinutes < 0 || every < 1 || to < from) {
      return found;
    }
    long last = Math.min(to, horizonEnd(startMinutes));
    long step = unitMinutes(unit);
    if (step > 0) {
      long stride = every * step;
      long first = from <= startMinutes ? 0 : (long) Math.ceil((double) (from - startMinutes) / (double) stride);
      for (long k = first; startMinutes + k * stride <= last; k++) {
        found.add(startMinutes + k * stride);
      }
      return found;
    }
    if (!"months".equals(unit) && !"years".equals(unit)) {
      return found;
    }
    for (long k = 0; occurrence(startMinutes, every, unit, k) <= last; k++) {
      long minutes = occurrence(startMinutes, every, unit, k);
      if (minutes >= from) {
        found.add(minutes);
      }
    }
    return found;
  }

  /**
   * The first occurrence at or after now (Interpretation I-4): the unlimited series, so the horizon
   * of the calendar does not apply. -1 if the schedule has no valid start or interval.
   */
  public static long nextAtOrAfter(long startMinutes, int every, String unit, long now) {
    if (startMinutes < 0 || every < 1) {
      return -1;
    }
    if (now <= startMinutes) {
      return startMinutes;
    }
    long step = unitMinutes(unit);
    if (step > 0) {
      long stride = every * step;
      long k = (long) Math.ceil((double) (now - startMinutes) / (double) stride);
      return startMinutes + k * stride;
    }
    if (!"months".equals(unit) && !"years".equals(unit)) {
      return -1;
    }
    long unitMonths = every * ("years".equals(unit) ? 12 : 1L);
    int[] start = ScheduleDates.civilFromDays(ScheduleDates.dayOf(startMinutes));
    int[] today = ScheduleDates.civilFromDays(ScheduleDates.dayOf(now));
    long monthsBetween = ScheduleDates.monthNumber(today[0], today[1]) - ScheduleDates.monthNumber(start[0], start[1]);
    // every occurrence before this k lies in an earlier month than now, so none of them is at or after it
    long k = Math.max(0, (long) Math.floor((double) monthsBetween / (double) unitMonths) - 1);
    while (occurrence(startMinutes, every, unit, k) < now) {
      k++;
    }
    return occurrence(startMinutes, every, unit, k);
  }

  /** Every occurrence of a schedule within the horizon. */
  public static List<Long> all(long startMinutes, int every, String unit) {
    return between(startMinutes, every, unit, startMinutes, horizonEnd(startMinutes));
  }
}
