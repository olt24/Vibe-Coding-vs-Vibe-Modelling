/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.Schedule;
import dtps.ScheduleDurationUnit;
import dtps.ScheduleRepeatUnit;

import java.util.ArrayList;
import java.util.List;

/**
 * The month calendar (SRS SCH-2): the days of a month's weeks from Monday, and the labelled
 * occurrences of the schedules on a day for one machine. Plain Java that also runs in the browser;
 * everything accepts schedules whose values have not arrived yet.
 */
public class ScheduleCalendar {

  private static final String[] MONTH_NAMES = {
      "January", "February", "March", "April", "May", "June", "July", "August", "September", "October",
      "November", "December"};

  /** The mark in front of an occurrence of an unconfirmed schedule. */
  public static final String WARNING_MARK = "⚠ ";

  public static final String[] WEEKDAYS = {"Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"};

  public static List<String> weekdayTexts() {
    List<String> texts = new ArrayList<>();
    for (String weekday : WEEKDAYS) {
      texts.add(weekday);
    }
    return texts;
  }

  /** "December 2026". */
  public static String monthTitle(int year, int month) {
    return month >= 1 && month <= 12 ? MONTH_NAMES[month - 1] + " " + year : "";
  }

  /** {year, month} of the month before. */
  public static int[] previous(int year, int month) {
    return month == 1 ? new int[] {year - 1, 12} : new int[] {year, month - 1};
  }

  /** {year, month} of the month after. */
  public static int[] next(int year, int month) {
    return month == 12 ? new int[] {year + 1, 1} : new int[] {year, month + 1};
  }

  /**
   * The days of the weeks that cover the month, as yyyy-MM-dd texts: from the Monday on or before the
   * first of the month to the Sunday on or after its last day, so five or six rows of seven.
   */
  public static List<String> days(int year, int month) {
    List<String> days = new ArrayList<>();
    if (month < 1 || month > 12) {
      return days;
    }
    long first = ScheduleDates.daysFromCivil(year, month, 1);
    long last = ScheduleDates.daysFromCivil(year, month, ScheduleDates.daysInMonth(year, month));
    long from = first - ScheduleDates.weekday(first);
    long to = last + (6 - ScheduleDates.weekday(last));
    for (long day = from; day <= to; day++) {
      days.add(ScheduleDates.dateText(day));
    }
    return days;
  }

  /** The day of the month of a day text: "24" for 2026-12-24; empty if it is not a date. */
  public static String dayNumber(String dayText) {
    int[] date = ScheduleDates.parseDate(dayText);
    return date == null ? "" : "" + date[2];
  }

  /** The labelled occurrences on a day for one machine, earliest first. */
  public static List<String> entries(List<Schedule> schedules, String dayText, String machineKey) {
    List<String> labels = new ArrayList<>();
    for (String entry : entryTexts(schedules, dayText, machineKey)) {
      labels.add(entryLabel(entry));
    }
    return labels;
  }

  /**
   * The occurrences on a day for one machine, earliest first, each as the identifier of its schedule,
   * a colon and its label: the view iterates over texts, and the identifier lets a click find the
   * schedule. {@link #entryId} and {@link #entryLabel} take such a text apart.
   */
  public static List<String> entryTexts(List<Schedule> schedules, String dayText, String machineKey) {
    List<String> found = new ArrayList<>();
    List<String> sortKeys = new ArrayList<>();
    int[] date = ScheduleDates.parseDate(dayText);
    if (schedules == null || date == null) {
      return found;
    }
    long day = ScheduleDates.daysFromCivil(date[0], date[1], date[2]);
    long from = day * ScheduleDates.MINUTES_PER_DAY;
    long to = from + ScheduleDates.MINUTES_PER_DAY - 1;
    for (Schedule schedule : schedules) {
      if (machineKey == null || !machineKey.equals(schedule.getMachine())) {
        continue;
      }
      long start = ScheduleDates.parseMinutes(schedule.getStartTime());
      for (Long occurrence : ScheduleOccurrences.between(start, schedule.getRepeatEvery(), unitText(schedule), from,
          to)) {
        String sortKey = ScheduleDates.timeText(occurrence) + schedule.getDescription();
        int at = 0;
        while (at < sortKeys.size() && sortKeys.get(at).compareTo(sortKey) <= 0) {
          at++;
        }
        sortKeys.add(at, sortKey);
        found.add(at, schedule.getGemId() + ":" + label(schedule, occurrence));
      }
    }
    return found;
  }

  /** The schedule identifier of an entry text, as text; empty if it has none. */
  public static String entryId(String entry) {
    int colon = entry == null ? -1 : entry.indexOf(":");
    return colon < 0 ? "" : entry.substring(0, colon);
  }

  /** The label of an entry text. */
  public static String entryLabel(String entry) {
    int colon = entry == null ? -1 : entry.indexOf(":");
    return colon < 0 ? "" : entry.substring(colon + 1);
  }

  /** "HH:mm description (machine)", with the warning mark first for an unconfirmed schedule. */
  public static String label(Schedule schedule, long minutes) {
    String text = ScheduleDates.timeText(minutes) + " " + schedule.getDescription() + " ("
        + ScheduleForm.machineName(schedule.getMachine()) + ")";
    return schedule.isExactTimeSpecified() ? text : WARNING_MARK + text;
  }

  /** The interval unit of a schedule as lower-case text; written out, as the browser prints an enum's ordinal. */
  public static String unitText(Schedule schedule) {
    ScheduleRepeatUnit unit = schedule.getRepeatUnit();
    if (unit == ScheduleRepeatUnit.HOURS) {
      return "hours";
    }
    if (unit == ScheduleRepeatUnit.DAYS) {
      return "days";
    }
    if (unit == ScheduleRepeatUnit.WEEKS) {
      return "weeks";
    }
    if (unit == ScheduleRepeatUnit.MONTHS) {
      return "months";
    }
    return unit == ScheduleRepeatUnit.YEARS ? "years" : "";
  }

  /** The duration unit of a schedule as lower-case text. */
  public static String durationUnitText(Schedule schedule) {
    ScheduleDurationUnit unit = schedule.getDurationUnit();
    if (unit == ScheduleDurationUnit.MINUTES) {
      return "minutes";
    }
    return unit == ScheduleDurationUnit.HOURS ? "hours" : "";
  }

  /** Whether two lists hold the same labels in the same order. */
  public static boolean sameTexts(List<String> a, List<String> b) {
    if (a.size() != b.size()) {
      return false;
    }
    for (int i = 0; i < a.size(); i++) {
      if (!a.get(i).equals(b.get(i))) {
        return false;
      }
    }
    return true;
  }
}
