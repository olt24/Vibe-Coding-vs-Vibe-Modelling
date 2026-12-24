/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.DurationUnit;
import dtps.RepeatUnit;

/** The wording of a schedule's values. JSweet-safe. */
public class ScheduleText {

  private static String counted(int number, String units) {
    return number + " " + (number == 1 ? units.substring(0, units.length() - 1) : units);
  }

  public static String duration(int duration, DurationUnit unit) {
    return counted(duration, unit.name().toLowerCase());
  }

  public static String interval(int every, RepeatUnit unit) {
    return "every " + counted(every, unit.name().toLowerCase());
  }

  /** A start time as date and time of day. */
  public static String start(String startTime) {
    return startTime.substring(0, 10) + " " + startTime.substring(11, 16);
  }
}
