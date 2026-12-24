/* (c) https://github.com/MontiCore/monticore */

package dtps.schedules;

import dtps.DtpsManager;
import dtps.DurationUnit;
import dtps.RepeatUnit;
import dtps.Schedule;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.List;
import java.util.Optional;
import java.util.regex.Pattern;

/** Creates, saves and deletes schedules (SCH-1, SCH-5, DAT-2). Runs inside a command. */
@jsweet.lang.Erased
public final class ScheduleService {

  /** The schedule keys of Table 1.2. */
  private static final List<String> MACHINES = List.of("sortingLine", "vacuumGripper1", "conveyorBelt",
      "vacuumGripper2", "multiProcessing", "highBay");
  private static final Pattern DATE = Pattern.compile("[0-9]{4}-[0-9]{2}-[0-9]{2}");
  private static final Pattern TIME = Pattern.compile("([01][0-9]|2[0-3]):[0-5][0-9]");
  private static final String MIDNIGHT = "T00:00";

  private ScheduleService() {
  }

  /**
   * A new schedule from 00:00 of its date, unconfirmed. If it is applied to monitoring, the
   * maintenance dates are transferred at once (SCH-8); the form never creates one so (I-2).
   *
   * @throws IllegalArgumentException naming the value that does not allow a schedule; nothing is
   *         created then
   */
  public static Schedule create(String description, String machine, String startDate, int duration,
      String durationUnit, int repeatEvery, String repeatUnit, boolean applyToMonitoring) {
    check(description, machine, startDate, duration, repeatEvery);
    DurationUnit lasting = DurationUnit.valueOf(String.valueOf(durationUnit));
    RepeatUnit repeating = RepeatUnit.valueOf(String.valueOf(repeatUnit));
    Schedule created = DtpsManager.scheduleBuilder().description(description).machine(machine)
        .duration(duration).durationUnit(lasting).repeatEvery(repeatEvery).repeatUnit(repeating)
        .startTime(startDate + MIDNIGHT).exactTimeSpecified(false).applyToMonitoring(applyToMonitoring).build()
        .get();
    if (applyToMonitoring) {
      MaintenanceTransfer.transferIfInstalled();
    }
    return created;
  }

  /**
   * Replaces everything of a schedule. It becomes confirmed if its time of day changes or a time was
   * picked, and stays confirmed once it is.
   *
   * @throws IllegalArgumentException naming what does not allow the change; nothing is changed then
   */
  public static void save(long scheduleId, String description, String machine, String startDate,
      String startTime, int duration, String durationUnit, int repeatEvery, String repeatUnit,
      boolean applyToMonitoring, boolean timeWasPicked) {
    Schedule schedule = existing(scheduleId);
    check(description, machine, startDate, duration, repeatEvery);
    require(startTime != null && TIME.matcher(startTime).matches(), "'" + startTime + "' is not a time of day");
    DurationUnit lasting = DurationUnit.valueOf(String.valueOf(durationUnit));
    RepeatUnit repeating = RepeatUnit.valueOf(String.valueOf(repeatUnit));
    // compared with the time of day stored before this save (I-9)
    boolean confirmed = schedule.isExactTimeSpecified() || timeWasPicked
        || !schedule.getStartTime().endsWith("T" + startTime);
    schedule.setDescription(description);
    schedule.setMachine(machine);
    schedule.setDuration(duration);
    schedule.setDurationUnit(lasting);
    schedule.setRepeatEvery(repeatEvery);
    schedule.setRepeatUnit(repeating);
    schedule.setStartTime(startDate + "T" + startTime);
    schedule.setExactTimeSpecified(confirmed);
    schedule.setApplyToMonitoring(applyToMonitoring);
    // after every save, also of a schedule that is not applied (SCH-8)
    MaintenanceTransfer.transferIfInstalled();
  }

  /** @throws IllegalArgumentException if there is no schedule with this identifier */
  public static void delete(long scheduleId) {
    existing(scheduleId);
    DtpsManager.deleteSchedule(scheduleId);
  }

  private static Schedule existing(long scheduleId) {
    Optional<Schedule> schedule = DtpsManager.scheduleOpt(scheduleId);
    require(schedule.isPresent(), "there is no schedule " + scheduleId);
    return schedule.get();
  }

  private static void check(String description, String machine, String startDate, int duration, int repeatEvery) {
    require(description != null && !description.isBlank(), "the description is blank");
    require(machine != null && MACHINES.contains(machine), "there is no machine '" + machine + "'");
    require(isDate(startDate), "'" + startDate + "' is not a date");
    require(duration >= 1, "the duration is not a positive number");
    require(repeatEvery >= 1, "the interval is not a positive number");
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

  private static void require(boolean condition, String problem) {
    if (!condition) {
      throw new IllegalArgumentException(problem);
    }
  }
}
