package dtps.schedules;

import dtps.DomainWriter;
import dtps.DtpsManager;
import dtps.Schedule;
import dtps.ScheduleActions;
import dtps.commands.CreateSchedule;
import dtps.commands.SaveSchedule;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.Optional;

/**
 * Creates, saves and deletes the maintenance schedules. Every change holds {@link DomainWriter#LOCK}. A
 * creation with apply to monitoring and every save ask for a transfer of the maintenance dates (SCH-8); a
 * deletion does not (interpretation I-3).
 */
public final class ScheduleService extends ScheduleActions {

  private static final Logger LOG = LoggerFactory.getLogger(ScheduleService.class);

  private final Runnable maintenanceTransfer;

  /** @param maintenanceTransfer asks for a transfer of the maintenance dates to monitoring */
  public ScheduleService(Runnable maintenanceTransfer) {
    this.maintenanceTransfer = maintenanceTransfer;
  }

  @Override
  public boolean createSchedule(CreateSchedule arguments) {
    // the create form never applies a schedule to monitoring (interpretation I-2)
    return create(new ScheduleRequest(arguments.getDescription(), arguments.getMachine(), arguments.getStartDate(),
        arguments.getDuration(), arguments.getDurationUnit(), arguments.getRepeatEvery(), arguments.getRepeatUnit()),
        false).isPresent();
  }

  @Override
  public boolean saveSchedule(SaveSchedule arguments) {
    ScheduleRequest fields = new ScheduleRequest(arguments.getDescription(), arguments.getMachine(),
        arguments.getStartDate(), arguments.getDuration(), arguments.getDurationUnit(), arguments.getRepeatEvery(),
        arguments.getRepeatUnit());
    return save(arguments.getScheduleGemId(), fields, arguments.getStartTime(), arguments.isApplyToMonitoring(),
        arguments.isTimeWasPicked());
  }

  /**
   * Changes a schedule; nothing changes unless everything is acceptable. The schedule is confirmed afterwards
   * if it was before, if a time was picked, or if the time of day differs from the stored one (SCH-5, I-9).
   *
   * @param time the time of day of the start, {@code HH:mm}
   * @return whether the schedule exists and was saved
   */
  public boolean save(long gemId, ScheduleRequest fields, String time, boolean applyToMonitoring,
                      boolean timeWasPicked) {
    synchronized (DomainWriter.LOCK) {
      Optional<Schedule> found = DtpsManager.scheduleOpt(gemId);
      Optional<String> problem = found.isEmpty() ? Optional.of("There is no schedule " + gemId) : fields.problem();
      if (problem.isEmpty() && !ScheduleRequest.isTime(time)) {
        problem = Optional.of("'" + time + "' is no time of day");
      }
      if (problem.isPresent()) {
        LOG.warn("Schedule not saved: {}", problem.get());
        return false;
      }
      Schedule schedule = found.orElseThrow();
      // before the start changes
      boolean confirmed = schedule.isExactTimeSpecified() || timeWasPicked
          || !schedule.getStartTime().endsWith("T" + time);
      apply(schedule, fields, fields.startDate() + "T" + time, applyToMonitoring, confirmed);
      LOG.info("Saved schedule {}", gemId);
      maintenanceTransfer.run();
      return true;
    }
  }

  @Override
  public boolean deleteSchedule(long scheduleGemId) {
    synchronized (DomainWriter.LOCK) {
      boolean deleted = DtpsManager.scheduleOpt(scheduleGemId).isPresent() && DtpsManager.deleteSchedule(scheduleGemId);
      if (deleted) {
        LOG.info("Deleted schedule {}", scheduleGemId);
      } else {
        LOG.warn("Schedule {} not deleted", scheduleGemId);
      }
      return deleted;
    }
  }

  /** Sets what differs, so that clients are told about changes only. */
  private static void apply(Schedule schedule, ScheduleRequest fields, String startTime, boolean applyToMonitoring,
                            boolean confirmed) {
    if (!schedule.getDescription().equals(fields.description())) {
      schedule.setDescription(fields.description());
    }
    if (!schedule.getMachine().equals(fields.machine())) {
      schedule.setMachine(fields.machine());
    }
    if (schedule.getDuration() != fields.duration()) {
      schedule.setDuration(fields.duration());
    }
    if (schedule.getDurationUnit() != fields.parsedDurationUnit().orElseThrow()) {
      schedule.setDurationUnit(fields.parsedDurationUnit().orElseThrow());
    }
    if (schedule.getRepeatEvery() != fields.repeatEvery()) {
      schedule.setRepeatEvery(fields.repeatEvery());
    }
    if (schedule.getRepeatUnit() != fields.parsedRepeatUnit().orElseThrow()) {
      schedule.setRepeatUnit(fields.parsedRepeatUnit().orElseThrow());
    }
    if (!schedule.getStartTime().equals(startTime)) {
      schedule.setStartTime(startTime);
    }
    if (schedule.isApplyToMonitoring() != applyToMonitoring) {
      schedule.setApplyToMonitoring(applyToMonitoring);
    }
    if (schedule.isExactTimeSpecified() != confirmed) {
      schedule.setExactTimeSpecified(confirmed);
    }
  }

  /** @return the new schedule, unconfirmed; empty if the fields are refused */
  public Optional<Schedule> create(ScheduleRequest request, boolean applyToMonitoring) {
    synchronized (DomainWriter.LOCK) {
      Optional<String> problem = request.problem();
      if (problem.isPresent()) {
        LOG.warn("No schedule created: {}", problem.get());
        return Optional.empty();
      }
      Optional<Schedule> schedule = DtpsManager.scheduleBuilder()
          .description(request.description())
          .machine(request.machine())
          .duration(request.duration())
          .durationUnit(request.parsedDurationUnit().orElseThrow())
          .repeatEvery(request.repeatEvery())
          .repeatUnit(request.parsedRepeatUnit().orElseThrow())
          .startTime(request.startTime())
          .exactTimeSpecified(false)
          .applyToMonitoring(applyToMonitoring)
          .build();
      schedule.ifPresentOrElse(
          created -> LOG.info("Created schedule {} for {}", created.getGemId(), created.getMachine()),
          () -> LOG.error("The schedule could not be built"));
      if (applyToMonitoring && schedule.isPresent()) {
        maintenanceTransfer.run();
      }
      return schedule;
    }
  }
}
