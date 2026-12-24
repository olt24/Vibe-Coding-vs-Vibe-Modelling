package gui.logic;

import dtps.DurationUnit;
import dtps.RepeatUnit;
import dtps.Schedule;
import dtps.commands.CreateSchedule;
import dtps.commands.SaveSchedule;

import java.util.ArrayList;
import java.util.List;

/**
 * The fields of a schedule as the user enters them, and their checks (SCH-1). Plain Java that JSweet can
 * transpile, testable on the JVM.
 */
public class ScheduleInput {

  public static final String MINUTES = "MINUTES";
  public static final String HOURS = "HOURS";
  public static final String REPEAT_UNITS = "HOURS DAYS WEEKS MONTHS YEARS";

  private static final long MAXIMUM = 2147483647L;

  public String description = "";
  /** A schedule key. */
  public String machine = "";
  /** {@code yyyy-MM-dd}, or the entry of a date input, see {@link #dateOf(String)} */
  public String startDate = "";
  public String duration = "";
  public String durationUnit = MINUTES;
  public String interval = "";
  public String intervalUnit = "WEEKS";
  /** {@code HH:mm}, or the entry of a time input, see {@link #timeOf(String)}; only when editing. */
  public String startTime = "";
  /** Only when editing. */
  public boolean applyToMonitoring;

  public static List<String> machineKeys() {
    return words(DtpsUiConstants.SCHEDULE_KEYS);
  }

  public static List<String> durationUnits() {
    return words(MINUTES + " " + HOURS);
  }

  public static List<String> repeatUnits() {
    return words(REPEAT_UNITS);
  }

  /** Why no schedule may be created from these fields: the first problem found, or an empty text. */
  public String problem() {
    if (description == null || description.trim().isEmpty()) {
      return "Enter a description";
    }
    if (!machineKeys().contains(machine)) {
      return "Choose a machine";
    }
    if (CalendarMath.parseDate(dateOf(startDate)) == null) {
      return "Enter a start date";
    }
    if (!isPositive(duration)) {
      return "Duration must be a positive whole number";
    }
    if (!durationUnits().contains(durationUnit)) {
      return "Choose a unit for the duration";
    }
    if (!isPositive(interval)) {
      return "Interval must be a positive whole number";
    }
    if (!repeatUnits().contains(intervalUnit)) {
      return "Choose a unit for the interval";
    }
    return "";
  }

  /** The stored values of a schedule, as the editor starts with them. */
  public static ScheduleInput of(Schedule schedule) {
    ScheduleInput input = new ScheduleInput();
    input.description = schedule.getDescription();
    input.machine = schedule.getMachine();
    // both inputs take the part of the date and time that is theirs
    input.startDate = schedule.getStartTime();
    input.startTime = schedule.getStartTime();
    input.duration = "" + schedule.getDuration();
    input.durationUnit = schedule.getDurationUnit() == DurationUnit.HOURS ? HOURS : MINUTES;
    input.interval = "" + schedule.getRepeatEvery();
    input.intervalUnit = repeatUnitName(schedule.getRepeatUnit());
    input.applyToMonitoring = schedule.isApplyToMonitoring();
    return input;
  }

  /** Why a schedule may not be saved with these fields: the first problem found, or an empty text. */
  public String editProblem() {
    String problem = problem();
    if (problem.isEmpty() && !isTime(timeOf(startTime))) {
      return "Enter a start time";
    }
    return problem;
  }

  /**
   * The command that saves fields that passed {@link #editProblem()}.
   *
   * @param timeWasPicked whether the time was taken from a suggestion
   */
  public SaveSchedule saveCommand(long scheduleGemId, boolean timeWasPicked) {
    return new SaveSchedule(scheduleGemId, description, machine, dateOf(startDate), timeOf(startTime),
        RunForm.intValue(duration), durationUnit, RunForm.intValue(interval), intervalUnit, applyToMonitoring,
        timeWasPicked);
  }

  /** The command that creates a schedule from fields that passed {@link #problem()}. */
  public CreateSchedule createCommand() {
    return new CreateSchedule(description, machine, dateOf(startDate), RunForm.intValue(duration), durationUnit,
        RunForm.intValue(interval), intervalUnit);
  }

  /**
   * The date in the entry of a {@code GemTextInput} of type date, which passes on a chosen date as
   * {@code yyyy-MM-ddTHH:mm:ss}.
   */
  public static String dateOf(String entry) {
    if (entry == null) {
      return "";
    }
    return entry.length() > 10 && "T".equals(entry.substring(10, 11)) ? entry.substring(0, 10) : entry;
  }

  /**
   * The time of day in the entry of a {@code GemTextInput} of type time, which passes on a chosen time behind
   * a date, as {@code yyyy-MM-ddTHH:mm:ss}.
   */
  public static String timeOf(String entry) {
    if (entry == null) {
      return "";
    }
    if (entry.length() >= 16 && "T".equals(entry.substring(10, 11))) {
      return entry.substring(11, 16);
    }
    return entry;
  }

  static boolean isTime(String text) {
    return text.length() == 5 && ":".equals(text.substring(2, 3)) && RunForm.isUpTo(text.substring(0, 2), 23)
        && RunForm.isUpTo(text.substring(3, 5), 59);
  }

  private static String repeatUnitName(RepeatUnit unit) {
    if (unit == RepeatUnit.HOURS) {
      return HOURS;
    }
    if (unit == RepeatUnit.DAYS) {
      return "DAYS";
    }
    if (unit == RepeatUnit.MONTHS) {
      return "MONTHS";
    }
    return unit == RepeatUnit.YEARS ? "YEARS" : "WEEKS";
  }

  static boolean isPositive(String text) {
    return RunForm.isUpTo(text, MAXIMUM) && RunForm.intValue(text) > 0;
  }

  private static List<String> words(String text) {
    List<String> words = new ArrayList<>();
    for (String word : text.split(" ")) {
      words.add(word);
    }
    return words;
  }
}
