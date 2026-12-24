package dtps.schedules;

import dtps.DomainWriter;
import dtps.DtpsConstants;
import dtps.DtpsManager;
import dtps.MonitoringMachine;
import dtps.Schedule;
import dtps.machines.MachineRegistry;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.Clock;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.Executor;

/**
 * Gives the monitored machines the maintenance dates of the schedules applied to monitoring (SCH-8): the date
 * of the latest occurrence up to now and of the next one. Machines without an applied schedule keep their
 * values. Afterwards the health score is computed anew.
 */
public final class MaintenanceTransfer {

  private static final Logger LOG = LoggerFactory.getLogger(MaintenanceTransfer.class);

  /** The dates found for one machine; either can be missing. */
  private record Dates(Optional<LocalDate> last, Optional<LocalDate> due) {

    /** The later of the past occurrences and the earlier of the coming ones. */
    Dates and(Dates other) {
      return new Dates(
          last.isEmpty() || other.last.isPresent() && other.last.get().isAfter(last.get()) ? other.last : last,
          due.isEmpty() || other.due.isPresent() && other.due.get().isBefore(due.get()) ? other.due : due);
    }
  }

  private final Executor writer;
  private final Clock clock;
  private final Runnable recomputeHealthScore;

  /**
   * @param writer runs every change of domain objects; normally the {@link DomainWriter}
   * @param clock  gives the local time that counts as now
   */
  public MaintenanceTransfer(Executor writer, Clock clock, Runnable recomputeHealthScore) {
    this.writer = writer;
    this.clock = clock;
    this.recomputeHealthScore = recomputeHealthScore;
  }

  /** Transfers the dates soon, on the writer. */
  public void request() {
    writer.execute(this::transfer);
  }

  /** Transfers the dates every {@link DtpsConstants#MAINTENANCE_APPLY_INTERVAL}, first after one such period. */
  public void repeatOn(DomainWriter domainWriter) {
    repeatOn(domainWriter, DtpsConstants.MAINTENANCE_APPLY_INTERVAL);
  }

  /** Transfers the dates again and again, with the given pause, first after one pause. */
  public void repeatOn(DomainWriter domainWriter, long pauseMillis) {
    domainWriter.repeat(pauseMillis, this::transfer);
  }

  private void transfer() {
    LocalDateTime now = LocalDateTime.now(clock);
    Map<String, Dates> found = new LinkedHashMap<>();
    for (Schedule schedule : DtpsManager.getScheduleList()) {
      if (schedule.isApplyToMonitoring()) {
        found.merge(schedule.getMachine(), datesOf(schedule, now), Dates::and);
      }
    }
    found.forEach((key, dates) -> MachineRegistry.findByScheduleKey(key).ifPresentOrElse(
        machine -> write(machine, dates),
        () -> LOG.warn("No machine for the schedule key '{}'", key)));
    recomputeHealthScore.run();
  }

  private static Dates datesOf(Schedule schedule, LocalDateTime now) {
    OccurrenceSeries series = new OccurrenceSeries(LocalDateTime.parse(schedule.getStartTime()),
        schedule.getRepeatEvery(), schedule.getRepeatUnit());
    return new Dates(series.latestAtOrBefore(now).map(LocalDateTime::toLocalDate),
        series.firstAfter(now).map(LocalDateTime::toLocalDate));
  }

  /** Sets only what differs, so that clients are told about changes only. */
  private static void write(MonitoringMachine machine, Dates dates) {
    String last = dates.last().map(LocalDate::toString).orElse(MachineRegistry.NEVER_MAINTAINED);
    String due = dates.due().map(LocalDate::toString).orElse(MachineRegistry.MAINTENANCE_DUE_UNKNOWN);
    if (!machine.getLastMaintenance().equals(last) || !machine.getMaintenanceDue().equals(due)) {
      machine.setLastMaintenance(last);
      machine.setMaintenanceDue(due);
      LOG.info("{}: last maintenance {}, due {}", machine.getDisplayName(), last, due);
    }
  }
}
