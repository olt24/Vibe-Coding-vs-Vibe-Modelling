/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import java.util.ArrayList;
import java.util.List;

/**
 * The throughput profile and the suggested maintenance slots (SRS SCH-6, steps 1 to 4; Interpretation
 * I-26). Plain Java that also runs in the browser. Everything is in whole minutes of the day and exact
 * integer arithmetic: the profile is p = 100 × v ÷ L with v = L inside the peak window and |2u − L|
 * outside it (u = minutes since the window's end, L = minutes outside the window); a window with
 * start = end has v = L = 1. All candidates are equally long, so they are ranked by the sum of v.
 */
public class SlotSuggestions {

  public static final int MINUTES_PER_DAY = 1440;

  /** The length of a slot when the duration is invalid. */
  public static final int DEFAULT_SLOT_MINUTES = 60;

  /** The default peak window. */
  public static final String DEFAULT_WINDOW_START = "08:00";
  public static final String DEFAULT_WINDOW_END = "16:00";

  private final int windowStart;
  private final int windowEnd;
  private final int slotLength;
  /** v(m) for every minute m of the day. */
  private final long[] values = new long[MINUTES_PER_DAY];
  /** The L of the formula: the divisor of v. */
  private final long outside;

  /** The profile of a window (minutes of the day) and the suggestions for slots of a length in minutes. */
  public SlotSuggestions(int windowStart, int windowEnd, int slotLength) {
    this.windowStart = windowStart;
    this.windowEnd = windowEnd;
    this.slotLength = slotLength;
    int length = mod(windowEnd - windowStart, MINUTES_PER_DAY);
    boolean wholeDay = length == 0;
    this.outside = wholeDay ? 1 : MINUTES_PER_DAY - length;
    for (int m = 0; m < MINUTES_PER_DAY; m++) {
      if (wholeDay) {
        values[m] = 1;
      } else if (mod(m - windowStart, MINUTES_PER_DAY) < length) {
        values[m] = outside;
      } else {
        int u = mod(m - windowEnd, MINUTES_PER_DAY);
        values[m] = Math.abs(2L * u - outside);
      }
    }
  }

  /** The remainder that is never negative (Math.floorMod is not in the browser's Java library). */
  private static int mod(int value, int divisor) {
    int rest = value % divisor;
    return rest < 0 ? rest + divisor : rest;
  }

  // ---- the form's values

  /**
   * The length of a slot from the form's duration text and unit: a positive whole number, times 60
   * for hours, at most 1,440; 60 for anything invalid.
   */
  public static int slotMinutes(String durationText, String durationUnit) {
    long number = SimulationForm.parseWhole(durationText);
    boolean hours = "hours".equals(durationUnit);
    if (number < 1 || (!hours && !"minutes".equals(durationUnit))) {
      return DEFAULT_SLOT_MINUTES;
    }
    long minutes = hours ? number * 60 : number;
    return (int) Math.min(minutes, MINUTES_PER_DAY);
  }

  /** The minute of the day of a time written HH:mm, or -1 if it is none. */
  public static int minuteOfDay(String time) {
    if (!ScheduleForm.isTimeOfDay(time)) {
      return -1;
    }
    return (int) (SimulationForm.parseWhole(time.substring(0, 2)) * 60 + SimulationForm.parseWhole(time.substring(3, 5)));
  }

  /** HH:mm of a minute of the day (the day wraps). */
  public static String timeText(int minute) {
    int m = mod(minute, MINUTES_PER_DAY);
    int hours = m / 60;
    int minutes = m % 60;
    return (hours < 10 ? "0" : "") + hours + ":" + (minutes < 10 ? "0" : "") + minutes;
  }

  // ---- the profile

  /** p, in percent, at the start of a minute of the day. */
  public double profile(int minute) {
    return 100.0 * values[mod(minute, MINUTES_PER_DAY)] / outside;
  }

  /** Whether a minute of the day is inside the peak window. */
  public boolean insideWindow(int minute) {
    int length = mod(windowEnd - windowStart, MINUTES_PER_DAY);
    return length == 0 || mod(minute - windowStart, MINUTES_PER_DAY) < length;
  }

  /** The profile for the chart: one value every SUGGESTION_STEP minutes of the day. */
  public List<Double> profilePoints() {
    List<Double> points = new ArrayList<>();
    for (int m = 0; m < MINUTES_PER_DAY; m += UiConstants.SUGGESTION_STEP) {
      points.add(profile(m));
    }
    return points;
  }

  /** The window for the chart: 100 inside, 0 outside, at the same points. */
  public List<Double> windowPoints() {
    List<Double> points = new ArrayList<>();
    for (int m = 0; m < MINUTES_PER_DAY; m += UiConstants.SUGGESTION_STEP) {
      points.add(insideWindow(m) ? 100.0 : 0.0);
    }
    return points;
  }

  /** The labels of the chart's points: HH:mm every SUGGESTION_STEP minutes. */
  public static List<String> pointLabels() {
    List<String> labels = new ArrayList<>();
    for (int m = 0; m < MINUTES_PER_DAY; m += UiConstants.SUGGESTION_STEP) {
      labels.add(timeText(m));
    }
    return labels;
  }

  // ---- the slots

  /** The sum of v over the minutes of the slot that starts at a minute of the day. */
  private long sum(int start) {
    long total = 0;
    for (int i = 0; i < slotLength; i++) {
      total += values[(start + i) % MINUTES_PER_DAY];
    }
    return total;
  }

  /** The distance of a slot to the window: the smaller of the forward minutes slot end to window start and window end to slot start. */
  public int distance(int start) {
    int end = (start + slotLength) % MINUTES_PER_DAY;
    return Math.min(mod(windowStart - end, MINUTES_PER_DAY), mod(start - windowEnd, MINUTES_PER_DAY));
  }

  /** The depletion of the slot that starts at a minute, in percent, unrounded. */
  public double depletion(int start) {
    return 100.0 * sum(start) / ((double) slotLength * outside);
  }

  /** The depletion shown: whole percent, rounded half up. */
  public int shownDepletion(int start) {
    long denominator = 2L * slotLength * outside;
    return (int) Math.floor((double) (200L * sum(start) + (long) slotLength * outside) / (double) denominator);
  }

  /** The start of the best slot (least depletion, then closest to the window, then earlier start). */
  public int bestStart() {
    int best = 0;
    long bestSum = sum(0);
    int bestDistance = distance(0);
    for (int start = UiConstants.SUGGESTION_STEP; start < MINUTES_PER_DAY; start += UiConstants.SUGGESTION_STEP) {
      long total = sum(start);
      int distance = distance(start);
      if (total < bestSum || (total == bestSum && distance < bestDistance)) {
        best = start;
        bestSum = total;
        bestDistance = distance;
      }
    }
    return best;
  }

  /**
   * The start of the alternative slot: among the slots at most SUBOPTIMAL_DEPLETION_GAP percentage
   * points above the best slot's depletion the one closest to the window, ties to the earlier start;
   * -1 if it is the best slot itself.
   */
  public int alternativeStart() {
    int best = bestStart();
    long bestSum = sum(best);
    int found = -1;
    int foundDistance = 0;
    for (int start = 0; start < MINUTES_PER_DAY; start += UiConstants.SUGGESTION_STEP) {
      // 100 × (sum − bestSum) ÷ (length × L) <= gap, in integers
      boolean near = 100L * (sum(start) - bestSum) <= (long) UiConstants.SUBOPTIMAL_DEPLETION_GAP * slotLength * outside;
      if (near && (found < 0 || distance(start) < foundDistance)) {
        found = start;
        foundDistance = distance(start);
      }
    }
    return found == best ? -1 : found;
  }

  /** "23:30-00:30 (3 %)": the time range and the shown depletion of the slot that starts at a minute. */
  public String slotText(int start) {
    return timeText(start) + "-" + timeText(start + slotLength) + " (" + shownDepletion(start) + " %)";
  }

  /**
   * The suggestions as texts "startMinutes:label", the best slot first and the alternative if it
   * differs; a view iterates over texts, and the start lets a click find the time.
   */
  public List<String> suggestionTexts() {
    List<String> texts = new ArrayList<>();
    int best = bestStart();
    texts.add(best + ":" + slotText(best));
    int alternative = alternativeStart();
    if (alternative >= 0) {
      texts.add(alternative + ":" + slotText(alternative));
    }
    return texts;
  }

  /** The suggestions for what the form holds: no suggestion for a window that is not two real times of day. */
  public static List<String> suggestionTexts(String windowStart, String windowEnd, String durationText,
                                             String durationUnit) {
    int start = minuteOfDay(windowStart);
    int end = minuteOfDay(windowEnd);
    if (start < 0 || end < 0) {
      return new ArrayList<>();
    }
    return new SlotSuggestions(start, end, slotMinutes(durationText, durationUnit)).suggestionTexts();
  }

  /** The start minute of a suggestion text, -1 if it has none. */
  public static int suggestionStart(String suggestion) {
    int colon = suggestion == null ? -1 : suggestion.indexOf(":");
    return colon < 0 ? -1 : (int) SimulationForm.parseWhole(suggestion.substring(0, colon));
  }

  /** The label of a suggestion text. */
  public static String suggestionLabel(String suggestion) {
    int colon = suggestion == null ? -1 : suggestion.indexOf(":");
    return colon < 0 ? "" : suggestion.substring(colon + 1);
  }
}
