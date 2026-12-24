/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

/** The rules of the form for a new schedule (SCH-1). JSweet-safe. */
public class ScheduleForm {

  /**
   * The date of what a date input hands over: MontiGem's input appends a time of day,
   * {@code yyyy-MM-ddTHH:mm:ss}.
   */
  public static String dateOfEntry(String entry) {
    if (entry != null && entry.length() > 10 && "T".equals(entry.substring(10, 11))) {
      return entry.substring(0, 10);
    }
    return entry;
  }

  /**
   * The time of day of what a time input hands over: {@code HH:mm}, possibly led by a date and
   * followed by seconds.
   */
  public static String timeOfEntry(String entry) {
    if (entry == null) {
      return "";
    }
    if (entry.length() >= 16 && "T".equals(entry.substring(10, 11))) {
      return entry.substring(11, 16);
    }
    if (entry.length() >= 5 && ":".equals(entry.substring(2, 3))) {
      return entry.substring(0, 5);
    }
    return entry;
  }

  public static boolean isTime(String time) {
    if (time == null || time.length() != 5 || !":".equals(time.substring(2, 3))) {
      return false;
    }
    int hour = RunForm.wholeNumber(time.substring(0, 2));
    int minute = RunForm.wholeNumber(time.substring(3, 5));
    return hour >= 0 && hour < 24 && minute >= 0 && minute < 60;
  }

  /** Like {@link #problem}, for the editor, which also asks for a time of day. */
  public static String editProblem(String description, String machine, String startDate, String startTime,
      String duration, String durationUnit, String repeatEvery, String repeatUnit) {
    String found = problem(description, machine, startDate, duration, durationUnit, repeatEvery, repeatUnit);
    if (found.length() == 0 && !isTime(timeOfEntry(startTime))) {
      return "Enter a start time.";
    }
    return found;
  }

  /**
   * What keeps the input from creating a schedule, as a message for the user, or the empty text if
   * nothing does.
   */
  public static String problem(String description, String machine, String startDate, String duration,
      String durationUnit, String repeatEvery, String repeatUnit) {
    if (description == null || description.trim().length() == 0) {
      return "Enter a description.";
    }
    if (!ScheduleMachines.isKey(machine)) {
      return "Choose a machine.";
    }
    if (CalendarDates.parseDay(dateOfEntry(startDate)) == null) {
      return "Enter a start date.";
    }
    if (RunForm.wholeNumber(duration) < 1) {
      return "Duration must be a whole number of 1 or more.";
    }
    if (!"MINUTES".equals(durationUnit) && !"HOURS".equals(durationUnit)) {
      return "Choose the unit of the duration.";
    }
    if (RunForm.wholeNumber(repeatEvery) < 1) {
      return "Interval must be a whole number of 1 or more.";
    }
    if (!"HOURS".equals(repeatUnit) && !"DAYS".equals(repeatUnit) && !"WEEKS".equals(repeatUnit)
        && !"MONTHS".equals(repeatUnit) && !"YEARS".equals(repeatUnit)) {
      return "Choose the unit of the interval.";
    }
    return "";
  }
}
