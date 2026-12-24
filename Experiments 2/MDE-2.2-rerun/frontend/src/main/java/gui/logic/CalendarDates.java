/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.RepeatUnit;

import java.util.ArrayList;
import java.util.List;

/**
 * Calendar arithmetic on whole numbers (SCH-2, I-5, I-6). Dates are {@code yyyy-MM-dd}, a day
 * number counts the days since 1970-01-01, and a moment is a number of minutes since then, in
 * wall-clock time without daylight-saving shifts. Moments are {@code double}, so that no interval
 * overflows. JSweet-safe.
 */
public class CalendarDates {

  public static final int MINUTES_PER_DAY = 1440;

  /** How far the calendar repeats a schedule. */
  public static final int HORIZON_YEARS = 2;

  private static final int LAST_YEAR = 1000000;
  private static final double NEVER = 1.0e15;

  private static int quotient(int value, int by) {
    return (int) Math.floor((double) value / by);
  }

  public static boolean isLeap(int year) {
    return year % 4 == 0 && (year % 100 != 0 || year % 400 == 0);
  }

  public static int daysInMonth(int year, int month) {
    if (month == 2) {
      return isLeap(year) ? 29 : 28;
    }
    return month == 4 || month == 6 || month == 9 || month == 11 ? 30 : 31;
  }

  public static int dayNumber(int year, int month, int day) {
    int y = month <= 2 ? year - 1 : year;
    int era = quotient(y, 400);
    int yearOfEra = y - era * 400;
    int dayOfYear = quotient(153 * (month > 2 ? month - 3 : month + 9) + 2, 5) + day - 1;
    int dayOfEra = yearOfEra * 365 + quotient(yearOfEra, 4) - quotient(yearOfEra, 100) + dayOfYear;
    return era * 146097 + dayOfEra - 719468;
  }

  /** Year, month and day of a day number. */
  public static int[] dateOfDay(int dayNumber) {
    int shifted = dayNumber + 719468;
    int era = quotient(shifted, 146097);
    int dayOfEra = shifted - era * 146097;
    int yearOfEra = quotient(dayOfEra - quotient(dayOfEra, 1460) + quotient(dayOfEra, 36524)
        - quotient(dayOfEra, 146096), 365);
    int dayOfYear = dayOfEra - (365 * yearOfEra + quotient(yearOfEra, 4) - quotient(yearOfEra, 100));
    int shiftedMonth = quotient(5 * dayOfYear + 2, 153);
    int day = dayOfYear - quotient(153 * shiftedMonth + 2, 5) + 1;
    int month = shiftedMonth < 10 ? shiftedMonth + 3 : shiftedMonth - 9;
    int year = yearOfEra + era * 400 + (month <= 2 ? 1 : 0);
    return new int[] {year, month, day};
  }

  private static String padded(int value, int width) {
    String text = "" + value;
    while (text.length() < width) {
      text = "0" + text;
    }
    return text;
  }

  public static String date(int year, int month, int day) {
    return padded(year, 4) + "-" + padded(month, 2) + "-" + padded(day, 2);
  }

  public static String dateOf(int dayNumber) {
    int[] parts = dateOfDay(dayNumber);
    return date(parts[0], parts[1], parts[2]);
  }

  /** The day number of a date {@code yyyy-MM-dd} that exists, or null. */
  public static Integer parseDay(String text) {
    if (text == null || text.length() != 10 || !text.substring(4, 5).equals("-")
        || !text.substring(7, 8).equals("-")) {
      return null;
    }
    int year = RunForm.wholeNumber(text.substring(0, 4));
    int month = RunForm.wholeNumber(text.substring(5, 7));
    int day = RunForm.wholeNumber(text.substring(8, 10));
    if (year < 1 || month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) {
      return null;
    }
    int number = dayNumber(year, month, day);
    return dateOf(number).equals(text) ? number : null;
  }

  /** The moment of a start time {@code yyyy-MM-ddTHH:mm}. */
  public static double moment(String startTime) {
    int day = parseDay(startTime.substring(0, 10));
    int hour = RunForm.wholeNumber(startTime.substring(11, 13));
    int minute = RunForm.wholeNumber(startTime.substring(14, 16));
    return (double) day * MINUTES_PER_DAY + hour * 60 + minute;
  }

  /** The time of day {@code HH:mm} of a moment. */
  public static String timeOf(double moment) {
    int minutes = (int) (moment - Math.floor(moment / MINUTES_PER_DAY) * MINUTES_PER_DAY);
    return padded(quotient(minutes, 60), 2) + ":" + padded(minutes % 60, 2);
  }

  /** The minutes of an interval of hours, days or weeks, or 0 for months and years. */
  private static int unitMinutes(RepeatUnit unit) {
    if (unit == RepeatUnit.HOURS) {
      return 60;
    }
    if (unit == RepeatUnit.DAYS) {
      return MINUTES_PER_DAY;
    }
    if (unit == RepeatUnit.WEEKS) {
      return 7 * MINUTES_PER_DAY;
    }
    return 0;
  }

  /**
   * Occurrence k of a series, counted from its start. A month or year interval keeps the day of the
   * month and takes the last day where the month is shorter.
   */
  public static double occurrence(double start, int k, int every, RepeatUnit unit) {
    int minutes = unitMinutes(unit);
    if (minutes > 0) {
      return start + (double) k * every * minutes;
    }
    int startDay = (int) Math.floor(start / MINUTES_PER_DAY);
    double timeOfDay = start - (double) startDay * MINUTES_PER_DAY;
    int[] parts = dateOfDay(startDay);
    double months = (double) parts[0] * 12 + parts[1] - 1
        + (double) k * every * (unit == RepeatUnit.YEARS ? 12 : 1);
    double year = Math.floor(months / 12);
    if (year > LAST_YEAR) {
      return NEVER;
    }
    int month = (int) (months - year * 12) + 1;
    int day = Math.min(parts[2], daysInMonth((int) year, month));
    return (double) dayNumber((int) year, month, day) * MINUTES_PER_DAY + timeOfDay;
  }

  /** The last moment of the year 9999; nothing later is listed. */
  public static double latest() {
    return (double) dayNumber(9999, 12, 31) * MINUTES_PER_DAY + MINUTES_PER_DAY - 1;
  }

  /**
   * The first occurrence at or after a moment, on the series without a horizon (I-4); later than
   * {@link #latest()} if there is none before the year 10000.
   */
  public static double next(double start, int every, RepeatUnit unit, double now) {
    if (now <= start) {
      return start;
    }
    int minutes = unitMinutes(unit);
    if (minutes > 0) {
      double step = (double) every * minutes;
      return start + Math.ceil((now - start) / step) * step;
    }
    int[] from = dateOfDay((int) Math.floor(start / MINUTES_PER_DAY));
    int[] to = dateOfDay((int) Math.floor(now / MINUTES_PER_DAY));
    double step = (double) every * (unit == RepeatUnit.YEARS ? 12 : 1);
    // one interval short of the distance in months, then walk up
    int k = (int) Math.max(0, Math.floor(((to[0] - from[0]) * 12 + to[1] - from[1]) / step) - 1);
    double at = occurrence(start, k, every, unit);
    while (at < now) {
      k++;
      at = occurrence(start, k, every, unit);
    }
    return at;
  }

  /** The last moment at which the calendar still shows an occurrence. */
  public static double horizon(double start) {
    return occurrence(start, 1, HORIZON_YEARS, RepeatUnit.YEARS);
  }

  /** The occurrences from {@code from} up to before {@code before}, not beyond the horizon. */
  public static List<Double> occurrences(double start, int every, RepeatUnit unit, double from, double before) {
    List<Double> found = new ArrayList<>();
    double last = horizon(start);
    int k = 0;
    int minutes = unitMinutes(unit);
    if (minutes > 0 && from > start) {
      k = (int) Math.ceil((from - start) / ((double) every * minutes));
    }
    double at = occurrence(start, k, every, unit);
    while (at < before && at <= last) {
      if (at >= from) {
        found.add(at);
      }
      k++;
      at = occurrence(start, k, every, unit);
    }
    return found;
  }
}
