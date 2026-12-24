/* (c) https://github.com/MontiCore/monticore */

package dtps.schedules;

import dtps.DomainWriter;
import dtps.DtpsManager;
import dtps.MonitoringMachine;
import dtps.Schedule;
import dtps.machines.MachineRegistry;

import java.time.Clock;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

/**
 * Transfers maintenance dates from the schedules applied to monitoring to their machines and has
 * the health score recomputed (SCH-8, MON-6).
 */
@jsweet.lang.Erased
public final class MaintenanceTransfer implements AutoCloseable {

  /** Last maintenance of a machine whose applied schedules have not occurred yet. */
  private static final String NEVER = "Never";
  /** Maintenance due of a machine whose applied schedules have no further occurrence. */
  private static final String UNKNOWN = "Unknown";

  /** The transfer that saving and creating schedules use; null while none is installed. */
  private static volatile MaintenanceTransfer installed;

  private final Clock clock;
  private final Runnable recomputeHealthScore;
  private ScheduledExecutorService timer;

  public MaintenanceTransfer(Clock clock, Runnable recomputeHealthScore) {
    this.clock = clock;
    this.recomputeHealthScore = recomputeHealthScore;
  }

  public static void install(MaintenanceTransfer transfer) {
    installed = transfer;
  }

  /** Transfers now; to be called while no other writer of domain objects runs. */
  static void transferIfInstalled() {
    MaintenanceTransfer transfer = installed;
    if (transfer != null) {
      transfer.transfer();
    }
  }

  /** Transfers again and again, the first time one period from now. */
  public void start(DomainWriter writer, Duration period) {
    timer = Executors.newSingleThreadScheduledExecutor(task -> {
      Thread thread = new Thread(task, "dtps-maintenance-transfer");
      thread.setDaemon(true);
      return thread;
    });
    timer.scheduleAtFixedRate(() -> writer.execute(this::transfer), period.toNanos(), period.toNanos(),
        TimeUnit.NANOSECONDS);
  }

  /** Machines without an applied schedule keep their values. */
  public void transfer() {
    LocalDateTime now = LocalDateTime.now(clock);
    Map<String, List<OccurrenceSeries>> applied = new LinkedHashMap<>();
    for (Schedule schedule : DtpsManager.getScheduleList()) {
      if (schedule.isApplyToMonitoring()) {
        applied.computeIfAbsent(schedule.getMachine(), key -> new ArrayList<>()).add(new OccurrenceSeries(
            LocalDateTime.parse(schedule.getStartTime()), schedule.getRepeatEvery(), schedule.getRepeatUnit()));
      }
    }
    applied.forEach((key, series) -> MachineRegistry.byScheduleKey(key)
        .ifPresent(machine -> write(machine, series, now)));
    recomputeHealthScore.run();
  }

  private static void write(MonitoringMachine machine, List<OccurrenceSeries> applied, LocalDateTime now) {
    Optional<LocalDateTime> last = applied.stream()
        .flatMap(series -> series.latestAtOrBefore(now).stream())
        .max(LocalDateTime::compareTo);
    Optional<LocalDateTime> due = applied.stream()
        .flatMap(series -> series.earliestAfter(now).stream())
        .min(LocalDateTime::compareTo);
    String lastMaintenance = last.map(at -> at.toLocalDate().toString()).orElse(NEVER);
    String maintenanceDue = due.map(at -> at.toLocalDate().toString()).orElse(UNKNOWN);
    // every call of a setter persists and broadcasts
    if (!lastMaintenance.equals(machine.getLastMaintenance())) {
      machine.setLastMaintenance(lastMaintenance);
    }
    if (!maintenanceDue.equals(machine.getMaintenanceDue())) {
      machine.setMaintenanceDue(maintenanceDue);
    }
  }

  @Override
  public void close() {
    if (timer != null) {
      timer.shutdownNow();
    }
  }
}
