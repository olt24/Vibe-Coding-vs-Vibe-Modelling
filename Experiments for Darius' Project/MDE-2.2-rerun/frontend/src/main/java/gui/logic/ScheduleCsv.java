/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.Schedule;

import java.util.ArrayList;
import java.util.List;

/** The content of {@code schedules.csv} (SCH-7). JSweet-safe. */
public class ScheduleCsv {

  public static final String HEADER =
      "machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified";

  /** The header and one row per schedule in the order of creation, each line ended by a line feed. */
  public static String text(List<Schedule> schedules) {
    StringBuilder text = new StringBuilder(HEADER + "\n");
    for (Schedule schedule : inOrderOfCreation(schedules)) {
      text.append(row(schedule.getMachine(), schedule.getDescription(), schedule.getStartTime(),
          "" + schedule.getDuration(), schedule.getDurationUnit().name().toLowerCase(),
          "" + schedule.getRepeatEvery(), schedule.getRepeatUnit().name().toLowerCase(),
          schedule.isExactTimeSpecified() ? "true" : "false"));
      text.append("\n");
    }
    return text.toString();
  }

  /** The identifiers of schedules grow in the order of creation. */
  public static List<Schedule> inOrderOfCreation(List<Schedule> schedules) {
    List<Schedule> ordered = new ArrayList<>();
    if (schedules == null) {
      return ordered;
    }
    for (Schedule schedule : schedules) {
      int position = 0;
      while (position < ordered.size() && ordered.get(position).getGemId() < schedule.getGemId()) {
        position++;
      }
      ordered.add(position, schedule);
    }
    return ordered;
  }

  public static String row(String machine, String description, String startTime, String duration,
      String durationUnit, String repeatEvery, String repeatUnit, String confirmed) {
    return quoted(machine) + "," + quoted(description) + "," + quoted(startTime) + "," + quoted(duration) + ","
        + quoted(durationUnit) + "," + quoted(repeatEvery) + "," + quoted(repeatUnit) + "," + quoted(confirmed);
  }

  public static String quoted(String field) {
    StringBuilder quoted = new StringBuilder("\"");
    for (int i = 0; i < field.length(); i++) {
      String character = field.substring(i, i + 1);
      if ("\"".equals(character)) {
        quoted.append("\"\"");
      } else {
        quoted.append(character);
      }
    }
    return quoted.append("\"").toString();
  }
}
