package gui.logic;

import dtps.RepeatUnit;

import java.util.ArrayList;
import java.util.List;

/**
 * The occurrences of a schedule as the calendar shows them (SCH-2, interpretations I-4 to I-6): occurrence k
 * is the start plus k intervals, up to and including the time {@link DtpsUiConstants#CALENDAR_HORIZON_YEARS}
 * years after the start. Plain Java that JSweet can transpile, testable on the JVM.
 */
public class Occurrences {

  private static final int MINUTES_PER_HOUR = 60;
  private static final int MINUTES_PER_DAY = 1440;
  private static final int MONTHS_PER_YEAR = 12;

  /**
   * @param startTime   {@code yyyy-MM-ddTHH:mm}
   * @param repeatEvery the number of units between two occurrences, at least 1
   * @return the minute stamps of the occurrences from {@code from} to {@code to}, both included, in order
   */
  public static List<Double> within(String startTime, int repeatEvery, RepeatUnit unit, double from, double to) {
    List<Double> found = new ArrayList<>();
    double start = CalendarMath.minuteStamp(startTime);
    CalendarMath.Day first = CalendarMath.parseDate(startTime.substring(0, 10));
    double timeOfDay = start - CalendarMath.dayNumber(first.year, first.month, first.day) * 1440.0;
    double horizon = stampAfterMonths(first, timeOfDay,
        DtpsUiConstants.CALENDAR_HORIZON_YEARS * MONTHS_PER_YEAR);
    double last = Math.min(to, horizon);
    if (unit == RepeatUnit.MONTHS || unit == RepeatUnit.YEARS) {
      double months = repeatEvery * (unit == RepeatUnit.YEARS ? 1.0 * MONTHS_PER_YEAR : 1.0);
      // counted from the start each time, so that a short month does not move later occurrences
      for (int k = 0; k * months <= DtpsUiConstants.CALENDAR_HORIZON_YEARS * MONTHS_PER_YEAR; k++) {
        double stamp = k == 0 ? start : stampAfterMonths(first, timeOfDay, (int) (k * months));
        if (stamp >= from && stamp <= last) {
          found.add(stamp);
        }
      }
      return found;
    }
    double step = repeatEvery * 1.0 * minutesOf(unit);
    for (double k = Math.max(0, Math.ceil((from - start) / step)); start + k * step <= last; k++) {
      found.add(start + k * step);
    }
    return found;
  }

  /** The minute stamp that stands for no occurrence before the end of the year 9999. */
  public static double none() {
    return CalendarMath.dayNumber(10000, 1, 1) * 1440.0;
  }

  /**
   * The first occurrence at or after a time, of the series without a horizon (SCH-3, interpretation I-4).
   *
   * @return its minute stamp, or {@link #none()}
   */
  public static double next(String startTime, int repeatEvery, RepeatUnit unit, double now) {
    double start = CalendarMath.minuteStamp(startTime);
    if (start >= now) {
      return start;
    }
    if (unit != RepeatUnit.MONTHS && unit != RepeatUnit.YEARS) {
      double step = repeatEvery * 1.0 * minutesOf(unit);
      return Math.min(none(), start + Math.ceil((now - start) / step) * step);
    }
    CalendarMath.Day first = CalendarMath.parseDate(startTime.substring(0, 10));
    CalendarMath.Day current = CalendarMath.dayOf((int) Math.floor(now / 1440));
    double timeOfDay = start - CalendarMath.dayNumber(first.year, first.month, first.day) * 1440.0;
    double months = repeatEvery * (unit == RepeatUnit.YEARS ? 1.0 * MONTHS_PER_YEAR : 1.0);
    int firstIndex = first.year * MONTHS_PER_YEAR + first.month - 1;
    double passed = current.year * MONTHS_PER_YEAR + current.month - 1 - firstIndex;
    // starts a step early, because the day and time within a month count too
    for (double k = Math.max(1, Math.floor(passed / months) - 1);
         firstIndex + k * months < 10000 * MONTHS_PER_YEAR; k++) {
      double stamp = stampAfterMonths(first, timeOfDay, (int) (k * months));
      if (stamp >= now) {
        return stamp;
      }
    }
    return none();
  }

  private static int minutesOf(RepeatUnit unit) {
    if (unit == RepeatUnit.HOURS) {
      return MINUTES_PER_HOUR;
    }
    return unit == RepeatUnit.DAYS ? MINUTES_PER_DAY : 7 * MINUTES_PER_DAY;
  }

  /** The same day and time so many months later; a day that month lacks becomes its last day (I-6). */
  private static double stampAfterMonths(CalendarMath.Day date, double timeOfDay, int months) {
    int index = date.year * MONTHS_PER_YEAR + date.month - 1 + months;
    int year = index / MONTHS_PER_YEAR;
    int month = index % MONTHS_PER_YEAR + 1;
    int day = Math.min(date.day, CalendarMath.daysInMonth(year, month));
    return CalendarMath.dayNumber(year, month, day) * 1440.0 + timeOfDay;
  }
}
