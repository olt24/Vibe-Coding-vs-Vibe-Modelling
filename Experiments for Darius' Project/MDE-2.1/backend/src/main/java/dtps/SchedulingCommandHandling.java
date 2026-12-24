/* (c) https://github.com/MontiCore/monticore */

package dtps;

import java.util.List;

/**
 * Does what the scheduling commands ask, holding {@link DomainWriter#LOCK}. Input that no schedule
 * can be created from creates nothing; messages for the user are the form's job.
 */
@jsweet.lang.Erased
public final class SchedulingCommandHandling implements SchedulingCommands.Handler {

  /** The transfer of maintenance dates that creates and saves run (SCH-8); none while the application has not set one. */
  private static volatile MaintenanceTransfer transfer;

  /** Sets the transfer that a create with apply to monitoring and every save run; null removes it. */
  public static void useTransfer(MaintenanceTransfer newTransfer) {
    transfer = newTransfer;
  }

  /** Runs the transfer after a schedule was created, if the schedule is applied to monitoring (I-2). */
  static void afterCreated(Schedule created) {
    MaintenanceTransfer current = transfer;
    if (current != null && created.isApplyToMonitoring()) {
      current.apply();
    }
  }

  /** Runs the transfer after a schedule was saved (SCH-8). Deleting runs none (I-3). */
  private static void afterSaved() {
    MaintenanceTransfer current = transfer;
    if (current != null) {
      current.apply();
    }
  }

  /** Makes this the handler of the commands; null removes it. */
  public static void install(boolean on) {
    SchedulingCommands.install(on ? new SchedulingCommandHandling() : null);
  }

  @Override
  public boolean createSchedule(String description, String machine, String startDate, int duration,
                                String durationUnit, int repeatEvery, String repeatUnit) {
    List<String> problems =
        ScheduleRules.problems(description, machine, startDate, duration, durationUnit, repeatEvery, repeatUnit);
    if (!problems.isEmpty()) {
      return false;
    }
    synchronized (DomainWriter.LOCK) {
      Schedule created = DtpsManager.scheduleBuilder().description(description.trim()).machine(machine)
          .duration(duration).durationUnit(ScheduleDurationUnit.valueOf(durationUnit.toUpperCase()))
          .repeatEvery(repeatEvery).repeatUnit(ScheduleRepeatUnit.valueOf(repeatUnit.toUpperCase()))
          .startTime(startDate + "T00:00").exactTimeSpecified(false).applyToMonitoring(false)
          .build().orElseThrow();
      afterCreated(created);
    }
    return true;
  }

  @Override
  public boolean saveSchedule(long scheduleGemId, String description, String machine, String startDate,
                              String startTimeOfDay, int duration, String durationUnit, int repeatEvery,
                              String repeatUnit, boolean applyToMonitoring, boolean timePicked) {
    if (!ScheduleRules.problems(description, machine, startDate, startTimeOfDay, duration, durationUnit,
        repeatEvery, repeatUnit).isEmpty()) {
      return false;
    }
    synchronized (DomainWriter.LOCK) {
      Schedule schedule = find(scheduleGemId);
      if (schedule == null) {
        return false;
      }
      String stored = schedule.getStartTime();
      String storedTimeOfDay = stored.length() >= 16 ? stored.substring(11, 16) : "";
      boolean confirmed = ScheduleRules.confirmed(schedule.isExactTimeSpecified(), storedTimeOfDay,
          startTimeOfDay, timePicked);
      schedule.setDescription(description.trim());
      schedule.setMachine(machine);
      schedule.setDuration(duration);
      schedule.setDurationUnit(ScheduleDurationUnit.valueOf(durationUnit.toUpperCase()));
      schedule.setRepeatEvery(repeatEvery);
      schedule.setRepeatUnit(ScheduleRepeatUnit.valueOf(repeatUnit.toUpperCase()));
      schedule.setStartTime(startDate + "T" + startTimeOfDay);
      schedule.setApplyToMonitoring(applyToMonitoring);
      schedule.setExactTimeSpecified(confirmed);
      afterSaved();
    }
    return true;
  }

  @Override
  public boolean deleteSchedule(long scheduleGemId) {
    synchronized (DomainWriter.LOCK) {
      if (find(scheduleGemId) == null) {
        return false;
      }
      DtpsManager.deleteSchedule(scheduleGemId);
    }
    return true;
  }

  private static Schedule find(long gemId) {
    for (Schedule schedule : DtpsManager.getScheduleList()) {
      if (schedule.getGemId() == gemId) {
        return schedule;
      }
    }
    return null;
  }
}
