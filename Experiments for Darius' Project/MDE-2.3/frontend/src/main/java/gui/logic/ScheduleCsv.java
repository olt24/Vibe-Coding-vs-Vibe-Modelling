package gui.logic;

import dtps.Schedule;

import java.util.ArrayList;
import java.util.List;

/**
 * The export of all schedules (SCH-7, PLAN.md "JSON and CSV"). Plain Java that JSweet can transpile,
 * testable on the JVM.
 */
public class ScheduleCsv {

  public static final String FILE_NAME = "schedules.csv";

  private static final String HEADER =
      "machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified";

  /** The header and one row for each schedule, in the order of creation. */
  public static String text(List<Schedule> schedules) {
    String text = HEADER + "\n";
    for (Schedule schedule : inOrderOfCreation(schedules)) {
      text += row(schedule) + "\n";
    }
    return text;
  }

  /** The schedules by their identifiers, which grow with creation. */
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

  /** The schedule with the identifier, as a list of none or one, to iterate over in a view. */
  public static List<Schedule> withId(List<Schedule> schedules, Long gemId) {
    List<Schedule> found = new ArrayList<>();
    if (schedules == null || gemId == null) {
      return found;
    }
    long id = gemId;
    for (Schedule schedule : schedules) {
      if (schedule.getGemId() == id) {
        found.add(schedule);
      }
    }
    return found;
  }

  /** A field in double quotes, with the quotes inside doubled. */
  public static String quoted(String value) {
    String doubled = "";
    for (int i = 0; i < value.length(); i++) {
      String character = value.substring(i, i + 1);
      doubled += "\"".equals(character) ? "\"\"" : character;
    }
    return "\"" + doubled + "\"";
  }

  private static String row(Schedule schedule) {
    return quoted(schedule.getMachine()) + "," + quoted(schedule.getDescription()) + ","
        + quoted(schedule.getStartTime()) + "," + quoted("" + schedule.getDuration()) + ","
        + quoted(schedule.getDurationUnit().name().toLowerCase()) + "," + quoted("" + schedule.getRepeatEvery())
        + "," + quoted(schedule.getRepeatUnit().name().toLowerCase()) + ","
        + quoted("" + schedule.isExactTimeSpecified());
  }
}
