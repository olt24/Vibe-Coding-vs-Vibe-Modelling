package dtps;

import dtps.commands.CreateSchedule;
import dtps.commands.DeleteSchedule;
import dtps.commands.SaveSchedule;
import dtps.ingest.IngestionPipeline;
import dtps.machines.MachineConfig;
import dtps.machines.MachineRegistry;
import dtps.monitoring.MonitoringService;
import dtps.schedules.MaintenanceTransfer;
import dtps.schedules.OccurrenceSeries;
import dtps.schedules.ScheduleRequest;
import dtps.schedules.ScheduleService;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.logic.CalendarMath;
import gui.logic.Occurrences;
import org.junit.jupiter.api.Test;
import umlp.backendrte.command.CommandManager;
import umlp.backendrte.command.StatusResult;
import umlp.test_rte.ClientSetup;

import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;
import java.util.function.BooleanSupplier;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MaintenanceTransferTest extends DtpsMockTestSetup {

  /** A clock that shows what the test says. */
  private static final class SetClock extends Clock {
    private volatile Instant instant = Instant.parse("2027-03-10T12:00:00Z");

    void set(String localDateTime) {
      instant = LocalDateTime.parse(localDateTime).toInstant(ZoneOffset.UTC);
    }

    @Override
    public ZoneId getZone() {
      return ZoneOffset.UTC;
    }

    @Override
    public Clock withZone(ZoneId zone) {
      return this;
    }

    @Override
    public Instant instant() {
      return instant;
    }
  }

  private final SetClock clock = new SetClock();
  private MonitoringService monitoring;
  private MaintenanceTransfer transfer;
  private ScheduleService schedules;
  private int requests;

  MaintenanceTransferTest() {
    super(ClientSetup.of(1));
  }

  /** Writes run directly on the test thread. */
  private void start() {
    getBackend().activate();
    GlobalStatsInitializer.createIfAbsent();
    MachineRegistry.registerIfAbsent(MachineConfig.load("classpath:machines.json"), new Random(1));
    monitoring = MonitoringService.create(Runnable::run, clock);
    transfer = new MaintenanceTransfer(Runnable::run, clock, monitoring::recomputeHealthScore);
    schedules = new ScheduleService(() -> {
      requests++;
      transfer.request();
    });
    ScheduleService.install(schedules);
  }

  private Schedule add(String machine, String date, int every, String unit, boolean apply) {
    getBackend().activate();
    return schedules.create(new ScheduleRequest("check", machine, date, 30, "MINUTES", every, unit), apply)
        .orElseThrow();
  }

  private boolean save(long gemId, String machine, String date, int every, String unit, boolean apply) {
    getClients(0).activate();
    return ((StatusResult) CommandManager.executeCommand(new SaveSchedule(gemId, "check", machine, date, "00:00", 30,
        "MINUTES", every, unit, apply, false))).isSuccessful();
  }

  private static MonitoringMachine machine(String displayName) {
    return MachineRegistry.inLineOrder().stream()
        .filter(m -> m.getDisplayName().equals(displayName)).findFirst().orElseThrow();
  }

  /** Last maintenance and due date, as a client sees them. */
  private List<String> dates(String displayName) {
    getClients(0).activate();
    MonitoringMachine machine = machine(displayName);
    return List.of(machine.getLastMaintenance(), machine.getMaintenanceDue());
  }

  private int healthScore() {
    getClients(0).activate();
    return DtpsManager.getGlobalStatsList().get(0).getHealthScore();
  }

  private static final List<String> NONE = List.of("Never", "Unknown");

  @Test
  void givesTheBeltItsDatesWhenTheScheduleIsSavedWithApply() {
    start();
    getClients(0).activate();
    assertTrue(((StatusResult) CommandManager.executeCommand(
        new CreateSchedule("Belt check", "conveyorBelt", "2027-02-28", 30, "MINUTES", 30, "DAYS"))).isSuccessful());
    assertEquals(0, requests);
    assertEquals(NONE, dates("ConveyorBelt #1"));
    long id = DtpsManager.getScheduleList().get(0).getGemId();

    assertTrue(save(id, "conveyorBelt", "2027-02-28", 30, "DAYS", true));

    assertEquals(1, requests);
    // 10 days before and 20 days after the clock's 2027-03-10
    assertEquals(List.of("2027-02-28", "2027-03-30"), dates("ConveyorBelt #1"));
    assertEquals(67, healthScore());
    for (String other : List.of("SortingLine #1", "VacuumGripper #1", "VacuumGripper #2", "HighBay #1")) {
      assertEquals(NONE, dates(other), other);
    }

    getBackend().activate();
    new IngestionPipeline(monitoring.machineTopics(), monitoring::accept).handle(
        "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting",
        "not json".getBytes(StandardCharsets.UTF_8), System.nanoTime());
    assertEquals(25, healthScore());
  }

  @Test
  void takesTheLatestPastAndTheEarliestComingOccurrenceOfTheAppliedSchedules() {
    start();
    // past 02-28, coming 03-30
    add("vacuumGripper1", "2027-02-28", 30, "DAYS", true);
    // past 03-08, coming 04-07
    add("vacuumGripper1", "2027-03-08", 30, "DAYS", true);
    // past 03-01, coming 03-15
    add("vacuumGripper1", "2027-03-01", 2, "WEEKS", true);
    // would be nearer on both sides, but is not applied
    add("vacuumGripper1", "2027-03-09", 2, "DAYS", false);

    assertEquals(List.of("2027-03-08", "2027-03-15"), dates("VacuumGripper #1"));
    assertEquals(NONE, dates("VacuumGripper #2"));
  }

  @Test
  void saysNeverBeforeTheFirstOccurrence() {
    start();
    add("highBay", "2027-06-01", 1, "MONTHS", true);
    add("highBay", "2027-05-01", 1, "YEARS", true);

    assertEquals(List.of("Never", "2027-05-01"), dates("HighBay #1"));
    assertEquals(-1, healthScore());
  }

  @Test
  void saysUnknownWithoutAComingOccurrence() {
    start();
    add("highBay", "2027-01-01", Integer.MAX_VALUE, "YEARS", true);

    assertEquals(List.of("2027-01-01", "Unknown"), dates("HighBay #1"));
  }

  @Test
  void usesMonthEndsAndOccurrencesOlderThanTheCalendarShows() {
    start();
    add("sortingLine", "2027-01-31", 1, "MONTHS", true);
    add("multiProcessing", "2020-02-29", 1, "YEARS", true);

    assertEquals(List.of("2027-02-28", "2027-03-31"), dates("SortingLine #1"));
    assertEquals(List.of("2027-02-28", "2028-02-29"), dates("MultiProcessingwithOven #1"));
  }

  @Test
  void transfersOnCreationOnlyWithApplyAndKeepsMachinesWithoutAppliedSchedules() {
    start();
    getBackend().activate();
    MonitoringMachine highBay = machine("HighBay #1");
    highBay.setLastMaintenance("2001-01-01");
    highBay.setMaintenanceDue("2002-02-02");

    add("highBay", "2027-03-01", 1, "WEEKS", false);
    assertEquals(0, requests);
    assertEquals(List.of("2001-01-01", "2002-02-02"), dates("HighBay #1"));

    add("conveyorBelt", "2027-03-01", 1, "WEEKS", true);
    assertEquals(1, requests);
    assertEquals(List.of("2027-03-08", "2027-03-15"), dates("ConveyorBelt #1"));
    assertEquals(List.of("2001-01-01", "2002-02-02"), dates("HighBay #1"));
  }

  @Test
  void transfersOnEverySaveButNotOnARefusedOneOrADeletion() {
    start();
    Schedule applied = add("conveyorBelt", "2027-03-01", 1, "WEEKS", true);
    Schedule second = add("conveyorBelt", "2027-03-09", 4, "WEEKS", true);
    Schedule other = add("highBay", "2027-04-01", 1, "WEEKS", false);
    long secondId = second.getGemId();
    long appliedId = applied.getGemId();
    long otherId = other.getGemId();
    assertEquals(List.of("2027-03-09", "2027-03-15"), dates("ConveyorBelt #1"));
    requests = 0;

    assertEquals(false, save(appliedId, "conveyorBelt", "2027-02-30", 1, "WEEKS", true));
    getClients(0).activate();
    assertTrue(((StatusResult) CommandManager.executeCommand(new DeleteSchedule(secondId))).isSuccessful());
    assertEquals(0, requests);
    assertEquals(List.of("2027-03-09", "2027-03-15"), dates("ConveyorBelt #1"));

    // saving any schedule transfers, also one that is not applied
    assertTrue(save(otherId, "highBay", "2027-04-02", 1, "WEEKS", false));
    assertEquals(1, requests);
    assertEquals(List.of("2027-03-08", "2027-03-15"), dates("ConveyorBelt #1"));

    // without an applied schedule left the machine keeps its dates
    assertTrue(save(appliedId, "conveyorBelt", "2027-03-01", 1, "WEEKS", false));
    assertEquals(List.of("2027-03-08", "2027-03-15"), dates("ConveyorBelt #1"));
  }

  @Test
  void transfersAgainAfterEveryPeriod() throws InterruptedException {
    assertEquals(30L * 60 * 1000, DtpsConstants.MAINTENANCE_APPLY_INTERVAL);
    start();
    add("conveyorBelt", "2027-03-01", 1, "WEEKS", true);
    assertEquals(List.of("2027-03-08", "2027-03-15"), dates("ConveyorBelt #1"));
    try (DomainWriter writer = new DomainWriter()) {
      getBackend().activate();
      MonitoringMachine belt = machine("ConveyorBelt #1");
      new MaintenanceTransfer(writer, clock, monitoring::recomputeHealthScore).repeatOn(writer, 20);

      clock.set("2027-03-16T00:00:00");
      await(() -> "2027-03-22".equals(belt.getMaintenanceDue()));
      assertEquals("2027-03-15", belt.getLastMaintenance());

      clock.set("2027-03-23T00:00:00");
      await(() -> "2027-03-29".equals(belt.getMaintenanceDue()));
    }
  }

  private static void await(BooleanSupplier reached) throws InterruptedException {
    long end = System.currentTimeMillis() + 5_000;
    while (System.currentTimeMillis() < end) {
      synchronized (DomainWriter.LOCK) {
        if (reached.getAsBoolean()) {
          return;
        }
      }
      Thread.sleep(10);
    }
    throw new AssertionError("No transfer within 5 s");
  }

  /** The transfer and the calendar of the browser have to count occurrences alike. */
  @Test
  void agreesWithTheCalendarAboutTheNextOccurrence() {
    List<String> starts = new ArrayList<>(List.of("2024-02-29T00:00", "2027-01-31T23:30", "2025-12-01T08:15"));
    for (String start : starts) {
      for (RepeatUnit unit : RepeatUnit.values()) {
        for (int every : new int[] {1, 5, 13}) {
          for (String now : List.of("2027-01-31T23:30", "2027-03-10T12:00", "2028-02-29T00:00")) {
            LocalDateTime time = LocalDateTime.parse(now);
            double expected = Occurrences.next(start, every, unit, CalendarMath.minuteStamp(now) + 1);
            LocalDateTime found = new OccurrenceSeries(LocalDateTime.parse(start), every, unit)
                .firstAfter(time).orElseThrow();
            assertEquals(expected, CalendarMath.minuteStamp(found.toString()), start + " " + every + unit + " " + now);
          }
        }
      }
    }
  }
}
