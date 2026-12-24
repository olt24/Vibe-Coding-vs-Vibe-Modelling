package gui;

import java.util.List;

/**
 * The logic of the simulation parameter form: strict parsing of what the inputs deliver, the
 * range checks of SRS Table 3.2 with a message per field, and the display of the durations. Plain
 * Java that is transpiled for the browser: no streams, no String.format, no regular expressions
 * and no exceptions for parsing. Only Java code calls the static methods; the .gui files go
 * through instance helpers of the page and the form. The ranges mirror the backend; the backend
 * validates again and has the final word.
 */
public final class SimulationFormLogic {

  /** The machines in process order (SRS Table 1.2). */
  public static final String[] MACHINES = {
      "SortingLine01", "VacuumGripper02", "ConveyorBelt01",
      "VacuumGripper01", "MultiProcessing01", "HighBay01"
  };

  public static final String DEFAULT_DAYS = "0";
  public static final String DEFAULT_HOURS = "2";
  public static final String DEFAULT_MINUTES = "30";
  public static final String DEFAULT_SPEED = "2";
  public static final String DEFAULT_INTERVAL = "1.0";
  public static final String DEFAULT_MULTIPLIER = "1.0";

  public static final int MAX_DAYS = 365;
  public static final int MAX_HOURS = 23;
  public static final int MAX_MINUTES = 59;
  public static final int MAX_TOTAL_MINUTES = 365 * 1440;
  public static final int MAX_SPEED = 500;

  private static final int MAX_LENGTH = 15;

  private SimulationFormLogic() {
  }

  // --- parsing --------------------------------------------------------------------------------

  /** Whether the text is an optional minus, digits, and at most one dot with digits after it. */
  public static boolean isNumber(String text) {
    if (text == null) {
      return false;
    }
    String value = text.trim();
    if (value.length() == 0 || value.length() > MAX_LENGTH) {
      return false;
    }
    int digits = 0;
    int dots = 0;
    int digitsAfterDot = 0;
    for (int i = 0; i < value.length(); i++) {
      char c = value.charAt(i);
      if (c == '-' && i == 0 && value.length() > 1) {
        continue;
      }
      if (c == '.') {
        dots++;
        if (dots > 1) {
          return false;
        }
        continue;
      }
      if (c >= '0' && c <= '9') {
        digits++;
        if (dots == 1) {
          digitsAfterDot++;
        }
        continue;
      }
      return false;
    }
    return digits > 0 && !(dots == 1 && digitsAfterDot == 0);
  }

  /** Whether the text is a number without a fraction (digits after the dot all zero are fine). */
  public static boolean isWholeNumber(String text) {
    return isNumber(text) && fractionDigits(text) == 0;
  }

  /** The number of significant fraction digits: trailing zeros after the dot are not counted. */
  private static int fractionDigits(String text) {
    String value = text.trim();
    int dot = value.indexOf('.');
    if (dot < 0) {
      return 0;
    }
    int end = value.length();
    while (end > dot + 1 && value.charAt(end - 1) == '0') {
      end--;
    }
    return end - dot - 1;
  }

  /** The value of a text for which {@link #isNumber} is true; 0 for anything else. */
  public static double toNumber(String text) {
    if (!isNumber(text)) {
      return 0.0;
    }
    String value = text.trim();
    boolean negative = value.charAt(0) == '-';
    int start = negative ? 1 : 0;
    double whole = 0.0;
    double fraction = 0.0;
    double scale = 1.0;
    boolean afterDot = false;
    for (int i = start; i < value.length(); i++) {
      char c = value.charAt(i);
      if (c == '.') {
        afterDot = true;
      } else if (afterDot) {
        scale = scale / 10.0;
        fraction = fraction + (c - '0') * scale;
      } else {
        whole = whole * 10.0 + (c - '0');
      }
    }
    double result = whole + fraction;
    return negative ? -result : result;
  }

  /** The whole number a text stands for, or the fallback if it is not a whole number. */
  public static int toInt(String text, int fallback) {
    if (!isWholeNumber(text)) {
      return fallback;
    }
    return (int) Math.round(toNumber(text));
  }

  // --- the checks of the fields ---------------------------------------------------------------

  private static String notANumber(String label, boolean wholeNumber) {
    String text = label + " must be " + (wholeNumber ? "a whole number" : "a number");
    return text + " (use digits and a decimal point)";
  }

  private static String wholeNumberMessage(String label, String text, int min, int max) {
    if (!isWholeNumber(text)) {
      return notANumber(label, true) + " between " + min + " and " + max;
    }
    double value = toNumber(text);
    if (value < min || value > max) {
      return label + " must be between " + min + " and " + max;
    }
    return null;
  }

  private static String stepMessage(String label, String text, double min, double max,
      String range) {
    if (!isNumber(text)) {
      return notANumber(label, false) + " " + range;
    }
    double value = toNumber(text);
    if (fractionDigits(text) > 1) {
      return label + " must have at most one decimal place, " + range;
    }
    if (value < min - 1e-9 || value > max + 1e-9) {
      return label + " must be " + range;
    }
    return null;
  }

  public static String daysMessage(String text) {
    return wholeNumberMessage("Days", text, 0, MAX_DAYS);
  }

  public static String hoursMessage(String text) {
    return wholeNumberMessage("Hours", text, 0, MAX_HOURS);
  }

  public static String minutesMessage(String text) {
    return wholeNumberMessage("Minutes", text, 0, MAX_MINUTES);
  }

  public static String speedMessage(String text) {
    return wholeNumberMessage("Speed multiplier", text, 1, MAX_SPEED);
  }

  public static String intervalMessage(String text) {
    return stepMessage("Package generation interval", text, 1.0, 5.0,
        "between 1.0 and 5.0 minutes in steps of 0.1");
  }

  public static String multiplierMessage(String machine, String text) {
    return stepMessage("Power multiplier of " + machine, text, 0.5, 2.0,
        "between 0.5 and 2.0 in steps of 0.1");
  }

  /**
   * The check of the total duration, if the three parts are valid on their own: T has to be at
   * least 1 minute and at most 365 days. Null while a part is invalid (its own message shows).
   */
  public static String durationMessage(String days, String hours, String minutes) {
    if (daysMessage(days) != null || hoursMessage(hours) != null
        || minutesMessage(minutes) != null) {
      return null;
    }
    long total = totalMinutes(toInt(days, 0), toInt(hours, 0), toInt(minutes, 0));
    if (total < 1 || total > MAX_TOTAL_MINUTES) {
      return "The simulated duration must be between 1 minute and 365 days";
    }
    return null;
  }

  /** The first problem of the form in field order, or an empty text if every field is valid. */
  public static String firstProblem(String days, String hours, String minutes, String speed,
      String interval, List<String> multipliers) {
    String[] messages = {daysMessage(days), hoursMessage(hours), minutesMessage(minutes),
        durationMessage(days, hours, minutes), speedMessage(speed), intervalMessage(interval)};
    for (int i = 0; i < messages.length; i++) {
      if (messages[i] != null) {
        return messages[i];
      }
    }
    for (int i = 0; i < MACHINES.length; i++) {
      String text = multipliers != null && i < multipliers.size() ? multipliers.get(i) : null;
      String message = multiplierMessage(MACHINES[i], text);
      if (message != null) {
        return message;
      }
    }
    return "";
  }

  /** Whether all fields are valid, including the total duration. */
  public static boolean isFormValid(String days, String hours, String minutes, String speed,
      String interval, List<String> multipliers) {
    if (daysMessage(days) != null || hoursMessage(hours) != null
        || minutesMessage(minutes) != null || durationMessage(days, hours, minutes) != null
        || speedMessage(speed) != null || intervalMessage(interval) != null) {
      return false;
    }
    if (multipliers == null || multipliers.size() != MACHINES.length) {
      return false;
    }
    for (int i = 0; i < MACHINES.length; i++) {
      if (multiplierMessage(MACHINES[i], multipliers.get(i)) != null) {
        return false;
      }
    }
    return true;
  }

  // --- durations ------------------------------------------------------------------------------

  /**
   * The line under the inputs: T and the real duration, or the reason why they cannot be shown
   * (the first invalid part, the total duration, or the speed).
   */
  public static String durationText(String days, String hours, String minutes, String speed) {
    String problem = daysMessage(days);
    if (problem == null) {
      problem = hoursMessage(hours);
    }
    if (problem == null) {
      problem = minutesMessage(minutes);
    }
    if (problem == null) {
      problem = durationMessage(days, hours, minutes);
    }
    if (problem == null) {
      problem = speedMessage(speed);
    }
    if (problem != null) {
      return "Durations not available: " + problem;
    }
    long total = totalMinutes(toInt(days, 0), toInt(hours, 0), toInt(minutes, 0));
    long real = realSeconds(total, toInt(speed, 1));
    return "Simulated duration T = " + formatMinutes(total) + ", real duration = "
        + formatSeconds(real);
  }

  /** T = days × 1440 + hours × 60 + minutes. */
  public static long totalMinutes(int days, int hours, int minutes) {
    return days * 1440L + hours * 60L + minutes;
  }

  /** The real duration T × 60 ÷ s in whole seconds, rounded. */
  public static long realSeconds(long totalMinutes, int speed) {
    if (speed < 1) {
      return 0L;
    }
    return Math.round(totalMinutes * 60.0 / speed);
  }

  /** For example {@code 150 min (2 h 30 min)}; a duration below an hour has no bracket. */
  public static String formatMinutes(long minutes) {
    if (minutes < 60) {
      return minutes + " min";
    }
    return minutes + " min (" + parts(minutes * 60L, false) + ")";
  }

  /** For example {@code 4500 s (1 h 15 min 0 s)}; a duration below a minute has no bracket. */
  public static String formatSeconds(long seconds) {
    if (seconds < 60) {
      return seconds + " s";
    }
    return seconds + " s (" + parts(seconds, true) + ")";
  }

  /** Days, hours, minutes and seconds from the largest non-zero unit down. */
  private static String parts(long seconds, boolean withSeconds) {
    long days = seconds / 86400L;
    long hours = (seconds % 86400L) / 3600L;
    long minutes = (seconds % 3600L) / 60L;
    long secs = seconds % 60L;
    String text = "";
    boolean started = false;
    if (days > 0) {
      text = days + " d";
      started = true;
    }
    if (started || hours > 0) {
      text = text + (started ? " " : "") + hours + " h";
      started = true;
    }
    if (started || minutes > 0 || !withSeconds) {
      if (!withSeconds && started && minutes == 0) {
        return text;
      }
      text = text + (started ? " " : "") + minutes + " min";
      started = true;
    }
    if (withSeconds) {
      text = text + (started ? " " : "") + secs + " s";
    }
    return text;
  }
}
