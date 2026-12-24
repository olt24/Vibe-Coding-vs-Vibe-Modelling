/* (c) https://github.com/MontiCore/monticore */

package dtps;

import java.time.DateTimeException;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

/**
 * The checks of a new schedule (SRS SCH-1) that the command makes again after the form: plain Java.
 * The frontend's {@code ScheduleForm} makes the same checks on what the user typed; tests on both
 * sides use the same values.
 */
@jsweet.lang.Erased
public final class ScheduleRules {

  /** The schedule keys of SRS Table 1.2, in line order. */
  public static final List<String> MACHINES = List.of(
      "sortingLine", "vacuumGripper1", "conveyorBelt", "vacuumGripper2", "multiProcessing", "highBay");

  public static final List<String> DURATION_UNITS = List.of("minutes", "hours");

  public static final List<String> REPEAT_UNITS = List.of("hours", "days", "weeks", "months", "years");

  private ScheduleRules() {
  }

  /** The problems of a schedule, each naming its field; empty if it may be created. */
  public static List<String> problems(String description, String machine, String startDate, int duration,
                                      String durationUnit, int repeatEvery, String repeatUnit) {
    List<String> problems = new ArrayList<>();
    if (description == null || description.isBlank()) {
      problems.add("The description is blank.");
    }
    if (machine == null || !MACHINES.contains(machine)) {
      problems.add("The machine must be one of " + MACHINES + ".");
    }
    if (!isRealDate(startDate)) {
      problems.add("The start date must be a real date in the form yyyy-MM-dd.");
    }
    if (duration < 1) {
      problems.add("The duration must be a positive whole number.");
    }
    if (durationUnit == null || !DURATION_UNITS.contains(durationUnit)) {
      problems.add("The duration unit must be one of " + DURATION_UNITS + ".");
    }
    if (repeatEvery < 1) {
      problems.add("The interval must be a positive whole number.");
    }
    if (repeatUnit == null || !REPEAT_UNITS.contains(repeatUnit)) {
      problems.add("The interval unit must be one of " + REPEAT_UNITS + ".");
    }
    return problems;
  }

  /** The problems of a saved schedule: those of a new one and a start time that is no real time of day. */
  public static List<String> problems(String description, String machine, String startDate, String startTimeOfDay,
                                      int duration, String durationUnit, int repeatEvery, String repeatUnit) {
    List<String> problems =
        problems(description, machine, startDate, duration, durationUnit, repeatEvery, repeatUnit);
    if (!isTimeOfDay(startTimeOfDay)) {
      problems.add("The time of day must be a real time in the form HH:mm.");
    }
    return problems;
  }

  /** Whether a save confirms the schedule: it was confirmed, the time of day changed, or a time was picked. */
  public static boolean confirmed(boolean wasConfirmed, String storedTimeOfDay, String newTimeOfDay,
                                  boolean timePicked) {
    return wasConfirmed || timePicked || !newTimeOfDay.equals(storedTimeOfDay);
  }

  /** Whether the text is a time of day written HH:mm, 00:00 to 23:59. */
  public static boolean isTimeOfDay(String text) {
    if (text == null || text.length() != 5 || text.charAt(2) != ':') {
      return false;
    }
    for (int i = 0; i < text.length(); i++) {
      if (i != 2 && (text.charAt(i) < '0' || text.charAt(i) > '9')) {
        return false;
      }
    }
    int hours = Integer.parseInt(text.substring(0, 2));
    int minutes = Integer.parseInt(text.substring(3, 5));
    return hours <= 23 && minutes <= 59;
  }

  /** Whether the text is a real calendar date written yyyy-MM-dd. */
  public static boolean isRealDate(String text) {
    if (text == null || text.length() != 10 || text.charAt(4) != '-' || text.charAt(7) != '-') {
      return false;
    }
    for (int i = 0; i < text.length(); i++) {
      if (i != 4 && i != 7 && (text.charAt(i) < '0' || text.charAt(i) > '9')) {
        return false;
      }
    }
    try {
      LocalDate.of(Integer.parseInt(text.substring(0, 4)), Integer.parseInt(text.substring(5, 7)),
          Integer.parseInt(text.substring(8, 10)));
      return true;
    } catch (DateTimeException e) {
      return false;
    }
  }
}
