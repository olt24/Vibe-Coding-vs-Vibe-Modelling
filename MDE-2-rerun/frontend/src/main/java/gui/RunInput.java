package gui;

/**
 * What the entries of the run parameter form mean: the defaults and ranges of SRS Table 3.2, T and
 * the real duration. The text is read character by character, because the number parsing of the
 * browser answers "not a number" where Java fails, and the two have to agree.
 */
public class RunInput {

  /** The kinds of entries, each with its range. */
  public static final String DAYS = "days";
  public static final String HOURS = "hours";
  public static final String MINUTES = "minutes";
  public static final String SPEED = "speed";
  public static final String INTERVAL = "interval";
  public static final String MULTIPLIER = "multiplier";

  public static final String DEFAULT_DAYS = "0";
  public static final String DEFAULT_HOURS = "2";
  public static final String DEFAULT_MINUTES = "30";
  public static final String DEFAULT_SPEED = "2";
  public static final String DEFAULT_INTERVAL = "1.0";
  public static final String DEFAULT_MULTIPLIER = "1.0";

  /** What is shown for a value that cannot be computed from the entries. */
  public static final String UNKNOWN = "-";

  private static final int MINUTES_PER_DAY = 1440;
  private static final int MAX_DURATION_MINUTES = 365 * MINUTES_PER_DAY;
  private static final String DIGITS = "0123456789";

  /** The whole number the text holds, or -1 if it holds none. */
  public static int whole(String text) {
    if (text == null) {
      return -1;
    }
    String digits = text.trim();
    if (digits.length() == 0 || digits.length() > 6) {
      return -1;
    }
    int value = 0;
    for (int i = 0; i < digits.length(); i++) {
      int digit = DIGITS.indexOf(digits.substring(i, i + 1));
      if (digit < 0) {
        return -1;
      }
      value = value * 10 + digit;
    }
    return value;
  }

  /** The tenths of a number with at most one decimal after a point or comma, or -1. */
  public static int tenths(String text) {
    if (text == null) {
      return -1;
    }
    String number = text.trim().replace(",", ".");
    int point = number.indexOf(".");
    if (point < 0) {
      int value = whole(number);
      return value < 0 ? -1 : value * 10;
    }
    String decimal = number.substring(point + 1);
    int before = whole(number.substring(0, point));
    int after = whole(decimal);
    if (decimal.length() != 1 || before < 0 || after < 0) {
      return -1;
    }
    return before * 10 + after;
  }

  /** The number an entry with a decimal stands for; only for a valid entry. */
  public static double decimal(String text) {
    return tenths(text) / 10.0;
  }

  /** Whether the text lies in the range of its kind. */
  public static boolean isValid(String kind, String text) {
    if (kind.equals(DAYS)) {
      return within(whole(text), 0, 365);
    }
    if (kind.equals(HOURS)) {
      return within(whole(text), 0, 23);
    }
    if (kind.equals(MINUTES)) {
      return within(whole(text), 0, 59);
    }
    if (kind.equals(SPEED)) {
      return within(whole(text), 1, 500);
    }
    if (kind.equals(INTERVAL)) {
      return within(tenths(text), 10, 50);
    }
    return within(tenths(text), 5, 20);
  }

  /** The allowed values of a kind, in words. */
  public static String range(String kind) {
    if (kind.equals(DAYS)) {
      return "Allowed: 0 to 365";
    }
    if (kind.equals(HOURS)) {
      return "Allowed: 0 to 23";
    }
    if (kind.equals(MINUTES)) {
      return "Allowed: 0 to 59";
    }
    if (kind.equals(SPEED)) {
      return "Allowed: 1 to 500";
    }
    if (kind.equals(INTERVAL)) {
      return "Allowed: 1.0 to 5.0 with one decimal";
    }
    return "Allowed: 0.5 to 2.0 with one decimal";
  }

  /** T in minutes as entered, whether allowed or not; -1 if a part is invalid. */
  public static int enteredMinutes(String days, String hours, String minutes) {
    if (!isValid(DAYS, days) || !isValid(HOURS, hours) || !isValid(MINUTES, minutes)) {
      return -1;
    }
    return whole(days) * MINUTES_PER_DAY + whole(hours) * 60 + whole(minutes);
  }

  /** Whether the three parts give a T between 1 min and 365 days. */
  public static boolean isDurationValid(String days, String hours, String minutes) {
    return within(enteredMinutes(days, hours, minutes), 1, MAX_DURATION_MINUTES);
  }

  public static String durationText(String days, String hours, String minutes) {
    int total = enteredMinutes(days, hours, minutes);
    if (total < 0) {
      return "T = " + UNKNOWN;
    }
    if (!isDurationValid(days, hours, minutes)) {
      return "T = " + total + " min is not allowed: 1 min to 365 days";
    }
    return "T = " + total + " min";
  }

  /** T × 60 ÷ s seconds, with one decimal only where needed. */
  public static String realDurationText(String days, String hours, String minutes, String speed) {
    if (!isDurationValid(days, hours, minutes) || !isValid(SPEED, speed)) {
      return "Real duration: " + UNKNOWN;
    }
    int factor = whole(speed);
    int tenthsOfSeconds = (enteredMinutes(days, hours, minutes) * 600 + factor / 2) / factor;
    int seconds = tenthsOfSeconds / 10;
    int rest = tenthsOfSeconds - seconds * 10;
    return "Real duration: " + seconds + (rest == 0 ? "" : "." + rest) + " s";
  }

  private static boolean within(int value, int min, int max) {
    return value >= min && value <= max;
  }
}
