package gui.logic;

/**
 * Calendar arithmetic on whole numbers: years, months, days and minutes of local wall time, without time
 * zones (PLAN.md "UI-only computations", I-6, I-7). A day number counts the days since 1970-01-01, a minute
 * stamp the minutes since then. Plain Java that JSweet can transpile, testable on the JVM.
 */
public class CalendarMath {

  /** A date of the calendar. */
  public static class Day {
    public int year;
    public int month;
    public int day;

    public Day(int year, int month, int day) {
      this.year = year;
      this.month = month;
      this.day = day;
    }
  }

  private static final String DIGITS = "0123456789";

  public static boolean isLeapYear(int year) {
    return year % 4 == 0 && (year % 100 != 0 || year % 400 == 0);
  }

  public static int daysInMonth(int year, int month) {
    if (month == 2) {
      return isLeapYear(year) ? 29 : 28;
    }
    return month == 4 || month == 6 || month == 9 || month == 11 ? 30 : 31;
  }

  /** The days from 1970-01-01 to the date. */
  public static int dayNumber(int year, int month, int day) {
    // counts in years that start on 1 March, so that the leap day comes last
    int shiftedYear = month <= 2 ? year - 1 : year;
    int era = shiftedYear / 400;
    int yearOfEra = shiftedYear - era * 400;
    int shiftedMonth = month > 2 ? month - 3 : month + 9;
    int dayOfYear = (153 * shiftedMonth + 2) / 5 + day - 1;
    int dayOfEra = yearOfEra * 365 + yearOfEra / 4 - yearOfEra / 100 + dayOfYear;
    return era * 146097 + dayOfEra - 719468;
  }

  /** The date of a day number from the year 1 on. */
  public static Day dayOf(int dayNumber) {
    int shifted = dayNumber + 719468;
    int era = shifted / 146097;
    int dayOfEra = shifted - era * 146097;
    int yearOfEra = (dayOfEra - dayOfEra / 1460 + dayOfEra / 36524 - dayOfEra / 146096) / 365;
    int dayOfYear = dayOfEra - (365 * yearOfEra + yearOfEra / 4 - yearOfEra / 100);
    int shiftedMonth = (5 * dayOfYear + 2) / 153;
    int day = dayOfYear - (153 * shiftedMonth + 2) / 5 + 1;
    int month = shiftedMonth < 10 ? shiftedMonth + 3 : shiftedMonth - 9;
    int year = yearOfEra + era * 400 + (month <= 2 ? 1 : 0);
    return new Day(year, month, day);
  }

  /** The day of the week, 0 for Monday to 6 for Sunday. */
  public static int weekday(int dayNumber) {
    // 1970-01-01 was a Thursday
    return ((dayNumber + 3) % 7 + 7) % 7;
  }

  /** The date of {@code yyyy-MM-dd}, or null if the text is no such date. */
  public static Day parseDate(String text) {
    if (text == null || text.length() != 10 || !"-".equals(text.substring(4, 5))
        || !"-".equals(text.substring(7, 8))) {
      return null;
    }
    int year = number(text.substring(0, 4));
    int month = number(text.substring(5, 7));
    int day = number(text.substring(8, 10));
    if (year < 1 || month < 1 || month > 12 || day < 1 || day > daysInMonth(year, month)) {
      return null;
    }
    return new Day(year, month, day);
  }

  /** The minute stamp of {@code yyyy-MM-ddTHH:mm}. */
  public static double minuteStamp(String dateTime) {
    Day date = parseDate(dateTime.substring(0, 10));
    int minutes = number(dateTime.substring(11, 13)) * 60 + number(dateTime.substring(14, 16));
    return dayNumber(date.year, date.month, date.day) * 1440.0 + minutes;
  }

  public static String formatDate(int year, int month, int day) {
    return padded(year, 4) + "-" + padded(month, 2) + "-" + padded(day, 2);
  }

  /** The time of day of a minute stamp as {@code HH:mm}. */
  public static String formatTime(double minuteStamp) {
    int minutes = (int) (minuteStamp - Math.floor(minuteStamp / 1440) * 1440);
    return padded(minutes / 60, 2) + ":" + padded(minutes % 60, 2);
  }

  private static String padded(int value, int width) {
    String text = "" + value;
    while (text.length() < width) {
      text = "0" + text;
    }
    return text;
  }

  /** The value of a text of digits, or -1 if it holds anything else. */
  private static int number(String text) {
    int value = 0;
    for (int i = 0; i < text.length(); i++) {
      int digit = DIGITS.indexOf(text.substring(i, i + 1));
      if (digit < 0) {
        return -1;
      }
      value = value * 10 + digit;
    }
    return value;
  }
}
