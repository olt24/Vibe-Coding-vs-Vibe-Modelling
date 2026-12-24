package dtps.schedules;

import dtps.DurationUnit;
import dtps.RepeatUnit;
import dtps.machines.MachineLine;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.Optional;
import java.util.regex.Pattern;

/**
 * The fields of a new schedule as the user states them (SCH-1).
 *
 * @param machine      a schedule key of SRS Table 1.2
 * @param startDate    {@code yyyy-MM-dd}
 * @param durationUnit the name of a {@link DurationUnit}
 * @param repeatUnit   the name of a {@link RepeatUnit}
 */
public record ScheduleRequest(String description, String machine, String startDate, int duration, String durationUnit,
                              int repeatEvery, String repeatUnit) {

  private static final Pattern DATE = Pattern.compile("\\d{4}-\\d{2}-\\d{2}");
  private static final Pattern TIME = Pattern.compile("([01]\\d|2[0-3]):[0-5]\\d");

  /** Why no schedule can be created from these fields, if so. */
  public Optional<String> problem() {
    if (description == null || description.isBlank()) {
      return Optional.of("The description is blank");
    }
    if (machine == null || MachineLine.stationOfScheduleKey(machine).isEmpty()) {
      return Optional.of("Unknown machine '" + machine + "'");
    }
    if (!isDate(startDate)) {
      return Optional.of("'" + startDate + "' is no date");
    }
    if (duration < 1) {
      return Optional.of("The duration is not positive");
    }
    if (parsedDurationUnit().isEmpty()) {
      return Optional.of("Unknown duration unit '" + durationUnit + "'");
    }
    if (repeatEvery < 1) {
      return Optional.of("The interval is not positive");
    }
    if (parsedRepeatUnit().isEmpty()) {
      return Optional.of("Unknown interval unit '" + repeatUnit + "'");
    }
    return Optional.empty();
  }

  /** Whether the text is a time of day, {@code HH:mm}. */
  static boolean isTime(String text) {
    return text != null && TIME.matcher(text).matches();
  }

  /** A new schedule starts at the beginning of its date. */
  public String startTime() {
    return startDate + "T00:00";
  }

  Optional<DurationUnit> parsedDurationUnit() {
    for (DurationUnit unit : DurationUnit.values()) {
      if (unit.name().equals(durationUnit)) {
        return Optional.of(unit);
      }
    }
    return Optional.empty();
  }

  Optional<RepeatUnit> parsedRepeatUnit() {
    for (RepeatUnit unit : RepeatUnit.values()) {
      if (unit.name().equals(repeatUnit)) {
        return Optional.of(unit);
      }
    }
    return Optional.empty();
  }

  private static boolean isDate(String text) {
    if (text == null || !DATE.matcher(text).matches() || text.startsWith("0000")) {
      return false;
    }
    try {
      LocalDate.parse(text);
      return true;
    } catch (DateTimeParseException e) {
      return false;
    }
  }
}
