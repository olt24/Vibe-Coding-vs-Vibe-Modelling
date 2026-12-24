/* (c) https://github.com/MontiCore/monticore */

package gui;

import dtps.DomainWriter;
import dtps.DtpsManager;
import dtps.DtpsServerApplication;
import dtps.MonitoringMachine;
import dtps.RepeatUnit;
import dtps.Schedule;
import dtps.commands.CreateSchedule;
import dtps.commands.DeleteSchedule;
import dtps.commands.SaveSchedule;
import dtps.commands.Schedule_subscribeManagerEvents;
import dtps.machines.MachineConfiguration;
import dtps.machines.MachineRegistry;
import dtps.monitoring.MonitoringService;
import dtps.mqtt.SignalParser;
import dtps.schedules.MaintenanceTransfer;
import dtps.schedules.OccurrenceSeries;
import dtps.schedules.ScheduleService;
import dtps.test_infrastructure.DtpsMockTestSetup;
import gui.logic.CalendarDates;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.backendrte.command.CommandManager;
import umlp.test_rte.ClientSetup;

import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.util.HashSet;
import java.util.List;
import java.util.Random;
import java.util.Set;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The transfer of maintenance dates, triggered by commands and by its timer (SCH-8, AC-15). */
class MaintenanceTransferTest extends DtpsMockTestSetup {

  private static final LocalDate TODAY = LocalDate.of(2026, 3, 15);
  private static final String BELT =
      "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/internal/isExecuting";

  /** A clock the test moves on. */
  private static final class MovableClock extends Clock {
    private volatile Instant now = TODAY.atTime(12, 0).toInstant(ZoneOffset.UTC);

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
      return now;
    }
  }

  private final MovableClock clock = new MovableClock();
  private MonitoringService monitoring;
  private SignalParser parser;
  private MaintenanceTransfer transfer;

  MaintenanceTransferTest() {
    super(ClientSetup.of(1));
  }

  private void start() {
    getBackend().activate();
    DtpsServerApplication.createInitialGlobalStats();
    MachineRegistry.register(MachineConfiguration.load("classpath:machines.json"), new Random(7));
    Set<String> topics = new HashSet<>();
    for (MonitoringMachine machine : MachineRegistry.inLineOrder()) {
      topics.add(machine.getMqttTopic());
    }
    parser = new SignalParser(topics);
    monitoring = new MonitoringService(DomainWriter.immediate(), clock, () -> 0);
    transfer = new MaintenanceTransfer(clock, monitoring::recomputeHealthScore);
    MaintenanceTransfer.install(transfer);
    getClients(0).activate();
    CommandManager.executeCommand(new Schedule_subscribeManagerEvents());
  }

  @AfterEach
  void uninstall() {
    MaintenanceTransfer.install(null);
    if (transfer != null) {
      transfer.close();
    }
  }

  private static Schedule create(String machine, LocalDate date, int every, String unit) {
    CommandManager.executeCommand(new CreateSchedule("check", machine, date.toString(), 30, "MINUTES", every, unit));
    Schedule last = null;
    for (Schedule schedule : DtpsManager.getScheduleList()) {
      if (last == null || schedule.getGemId() > last.getGemId()) {
        last = schedule;
      }
    }
    return last;
  }

  private static void save(Schedule s, boolean apply) {
    CommandManager.executeCommand(new SaveSchedule(s.getGemId(), s.getDescription(), s.getMachine(),
        s.getStartTime().substring(0, 10), s.getStartTime().substring(11), s.getDuration(),
        s.getDurationUnit().name(), s.getRepeatEvery(), s.getRepeatUnit().name(), apply, false));
  }

  private static Schedule applied(String machine, LocalDate date, int every, String unit) {
    Schedule schedule = create(machine, date, every, unit);
    save(schedule, true);
    return schedule;
  }

  private String dates(String scheduleKey) {
    getBackend().activate();
    MonitoringMachine machine = MachineRegistry.byScheduleKey(scheduleKey).orElseThrow();
    String dates = machine.getLastMaintenance() + " " + machine.getMaintenanceDue();
    getClients(0).activate();
    return dates;
  }

  private int health() {
    getBackend().activate();
    int score = DtpsManager.getGlobalStatsList().get(0).getHealthScore();
    getClients(0).activate();
    return score;
  }

  @Test
  void ac15GivesTheDatesAndTheHealthScoreAlsoInError() {
    start();
    Schedule schedule = create("conveyorBelt", TODAY.minusDays(10), 30, "DAYS");
    assertEquals("Never Unknown", dates("conveyorBelt"), "created, not applied");
    assertEquals(-1, health());

    save(schedule, true);
    assertEquals(TODAY.minusDays(10) + " " + TODAY.plusDays(20), dates("conveyorBelt"));
    assertEquals(67, health());

    getBackend().activate();
    parser.parse(BELT, "not json".getBytes(StandardCharsets.UTF_8), System.nanoTime()).ifPresent(monitoring::accept);
    assertEquals(25, health());
  }

  @Test
  void severalAppliedSchedulesGiveTheLatestPastAndTheEarliestComingDate() {
    start();
    applied("highBay", TODAY.minusDays(30), 25, "DAYS");
    applied("highBay", TODAY.minusDays(3), 2, "WEEKS");
    create("highBay", TODAY.minusDays(1), 1, "DAYS");
    transfer.transfer();
    assertEquals(TODAY.minusDays(3) + " " + TODAY.plusDays(11), dates("highBay"),
        "the daily one is not applied");
  }

  @Test
  void aScheduleThatHasNotStartedGivesNeverAndMonthsAreClamped() {
    start();
    applied("sortingLine", TODAY.plusDays(4), 1, "WEEKS");
    assertEquals("Never " + TODAY.plusDays(4), dates("sortingLine"));
    applied("vacuumGripper1", LocalDate.of(2026, 1, 31), 1, "MONTHS");
    assertEquals("2026-02-28 2026-03-31", dates("vacuumGripper1"));
    applied("vacuumGripper2", LocalDate.of(2025, 3, 15), 100000, "YEARS");
    assertEquals("2025-03-15 Unknown", dates("vacuumGripper2"));
  }

  @Test
  void machinesWithoutAnAppliedScheduleKeepTheirValuesAlsoAfterDeletion() {
    start();
    Schedule schedule = applied("conveyorBelt", TODAY.minusDays(10), 30, "DAYS");
    create("multiProcessing", TODAY.minusDays(10), 30, "DAYS");
    String belt = dates("conveyorBelt");

    CommandManager.executeCommand(new DeleteSchedule(schedule.getGemId()));
    assertEquals(belt, dates("conveyorBelt"));
    getBackend().activate();
    transfer.transfer();
    assertEquals(belt, dates("conveyorBelt"), "the periodic transfer leaves it too");
    assertEquals("Never Unknown", dates("multiProcessing"));
  }

  @Test
  void savingAnyScheduleBringsTheAppliedOnesUpToDateAndDeletingDoesNot() {
    start();
    applied("conveyorBelt", TODAY.minusDays(10), 30, "DAYS");
    Schedule other = create("highBay", TODAY, 1, "WEEKS");
    Schedule spare = create("highBay", TODAY, 1, "WEEKS");
    clock.now = clock.now.plus(Duration.ofDays(25));

    CommandManager.executeCommand(new DeleteSchedule(spare.getGemId()));
    assertEquals(TODAY.minusDays(10) + " " + TODAY.plusDays(20), dates("conveyorBelt"), "deletion triggers nothing");
    save(other, false);
    assertEquals(TODAY.plusDays(20) + " " + TODAY.plusDays(50), dates("conveyorBelt"));
    assertEquals("Never Unknown", dates("highBay"));
  }

  @Test
  void aScheduleCreatedAsAppliedIsTransferredAtOnce() {
    start();
    getBackend().activate();
    ScheduleService.create("new", "highBay", TODAY.minusDays(1).toString(), 1, "HOURS", 1, "WEEKS", true);
    assertEquals(TODAY.minusDays(1) + " " + TODAY.plusDays(6), dates("highBay"));
    getBackend().activate();
    assertEquals(86, health(), "one of seven days has passed");
  }

  @Test
  void theTimerTransfersAfterEachPeriod() throws InterruptedException {
    start();
    applied("conveyorBelt", TODAY.minusDays(10), 30, "DAYS");
    DomainWriter writer = DomainWriter.manual();
    clock.now = clock.now.plus(Duration.ofDays(25));

    try (MaintenanceTransfer slow = new MaintenanceTransfer(clock, monitoring::recomputeHealthScore)) {
      slow.start(writer, Duration.ofHours(1));
      Thread.sleep(100);
      getBackend().activate();
      writer.runPending();
      assertEquals(TODAY.minusDays(10) + " " + TODAY.plusDays(20), dates("conveyorBelt"), "not before a period");
    }
    try (MaintenanceTransfer quick = new MaintenanceTransfer(clock, monitoring::recomputeHealthScore)) {
      quick.start(writer, Duration.ofMillis(20));
      await(writer, TODAY.plusDays(20) + " " + TODAY.plusDays(50));
      clock.now = clock.now.plus(Duration.ofDays(30));
      await(writer, TODAY.plusDays(50) + " " + TODAY.plusDays(80));
    }
  }

  private void await(DomainWriter writer, String expected) throws InterruptedException {
    long end = System.currentTimeMillis() + 5_000;
    while (!dates("conveyorBelt").equals(expected)) {
      assertTrue(System.currentTimeMillis() < end, dates("conveyorBelt"));
      Thread.sleep(25);
      getBackend().activate();
      writer.runPending();
      getClients(0).activate();
    }
  }

  /** Backend and calendar compute occurrences each in their own way. */
  @Test
  void theBackendAndTheCalendarAgreeOnTheSeries() {
    List<String> starts = List.of("2026-01-31T10:00", "2028-02-29T00:00", "2025-12-30T23:30", "2027-05-01T07:15");
    for (String start : starts) {
      for (RepeatUnit unit : RepeatUnit.values()) {
        for (int every : new int[] {1, 5}) {
          OccurrenceSeries series = new OccurrenceSeries(LocalDateTime.parse(start), every, unit);
          double from = CalendarDates.moment(start);
          LocalDateTime at = LocalDateTime.parse(start);
          for (Double moment : CalendarDates.occurrences(from, every, unit, from, from + 1440.0 * 400)) {
            assertEquals(CalendarDates.moment(at.toString()), moment, start + " " + every + " " + unit);
            at = series.earliestAfter(at).orElseThrow();
          }
        }
      }
    }
  }
}
