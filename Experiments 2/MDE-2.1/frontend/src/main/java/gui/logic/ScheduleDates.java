/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/**
 * Calendar arithmetic with whole numbers (Decision "UI-only computations"): a day is the number of
 * days since 1970-01-01, a time the number of minutes since then, both as local wall time without
 * any shift for daylight saving. Plain Java that gives the same results in the browser, where the
 * date classes of the JVM are not reliable.
 */
public class ScheduleDates {

  public static final long MINUTES_PER_DAY = 1440;

  public static boolean isLeap(int year) {
    return year % 4 == 0 && (year % 100 != 0 || year % 400 == 0);
  }

  public static int daysInMonth(int year, int month) {
    if (month == 2) {
      return isLeap(year) ? 29 : 28;
    }
    return month == 4 || month == 6 || month == 9 || month == 11 ? 30 : 31;
  }

  public static boolean isRealDate(int year, int month, int day) {
    return year >= 1 && month >= 1 && month <= 12 && day >= 1 && day <= daysInMonth(year, month);
  }

  /** Whether a text is a real calendar date written yyyy-MM-dd. */
  public static boolean isDateText(String text) {
    return parseDate(text) != null;
  }

  /** {year, month, day} of a text yyyy-MM-dd, or null if it is not a real date written so. */
  public static int[] parseDate(String text) {
    if (text == null || text.length() != 10 || !text.substring(4, 5).equals("-") || !text.substring(7, 8).equals("-")) {
      return null;
    }
    long year = SimulationForm.parseWhole(text.substring(0, 4));
    long month = SimulationForm.parseWhole(text.substring(5, 7));
    long day = SimulationForm.parseWhole(text.substring(8, 10));
    if (year < 0 || month < 0 || day < 0 || !isRealDate((int) year, (int) month, (int) day)) {
      return null;
    }
    return new int[] {(int) year, (int) month, (int) day};
  }

  /** The number of minutes since 1970-01-01 00:00 of a text yyyy-MM-ddTHH:mm, or -1 if it is not one. */
  public static long parseMinutes(String text) {
    if (text == null || text.length() != 16 || !text.substring(10, 11).equals("T")
        || !text.substring(13, 14).equals(":")) {
      return -1;
    }
    int[] date = parseDate(text.substring(0, 10));
    long hour = SimulationForm.parseWhole(text.substring(11, 13));
    long minute = SimulationForm.parseWhole(text.substring(14, 16));
    if (date == null || hour < 0 || hour > 23 || minute < 0 || minute > 59) {
      return -1;
    }
    return daysFromCivil(date[0], date[1], date[2]) * MINUTES_PER_DAY + hour * 60 + minute;
  }

  // ---- days

  private static long floorDiv(long a, long b) {
    return (long) Math.floor((double) a / (double) b);
  }

  /** The day number of a date: days since 1970-01-01 (the algorithm of H. Hinnant). */
  public static long daysFromCivil(int year, int month, int day) {
    long y = month <= 2 ? year - 1 : year;
    long era = floorDiv(y, 400);
    long yearOfEra = y - era * 400;
    long monthIndex = month > 2 ? month - 3 : month + 9;
    long dayOfYear = floorDiv(153 * monthIndex + 2, 5) + day - 1;
    long dayOfEra = yearOfEra * 365 + floorDiv(yearOfEra, 4) - floorDiv(yearOfEra, 100) + dayOfYear;
    return era * 146097 + dayOfEra - 719468;
  }

  /** {year, month, day} of a day number. */
  public static int[] civilFromDays(long days) {
    long z = days + 719468;
    long era = floorDiv(z, 146097);
    long dayOfEra = z - era * 146097;
    long yearOfEra = floorDiv(dayOfEra - floorDiv(dayOfEra, 1460) + floorDiv(dayOfEra, 36524)
        - floorDiv(dayOfEra, 146096), 365);
    long dayOfYear = dayOfEra - (365 * yearOfEra + floorDiv(yearOfEra, 4) - floorDiv(yearOfEra, 100));
    long monthIndex = floorDiv(5 * dayOfYear + 2, 153);
    long day = dayOfYear - floorDiv(153 * monthIndex + 2, 5) + 1;
    long month = monthIndex < 10 ? monthIndex + 3 : monthIndex - 9;
    long year = yearOfEra + era * 400 + (month <= 2 ? 1 : 0);
    return new int[] {(int) year, (int) month, (int) day};
  }

  /** The day of the week of a day number: 0 for Monday to 6 for Sunday. */
  public static int weekday(long days) {
    long shifted = days + 3; // 1970-01-01 was a Thursday
    return (int) (shifted - floorDiv(shifted, 7) * 7);
  }

  /** The day number of the minute number. */
  public static long dayOf(long minutes) {
    return floorDiv(minutes, MINUTES_PER_DAY);
  }

  /** The minutes since midnight of the minute number. */
  public static int minuteOfDay(long minutes) {
    return (int) (minutes - dayOf(minutes) * MINUTES_PER_DAY);
  }

  // ---- months

  /** A month counted from year 0: year × 12 + (month - 1). */
  public static long monthNumber(int year, int month) {
    return (long) year * 12 + (month - 1);
  }

  /** The date k months after another; the day of the month is kept, or becomes the last day if the month is shorter. */
  public static long addMonths(int year, int month, int day, long months) {
    long total = monthNumber(year, month) + months;
    int targetYear = (int) floorDiv(total, 12);
    int targetMonth = (int) (total - floorDiv(total, 12) * 12) + 1;
    int targetDay = Math.min(day, daysInMonth(targetYear, targetMonth));
    return daysFromCivil(targetYear, targetMonth, targetDay);
  }

  // ---- text

  private static String pad(long value, int width) {
    String text = "" + value;
    while (text.length() < width) {
      text = "0" + text;
    }
    return text;
  }

  /** yyyy-MM-dd of a day number. */
  public static String dateText(long days) {
    int[] date = civilFromDays(days);
    return pad(date[0], 4) + "-" + pad(date[1], 2) + "-" + pad(date[2], 2);
  }

  /** HH:mm of a minute number. */
  public static String timeText(long minutes) {
    int minuteOfDay = minuteOfDay(minutes);
    return pad(minuteOfDay / 60, 2) + ":" + pad(minuteOfDay % 60, 2);
  }

  /** yyyy-MM-ddTHH:mm of a minute number. */
  public static String dateTimeText(long minutes) {
    return dateText(dayOf(minutes)) + "T" + timeText(minutes);
  }
}
