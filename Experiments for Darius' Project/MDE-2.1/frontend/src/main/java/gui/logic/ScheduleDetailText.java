/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.Schedule;

/**
 * The texts of the details of a schedule (SRS SCH-4). Plain Java that also runs in the browser; every
 * method accepts a schedule that has not arrived yet and then gives an empty text.
 */
public class ScheduleDetailText {

  /** The hint shown while the time of a schedule is not confirmed. */
  public static final String HINT = "The time of day is not confirmed yet: edit the schedule and enter the time.";

  /** Whether a schedule has arrived with its values. */
  public static boolean isLoaded(Schedule schedule) {
    return schedule != null && schedule.getDescription() != null && schedule.getStartTime() != null;
  }

  public static String descriptionLine(Schedule schedule) {
    return isLoaded(schedule) ? schedule.getDescription() : "";
  }

  public static String machineLine(Schedule schedule) {
    return isLoaded(schedule) ? "Machine: " + ScheduleForm.machineName(schedule.getMachine()) : "";
  }

  /** "Start: 2026-12-24 08:00". */
  public static String startLine(Schedule schedule) {
    if (!isLoaded(schedule)) {
      return "";
    }
    String start = schedule.getStartTime();
    return "Start: " + (start.length() == 16 ? start.substring(0, 10) + " " + start.substring(11) : start);
  }

  public static String durationLine(Schedule schedule) {
    return isLoaded(schedule) ? "Duration: " + ScheduleLists.durationText(schedule) : "";
  }

  public static String intervalLine(Schedule schedule) {
    return isLoaded(schedule) ? "Repeats every " + ScheduleLists.count(schedule.getRepeatEvery(),
        ScheduleCalendar.unitText(schedule)) : "";
  }

  public static String monitoringLine(Schedule schedule) {
    if (!isLoaded(schedule)) {
      return "";
    }
    return schedule.isApplyToMonitoring() ? "Applied to monitoring: yes" : "Applied to monitoring: no";
  }

  /** The hint while the schedule is unconfirmed, otherwise empty. */
  public static String hintLine(Schedule schedule) {
    return isLoaded(schedule) && !schedule.isExactTimeSpecified() ? ScheduleCalendar.WARNING_MARK + HINT : "";
  }
}
