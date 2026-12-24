/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import java.util.ArrayList;
import java.util.List;

/**
 * The form that creates a schedule (SRS SCH-1): the six machines by schedule key and display name,
 * the units and the check before anything is sent. The backend's {@code ScheduleRules} makes the
 * same checks again; tests on both sides use the same values. Plain Java that also runs in the browser.
 */
public class ScheduleForm {

  /** The schedule keys of SRS Table 1.2 in line order (they differ from the run slot keys). */
  public static final String[] MACHINE_KEYS = {
      "sortingLine", "vacuumGripper1", "conveyorBelt", "vacuumGripper2", "multiProcessing", "highBay"};

  /** The display names of Table 1.2 in the same order. */
  public static final String[] MACHINE_NAMES = {
      "SortingLine #1", "VacuumGripper #1", "ConveyorBelt #1", "VacuumGripper #2", "MultiProcessingwithOven #1",
      "HighBay #1"};

  public static final String[] DURATION_UNITS = {"minutes", "hours"};

  public static final String[] REPEAT_UNITS = {"hours", "days", "weeks", "months", "years"};

  /**
   * The date of what a date input hands over: the input gives yyyy-MM-ddT00:00:00, the form works with
   * yyyy-MM-dd. Anything else is returned as it is, for the check to refuse.
   */
  public static String dateOf(String entry) {
    if (entry != null && entry.length() > 10 && entry.substring(10, 11).equals("T")) {
      return entry.substring(0, 10);
    }
    return entry;
  }

  /**
   * The time of day, HH:mm, of what a time input hands over: HH:mm, HH:mm:ss or a date and a time
   * (yyyy-MM-ddTHH:mm:ss). Anything else is returned as it is, for the check to refuse.
   */
  public static String timeOf(String entry) {
    if (entry == null) {
      return null;
    }
    String time = entry;
    int t = time.indexOf("T");
    if (t >= 0) {
      time = time.substring(t + 1);
    }
    if (time.length() > 5 && time.substring(2, 3).equals(":") && time.substring(5, 6).equals(":")) {
      return time.substring(0, 5);
    }
    return time;
  }

  /** The time of day of a stored start time yyyy-MM-ddTHH:mm; empty if it is none. */
  public static String timeOfStart(String startTime) {
    return startTime != null && startTime.length() == 16 ? startTime.substring(11) : "";
  }

  /** The date of a stored start time yyyy-MM-ddTHH:mm; empty if it is none. */
  public static String dateOfStart(String startTime) {
    return startTime != null && startTime.length() == 16 ? startTime.substring(0, 10) : "";
  }

  /**
   * The problems of what was entered when a schedule is saved: those of a new schedule and a time of
   * day that is not a real HH:mm.
   */
  public static List<String> saveProblems(String description, String machine, String startDate, String startTime,
                                          String duration, String durationUnit, String every, String repeatUnit) {
    List<String> messages = problems(description, machine, startDate, duration, durationUnit, every, repeatUnit);
    if (!isTimeOfDay(timeOf(startTime))) {
      messages.add("The time of day must be a real time in the form HH:mm.");
    }
    return messages;
  }

  /** Whether a text is a real time of day written HH:mm. */
  public static boolean isTimeOfDay(String text) {
    if (text == null || text.length() != 5 || !text.substring(2, 3).equals(":")) {
      return false;
    }
    long hours = SimulationForm.parseWhole(text.substring(0, 2));
    long minutes = SimulationForm.parseWhole(text.substring(3, 5));
    return hours >= 0 && hours <= 23 && minutes >= 0 && minutes <= 59;
  }

  /** The display name of a machine key; the key itself if it is none of the six. */
  public static String machineName(String key) {
    for (int i = 0; i < MACHINE_KEYS.length; i++) {
      if (MACHINE_KEYS[i].equals(key)) {
        return MACHINE_NAMES[i];
      }
    }
    return key == null ? "" : key;
  }

  public static List<String> durationUnitTexts() {
    return list(DURATION_UNITS);
  }

  public static List<String> repeatUnitTexts() {
    return list(REPEAT_UNITS);
  }

  private static List<String> list(String[] values) {
    List<String> texts = new ArrayList<>();
    for (String value : values) {
      texts.add(value);
    }
    return texts;
  }

  /**
   * The problems of what was entered, each as a message that names its field; empty if a schedule
   * may be created. The numbers are the texts of their fields.
   */
  public static List<String> problems(String description, String machine, String startDate, String duration,
                                      String durationUnit, String every, String repeatUnit) {
    List<String> messages = new ArrayList<>();
    if (description == null || description.trim().length() == 0) {
      messages.add("The description is blank.");
    }
    if (!contains(MACHINE_KEYS, machine)) {
      messages.add("The machine must be chosen.");
    }
    if (!ScheduleDates.isDateText(dateOf(startDate))) {
      messages.add("The start date must be a real date in the form yyyy-MM-dd.");
    }
    positive(messages, "duration", duration);
    if (!contains(DURATION_UNITS, durationUnit)) {
      messages.add("The duration unit must be minutes or hours.");
    }
    positive(messages, "interval", every);
    if (!contains(REPEAT_UNITS, repeatUnit)) {
      messages.add("The interval unit must be hours, days, weeks, months or years.");
    }
    return messages;
  }

  private static boolean contains(String[] values, String value) {
    for (String candidate : values) {
      if (candidate.equals(value)) {
        return true;
      }
    }
    return false;
  }

  private static void positive(List<String> messages, String field, String text) {
    long value = SimulationForm.parseWhole(text);
    if (value < 1 || value > SimulationForm.MAX_VALUE) {
      messages.add("The " + field + " must be a positive whole number.");
    }
  }
}
