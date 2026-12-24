/* (c) https://github.com/MontiCore/monticore */

package dtps;

import java.time.Clock;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.LinkedHashMap;
import java.util.Locale;
import java.util.Map;
import java.util.Optional;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * The transfer of maintenance dates to monitoring (SRS SCH-8; Interpretations I-2 to I-7). For each
 * machine, found by the schedule key, that has at least one schedule applied to monitoring,
 * {@code lastMaintenance} becomes the date of the latest occurrence at or before now over those
 * schedules ("Never" if none) and {@code maintenanceDue} the date of the earliest occurrence after
 * now ("Unknown" if none). Other machines keep their values. Afterwards the health score is
 * recomputed (MON-6). The occurrences are those of {@link MaintenanceDates}.
 */
@jsweet.lang.Erased
public final class MaintenanceTransfer {

  public static final String NEVER = "Never";
  public static final String UNKNOWN = "Unknown";

  private static final Logger LOG = Logger.getLogger(MaintenanceTransfer.class.getName());

  private final Clock clock;
  private final Runnable afterApply;

  /**
   * @param clock gives now, in the local zone
   * @param afterApply runs after every transfer; the application recomputes the health score
   */
  public MaintenanceTransfer(Clock clock, Runnable afterApply) {
    this.clock = clock;
    this.afterApply = afterApply;
  }

  /**
   * Transfers the dates now. Holds {@link DomainWriter#LOCK}, which is reentrant, so a command
   * that holds it may call this. A failure is logged and does not reach the caller.
   */
  public void apply() {
    try {
      synchronized (DomainWriter.LOCK) {
        transfer(LocalDateTime.now(clock));
      }
      afterApply.run();
    } catch (RuntimeException e) {
      LOG.log(Level.WARNING, "The transfer of maintenance dates failed", e);
    }
  }

  /** Runs {@link #apply()} every period of real time, the first run one period from now. */
  public void startPeriodic(DomainWriter writer, long periodMs) {
    writer.schedule(this::apply, periodMs);
  }

  private static void transfer(LocalDateTime now) {
    // the latest and the earliest occurrence over the applied schedules of each machine key
    Map<String, LocalDateTime[]> byKey = new LinkedHashMap<>();
    for (Schedule schedule : DtpsManager.getScheduleList()) {
      if (!schedule.isApplyToMonitoring()) {
        continue;
      }
      Optional<LocalDateTime> start = MaintenanceDates.parseStart(schedule.getStartTime());
      if (start.isEmpty() || schedule.getRepeatUnit() == null) {
        continue;
      }
      String unit = schedule.getRepeatUnit().name().toLowerCase(Locale.ROOT);
      LocalDateTime[] range = byKey.computeIfAbsent(schedule.getMachine(), key -> new LocalDateTime[2]);
      Optional<LocalDateTime> latest = MaintenanceDates.latestAtOrBefore(start.get(), schedule.getRepeatEvery(), unit, now);
      Optional<LocalDateTime> earliest = MaintenanceDates.earliestAfter(start.get(), schedule.getRepeatEvery(), unit, now);
      if (latest.isPresent() && (range[0] == null || latest.get().isAfter(range[0]))) {
        range[0] = latest.get();
      }
      if (earliest.isPresent() && (range[1] == null || earliest.get().isBefore(range[1]))) {
        range[1] = earliest.get();
      }
    }
    for (Map.Entry<String, LocalDateTime[]> entry : byKey.entrySet()) {
      MachineRegistry.forScheduleKey(entry.getKey()).ifPresent(machine -> {
        String last = entry.getValue()[0] == null ? NEVER : date(entry.getValue()[0]);
        String due = entry.getValue()[1] == null ? UNKNOWN : date(entry.getValue()[1]);
        if (!last.equals(machine.getLastMaintenance())) {
          machine.setLastMaintenance(last);
        }
        if (!due.equals(machine.getMaintenanceDue())) {
          machine.setMaintenanceDue(due);
        }
      });
    }
  }

  private static String date(LocalDateTime time) {
    return time.toLocalDate().format(DateTimeFormatter.ISO_LOCAL_DATE);
  }
}
