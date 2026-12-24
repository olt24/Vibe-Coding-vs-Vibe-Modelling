package gui;

/**
 * Parsing, range checks and formatting for the run parameter form (SRS Table 3.2). Plain static
 * code that is transpiled by JSweet: no exceptions are used for parsing and no integer division
 * is used, because both behave differently in JavaScript. The limits are those of the backend
 * validation, which still has the last word.
 */
public final class SimulationFormRules {

  public static final String DEFAULT_DAYS = "0";
  public static final String DEFAULT_HOURS = "2";
  public static final String DEFAULT_MINUTES = "30";
  public static final String DEFAULT_SPEED = "2";
  public static final String DEFAULT_INTERVAL = "1.0";
  public static final String DEFAULT_MULTIPLIER = "1.0";

  /** Machine names in process order (SRS Table 1.2). */
  public static final String[] MACHINES = {
      "SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"};

  private static final int MAX_DIGITS = 9;
  private static final double MAX_TOTAL_MINUTES = 365.0 * 1440.0;

  private SimulationFormRules() {
  }

  // ------------------------------------------------------------------ parsing

  /** A whole number written with digits only, or null. */
  public static Integer parseInteger(String text) {
    if (text == null) {
      return null;
    }
    String t = text.trim();
    if (t.length() == 0 || t.length() > MAX_DIGITS) {
      return null;
    }
    int value = 0;
    for (int i = 0; i < t.length(); i++) {
      char c = t.charAt(i);
      if (c < '0' || c > '9') {
        return null;
      }
      value = value * 10 + (c - '0');
    }
    return Integer.valueOf(value);
  }

  /** A number with at most one decimal (separator '.' or ','), or null. */
  public static Double parseOneDecimal(String text) {
    if (text == null) {
      return null;
    }
    String t = text.trim();
    int separator = -1;
    for (int i = 0; i < t.length(); i++) {
      char c = t.charAt(i);
      if (c == '.' || c == ',') {
        if (separator >= 0) {
          return null;
        }
        separator = i;
      }
    }
    String whole = separator < 0 ? t : t.substring(0, separator);
    String decimal = separator < 0 ? "" : t.substring(separator + 1);
    if (decimal.length() > 1) {
      return null;
    }
    Integer w = parseInteger(whole);
    if (w == null) {
      return null;
    }
    int tenth = 0;
    if (decimal.length() == 1) {
      Integer d = parseInteger(decimal);
      if (d == null) {
        return null;
      }
      tenth = d.intValue();
    }
    return Double.valueOf(w.intValue() + tenth / 10.0);
  }

  // ------------------------------------------------------------------ range checks

  /** The reason an integer entry is invalid, or null. */
  public static String integerError(String label, String text, int min, int max) {
    Integer v = parseInteger(text);
    if (v == null || v.intValue() < min || v.intValue() > max) {
      return label + " must be a whole number between " + min + " and " + max + ".";
    }
    return null;
  }

  /** The reason a one-decimal entry is invalid, or null. */
  public static String decimalError(String label, String text, double min, double max) {
    Double v = parseOneDecimal(text);
    if (v == null || v.doubleValue() < min - 1e-9 || v.doubleValue() > max + 1e-9) {
      return label + " must be a number between " + oneDecimal(min) + " and " + oneDecimal(max)
          + " with one decimal.";
    }
    return null;
  }

  /**
   * The first problem of the whole form in the order of the inputs, or null if the form is valid.
   *
   * @param multipliers the six multiplier entries in process order
   */
  public static String firstError(String days, String hours, String minutes, String speed,
      String interval, String[] multipliers) {
    String e = integerError("Days", days, 0, 365);
    if (e == null) {
      e = integerError("Hours", hours, 0, 23);
    }
    if (e == null) {
      e = integerError("Minutes", minutes, 0, 59);
    }
    if (e == null) {
      double total = totalMinutes(days, hours, minutes).doubleValue();
      if (total < 1) {
        e = "The simulated duration must be at least 1 minute.";
      } else if (total > MAX_TOTAL_MINUTES) {
        e = "The simulated duration must not exceed 365 days.";
      }
    }
    if (e == null) {
      e = integerError("The speed multiplier", speed, 1, 500);
    }
    if (e == null) {
      e = decimalError("The package generation interval", interval, 1.0, 5.0);
    }
    for (int i = 0; e == null && i < MACHINES.length; i++) {
      e = decimalError("The multiplier of " + MACHINES[i], multipliers[i], 0.5, 2.0);
    }
    return e;
  }

  // ------------------------------------------------------------------ derived values

  /** T in minutes, or null while days, hours or minutes are not valid numbers. */
  public static Double totalMinutes(String days, String hours, String minutes) {
    Integer d = parseInteger(days);
    Integer h = parseInteger(hours);
    Integer m = parseInteger(minutes);
    if (d == null || h == null || m == null) {
      return null;
    }
    return Double.valueOf(d.intValue() * 1440.0 + h.intValue() * 60.0 + m.intValue());
  }

  /** Text for T, e.g. "150 minutes", or a dash. */
  public static String durationText(String days, String hours, String minutes) {
    Double t = totalMinutes(days, hours, minutes);
    if (t == null) {
      return "-";
    }
    return wholeNumber(t.doubleValue()) + " minutes";
  }

  /** Text for the real duration T x 60 / s in seconds, e.g. "4500 seconds", or a dash. */
  public static String realDurationText(String days, String hours, String minutes, String speed) {
    Double t = totalMinutes(days, hours, minutes);
    Integer s = parseInteger(speed);
    if (t == null || s == null || s.intValue() < 1) {
      return "-";
    }
    double seconds = t.doubleValue() * 60.0 / s.intValue();
    double tenths = Math.floor(seconds * 10.0 + 0.5);
    if (tenths % 10.0 == 0.0) {
      return wholeNumber(tenths / 10.0) + " seconds";
    }
    return wholeNumber(Math.floor(tenths / 10.0)) + "." + wholeNumber(tenths % 10.0) + " seconds";
  }

  // ------------------------------------------------------------------ formatting

  /** A non-negative whole number without exponent or decimals. */
  static String wholeNumber(double value) {
    return String.valueOf((long) Math.floor(value + 0.5));
  }

  /** A number with exactly one decimal, e.g. 5 -> "5.0". */
  static String oneDecimal(double value) {
    double tenths = Math.floor(value * 10.0 + 0.5);
    return wholeNumber(Math.floor(tenths / 10.0)) + "." + wholeNumber(tenths % 10.0);
  }
}
