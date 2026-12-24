package gui.logic;

import java.util.ArrayList;
import java.util.List;

/**
 * Suggested maintenance slots of a day for a peak window and a duration (SCH-6, steps 1 to 4, PLAN.md I-26).
 * All times are minutes of the day. The throughput is kept as a whole number, scaled by the time outside the
 * window, so that depletions compare exactly. Plain Java that JSweet can transpile, testable on the JVM.
 */
public class SlotSuggestions {

  /** The minutes between two candidate slots, and between two points of the profile. */
  public static final int SUGGESTION_STEP = 15;
  /** How many percentage points the alternative slot may lie above the best one. */
  public static final int SUBOPTIMAL_DEPLETION_GAP = 10;
  private static final int DAY = 1440;
  private static final int FALLBACK_LENGTH = 60;

  /** The length of a slot in minutes. */
  public int length;
  /** The start of the best slot. */
  public int bestStart;
  /** The depletion of the best slot in whole percent. */
  public int bestPercent;
  /** The start of the alternative slot, which can be the best one. */
  public int alternativeStart;
  /** The depletion of the alternative slot in whole percent. */
  public int alternativePercent;

  /**
   * @param windowStart the first minute of the peak window
   * @param windowEnd the first minute after it; equal to the start for a window of the whole day
   * @param length the length of the slots, 1 to 1440 minutes
   */
  public SlotSuggestions(int windowStart, int windowEnd, int length) {
    this.length = length;
    int scale = scale(windowStart, windowEnd);
    // sums over two days, so that every slot is the difference of two entries
    int[] sums = new int[2 * DAY + 1];
    sums[0] = 0;
    for (int i = 0; i < 2 * DAY; i++) {
      sums[i + 1] = sums[i] + scaled(windowStart, windowEnd, i % DAY);
    }
    int least = -1;
    int leastDistance = 0;
    for (int start = 0; start < DAY; start += SUGGESTION_STEP) {
      int sum = sums[start + length] - sums[start];
      int distance = distance(windowStart, windowEnd, start);
      if (least < 0 || sum < least || sum == least && distance < leastDistance) {
        least = sum;
        leastDistance = distance;
        bestStart = start;
      }
    }
    int limit = least + SUBOPTIMAL_DEPLETION_GAP * scale * length;
    int closest = -1;
    for (int start = 0; start < DAY; start += SUGGESTION_STEP) {
      int sum = sums[start + length] - sums[start];
      int distance = distance(windowStart, windowEnd, start);
      if (sum <= limit && (closest < 0 || distance < closest)) {
        closest = distance;
        alternativeStart = start;
      }
    }
    bestPercent = roundedMean(sums[bestStart + length] - sums[bestStart], scale * length);
    alternativePercent = roundedMean(sums[alternativeStart + length] - sums[alternativeStart], scale * length);
  }

  /**
   * The suggestions for the entries of the editor, or null while the peak window is not two times of day.
   */
  public static SlotSuggestions of(String peakStart, String peakEnd, String duration, String durationUnit) {
    if (!isWindow(peakStart, peakEnd)) {
      return null;
    }
    return new SlotSuggestions(minuteOfDay(peakStart), minuteOfDay(peakEnd), slotLength(duration, durationUnit));
  }

  public static boolean isWindow(String peakStart, String peakEnd) {
    return minuteOfDay(peakStart) >= 0 && minuteOfDay(peakEnd) >= 0;
  }

  /** The minute of the day in the entry of a time input, or -1 if it holds no time of day. */
  public static int minuteOfDay(String entry) {
    String time = ScheduleInput.timeOf(entry);
    if (!ScheduleInput.isTime(time)) {
      return -1;
    }
    return RunForm.intValue(time.substring(0, 2)) * 60 + RunForm.intValue(time.substring(3, 5));
  }

  /** The length of the slots for the entered duration: at most a day, an hour if the duration is invalid. */
  public static int slotLength(String duration, String durationUnit) {
    if (!ScheduleInput.isPositive(duration) || !ScheduleInput.durationUnits().contains(durationUnit)) {
      return FALLBACK_LENGTH;
    }
    int value = RunForm.intValue(duration);
    if (ScheduleInput.HOURS.equals(durationUnit)) {
      return value >= DAY / 60 ? DAY : value * 60;
    }
    return value > DAY ? DAY : value;
  }

  /** The throughput in percent at the start of a minute of the day. */
  public static double throughput(int windowStart, int windowEnd, int minute) {
    return (double) scaled(windowStart, windowEnd, minute) / scale(windowStart, windowEnd);
  }

  /** The times of the points of the daily profile. */
  public static List<String> profileTimes() {
    List<String> times = new ArrayList<>();
    for (int minute = 0; minute < DAY; minute += SUGGESTION_STEP) {
      times.add(time(minute));
    }
    return times;
  }

  /** The throughput at each point of the daily profile. */
  public static List<Double> profile(int windowStart, int windowEnd) {
    List<Double> values = new ArrayList<>();
    for (int minute = 0; minute < DAY; minute += SUGGESTION_STEP) {
      values.add(throughput(windowStart, windowEnd, minute));
    }
    return values;
  }

  /** The peak window at each point of the daily profile: 100 inside, 0 outside. */
  public static List<Double> windowProfile(int windowStart, int windowEnd) {
    List<Double> values = new ArrayList<>();
    for (int minute = 0; minute < DAY; minute += SUGGESTION_STEP) {
      values.add(isInWindow(windowStart, windowEnd, minute) ? 100.0 : 0.0);
    }
    return values;
  }

  public boolean hasAlternative() {
    return alternativeStart != bestStart;
  }

  public String bestTime() {
    return time(bestStart);
  }

  public String alternativeTime() {
    return time(alternativeStart);
  }

  public String bestText() {
    return "Best slot: " + range(bestStart) + ", " + bestPercent + " % depletion";
  }

  public String alternativeText() {
    return "Alternative: " + range(alternativeStart) + ", " + alternativePercent + " % depletion";
  }

  private String range(int start) {
    return time(start) + "\u2013" + time((start + length) % DAY);
  }

  private static String time(int minute) {
    return CalendarMath.formatTime(minute);
  }

  /** The smaller of the way from the slot's end to the window and from the window's end to the slot. */
  private int distance(int windowStart, int windowEnd, int start) {
    int before = (windowStart - (start + length) % DAY + DAY) % DAY;
    int after = (start - windowEnd + DAY) % DAY;
    return before < after ? before : after;
  }

  private static int windowLength(int windowStart, int windowEnd) {
    int minutes = (windowEnd - windowStart + DAY) % DAY;
    return minutes == 0 ? DAY : minutes;
  }

  private static boolean isInWindow(int windowStart, int windowEnd, int minute) {
    return (minute - windowStart + DAY) % DAY < windowLength(windowStart, windowEnd);
  }

  /** The time outside the window, 1 if there is none. */
  private static int scale(int windowStart, int windowEnd) {
    int outside = DAY - windowLength(windowStart, windowEnd);
    return outside == 0 ? 1 : outside;
  }

  /** The throughput at a minute in percent, times {@link #scale}. */
  private static int scaled(int windowStart, int windowEnd, int minute) {
    if (isInWindow(windowStart, windowEnd, minute)) {
      return 100 * scale(windowStart, windowEnd);
    }
    int since = (minute - windowEnd + DAY) % DAY;
    int fromMiddle = 2 * since - scale(windowStart, windowEnd);
    return 100 * (fromMiddle < 0 ? -fromMiddle : fromMiddle);
  }

  /** The quotient of two positive numbers, rounded half up. */
  private static int roundedMean(int sum, int count) {
    return (2 * sum + count) / (2 * count);
  }
}
