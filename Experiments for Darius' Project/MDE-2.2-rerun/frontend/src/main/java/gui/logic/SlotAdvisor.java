/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import java.util.ArrayList;
import java.util.List;

/**
 * Suggests maintenance slots from a peak window (SCH-6, steps 1 to 4, I-26). Times are minutes of
 * the day. With L minutes outside the window, L &times; p is a whole number at every minute, so
 * slots are rated by whole sums and ties are exact. JSweet-safe.
 */
public class SlotAdvisor {

  private static final int DAY = 1440;
  private static final int DEFAULT_LENGTH = 60;

  /** The minute of the day of what a time input hands over, or -1 if it is no time. */
  public static int minute(String entry) {
    String time = ScheduleForm.timeOfEntry(entry);
    if (!ScheduleForm.isTime(time)) {
      return -1;
    }
    return RunForm.wholeNumber(time.substring(0, 2)) * 60 + RunForm.wholeNumber(time.substring(3, 5));
  }

  /** The length of the slots for the duration as entered. */
  public static int slotLength(String duration, String unit) {
    int number = RunForm.wholeNumber(duration);
    if (number < 1 || !"MINUTES".equals(unit) && !"HOURS".equals(unit)) {
      return DEFAULT_LENGTH;
    }
    double minutes = "HOURS".equals(unit) ? number * 60.0 : number;
    return minutes > DAY ? DAY : (int) minutes;
  }

  private static int around(int minutes) {
    return (minutes % DAY + DAY) % DAY;
  }

  /** The minutes outside the window [start, end); none if start equals end. */
  private static int outside(int start, int end) {
    return around(start - end);
  }

  /** What p of a minute is a fraction of. */
  private static int scale(int start, int end) {
    return Math.max(outside(start, end), 1);
  }

  /** p of a minute as a whole number of {@link #scale} parts. */
  private static int parts(int minute, int start, int end) {
    int length = outside(start, end);
    int sinceEnd = around(minute - end);
    if (sinceEnd >= length) {
      return scale(start, end);
    }
    return Math.abs(2 * sinceEnd - length);
  }

  /** p of a minute in %. */
  public static double profile(int minute, int start, int end) {
    return 100.0 * parts(minute, start, end) / scale(start, end);
  }

  public static boolean isPeak(int minute, int start, int end) {
    return around(minute - end) >= outside(start, end);
  }

  private static int sum(int slot, int length, int start, int end) {
    int sum = 0;
    for (int i = 0; i < length; i++) {
      sum += parts(around(slot + i), start, end);
    }
    return sum;
  }

  private static int[] sums(int length, int start, int end) {
    int[] sums = new int[DAY / UiConstants.SUGGESTION_STEP];
    for (int i = 0; i < sums.length; i++) {
      sums[i] = sum(i * UiConstants.SUGGESTION_STEP, length, start, end);
    }
    return sums;
  }

  public static int distance(int slot, int length, int start, int end) {
    return Math.min(around(start - around(slot + length)), around(slot - end));
  }

  /**
   * The start of the best slot and of the alternative; the second is -1 if the alternative is the
   * best slot.
   */
  public static int[] suggest(int length, int start, int end) {
    int[] sums = sums(length, start, end);
    int best = 0;
    int bestSum = sums[0];
    int bestDistance = distance(0, length, start, end);
    for (int i = 1; i < sums.length; i++) {
      int slot = i * UiConstants.SUGGESTION_STEP;
      int away = distance(slot, length, start, end);
      if (sums[i] < bestSum || sums[i] == bestSum && away < bestDistance) {
        best = slot;
        bestSum = sums[i];
        bestDistance = away;
      }
    }
    // depletion is 100 * sum / (scale * length); the gap is compared without dividing
    int limit = 100 * bestSum + UiConstants.SUBOPTIMAL_DEPLETION_GAP * scale(start, end) * length;
    int alternative = -1;
    int alternativeDistance = DAY;
    for (int i = 0; i < sums.length; i++) {
      int slot = i * UiConstants.SUGGESTION_STEP;
      int away = distance(slot, length, start, end);
      if (100 * sums[i] <= limit && away < alternativeDistance) {
        alternative = slot;
        alternativeDistance = away;
      }
    }
    return new int[] {best, alternative == best ? -1 : alternative};
  }

  /** The depletion of a slot in whole %, rounded half up. */
  public static int depletion(int slot, int length, int start, int end) {
    int whole = scale(start, end) * length;
    return (int) Math.floor((200.0 * sum(slot, length, start, end) + whole) / (2.0 * whole));
  }

  /** A minute of the day as {@code HH:mm}. */
  public static String time(int minute) {
    int hour = (int) Math.floor(minute / 60.0);
    int rest = minute - hour * 60;
    return (hour < 10 ? "0" + hour : "" + hour) + ":" + (rest < 10 ? "0" + rest : "" + rest);
  }

  /** Time range and depletion of a slot. */
  public static String text(int slot, int length, int start, int end) {
    return time(slot) + "\u2013" + time(around(slot + length)) + ", depletion " + depletion(slot, length, start, end)
        + " %";
  }

  /**
   * The suggestions for what the editor holds: the starts of the best slot and of the alternative,
   * -1 where there is none.
   */
  public static int[] suggested(String duration, String unit, String from, String to) {
    int start = minute(from);
    int end = minute(to);
    if (start < 0 || end < 0) {
      return new int[] {-1, -1};
    }
    return suggest(slotLength(duration, unit), start, end);
  }

  /** The line of the best slot (choice 0) or the alternative (choice 1), empty if there is none. */
  public static String label(String name, int choice, String duration, String unit, String from, String to) {
    int slot = suggested(duration, unit, from, to)[choice];
    if (slot < 0) {
      return "";
    }
    return name + ": " + text(slot, slotLength(duration, unit), minute(from), minute(to));
  }

  /** The minutes at which the chart shows the profile. */
  public static List<Integer> samples() {
    List<Integer> samples = new ArrayList<>();
    for (int minute = 0; minute < DAY; minute += UiConstants.SUGGESTION_STEP) {
      samples.add(minute);
    }
    return samples;
  }
}
