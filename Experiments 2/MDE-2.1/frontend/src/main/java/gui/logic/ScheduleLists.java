/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.Schedule;

import java.util.ArrayList;
import java.util.List;

/**
 * The two lists beside the calendar (SRS SCH-3): the confirmed schedules by their next occurrence and
 * the unconfirmed ones in the order of their creation (Interpretations I-4 and I-8), and the texts of
 * their entries. Plain Java that also runs in the browser; everything accepts schedules whose values
 * have not arrived yet.
 */
public class ScheduleLists {

  /**
   * The next occurrence of a schedule at or after now (minute numbers), from the unlimited series; -1
   * if the schedule has no valid start or interval.
   */
  public static long nextOccurrence(Schedule schedule, long now) {
    if (schedule == null || schedule.getStartTime() == null) {
      return -1;
    }
    return ScheduleOccurrences.nextAtOrAfter(ScheduleDates.parseMinutes(schedule.getStartTime()),
        schedule.getRepeatEvery(), ScheduleCalendar.unitText(schedule), now);
  }

  /**
   * Up to limit confirmed schedules, soonest next occurrence first; schedules with the same next
   * occurrence keep the order of their creation (the identifier). Unconfirmed ones are not listed.
   */
  public static List<Schedule> confirmed(List<Schedule> schedules, long now, int limit) {
    List<Schedule> sorted = new ArrayList<>();
    List<Long> nexts = new ArrayList<>();
    if (schedules == null) {
      return sorted;
    }
    for (Schedule schedule : schedules) {
      long next = nextOccurrence(schedule, now);
      if (!schedule.isExactTimeSpecified() || next < 0) {
        continue;
      }
      int at = 0;
      while (at < sorted.size() && (nexts.get(at) < next
          || (nexts.get(at) == next && sorted.get(at).getGemId() <= schedule.getGemId()))) {
        at++;
      }
      sorted.add(at, schedule);
      nexts.add(at, next);
    }
    return first(sorted, limit);
  }

  /** Up to limit unconfirmed schedules in the order of their creation, the oldest first. */
  public static List<Schedule> unconfirmed(List<Schedule> schedules, int limit) {
    List<Schedule> sorted = new ArrayList<>();
    if (schedules == null) {
      return sorted;
    }
    for (Schedule schedule : schedules) {
      if (schedule.isExactTimeSpecified()) {
        continue;
      }
      int at = 0;
      while (at < sorted.size() && sorted.get(at).getGemId() <= schedule.getGemId()) {
        at++;
      }
      sorted.add(at, schedule);
    }
    return first(sorted, limit);
  }

  private static List<Schedule> first(List<Schedule> sorted, int limit) {
    List<Schedule> shown = new ArrayList<>();
    for (int i = 0; i < sorted.size() && i < limit; i++) {
      shown.add(sorted.get(i));
    }
    return shown;
  }

  /** "30 minutes", "1 hour". */
  public static String durationText(Schedule schedule) {
    if (schedule == null) {
      return "";
    }
    return count(schedule.getDuration(), ScheduleCalendar.durationUnitText(schedule));
  }

  /** "1 week", "3 days": the unit is given in the plural. */
  public static String count(int number, String pluralUnit) {
    if (pluralUnit == null || pluralUnit.length() == 0) {
      return "" + number;
    }
    String unit = number == 1 ? pluralUnit.substring(0, pluralUnit.length() - 1) : pluralUnit;
    return number + " " + unit;
  }

  /** The entry of a confirmed schedule: "Belt check: ConveyorBelt #1, 30 minutes, 2026-12-24 08:00". */
  public static String confirmedText(Schedule schedule, long now) {
    if (schedule == null || schedule.getDescription() == null) {
      return "";
    }
    long next = nextOccurrence(schedule, now);
    String when = next < 0 ? "" : ", " + ScheduleDates.dateText(ScheduleDates.dayOf(next)) + " "
        + ScheduleDates.timeText(next);
    return schedule.getDescription() + ": " + ScheduleForm.machineName(schedule.getMachine()) + ", "
        + durationText(schedule) + when;
  }

  /** The entry of an unconfirmed schedule: "⚠ Belt check: ConveyorBelt #1, 30 minutes". */
  public static String unconfirmedText(Schedule schedule) {
    if (schedule == null || schedule.getDescription() == null) {
      return "";
    }
    return ScheduleCalendar.WARNING_MARK + schedule.getDescription() + ": "
        + ScheduleForm.machineName(schedule.getMachine()) + ", " + durationText(schedule);
  }

  /** Whether two lists hold the same schedules in the same order. */
  public static boolean sameSchedules(List<Schedule> a, List<Schedule> b) {
    if (a.size() != b.size()) {
      return false;
    }
    for (int i = 0; i < a.size(); i++) {
      if (a.get(i).getGemId() != b.get(i).getGemId()) {
        return false;
      }
    }
    return true;
  }
}
