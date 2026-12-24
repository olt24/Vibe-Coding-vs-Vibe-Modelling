/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.Schedule;

import java.util.ArrayList;
import java.util.List;

/**
 * The text of {@code schedules.csv} (SRS SCH-7): an unquoted header, then a line for each schedule in
 * the order of its creation with every field in double quotes and inner quotes doubled. Plain Java.
 */
public class ScheduleCsv {

  public static final String FILE_NAME = "schedules.csv";

  public static final String HEADER =
      "machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified";

  /** The whole file; a line feed ends every line, the last too. */
  public static String text(List<Schedule> schedules) {
    String text = HEADER + "\n";
    for (Schedule schedule : inCreationOrder(schedules)) {
      text = text + line(schedule) + "\n";
    }
    return text;
  }

  /** The line of one schedule, without its line feed. */
  public static String line(Schedule schedule) {
    return quoted(schedule.getMachine()) + "," + quoted(schedule.getDescription()) + ","
        + quoted(schedule.getStartTime()) + "," + quoted("" + schedule.getDuration()) + ","
        + quoted(ScheduleCalendar.durationUnitText(schedule)) + "," + quoted("" + schedule.getRepeatEvery()) + ","
        + quoted(ScheduleCalendar.unitText(schedule)) + "," + quoted("" + schedule.isExactTimeSpecified());
  }

  /** A field in double quotes, a double quote inside it doubled. */
  public static String quoted(String field) {
    String text = field == null ? "" : field;
    String quoted = "\"";
    for (int i = 0; i < text.length(); i++) {
      String c = text.substring(i, i + 1);
      quoted = quoted + (c.equals("\"") ? "\"\"" : c);
    }
    return quoted + "\"";
  }

  /** A new list of the schedules by the order of their creation, which their identifiers follow. */
  public static List<Schedule> inCreationOrder(List<Schedule> schedules) {
    List<Schedule> sorted = new ArrayList<>();
    if (schedules == null) {
      return sorted;
    }
    for (Schedule schedule : schedules) {
      int at = 0;
      while (at < sorted.size() && sorted.get(at).getGemId() < schedule.getGemId()) {
        at++;
      }
      sorted.add(at, schedule);
    }
    return sorted;
  }
}
