/* (c) https://github.com/MontiCore/monticore */

package dtps;

import dtps.commands.CreateSchedule;
import dtps.commands.DeleteSchedule;
import dtps.commands.SaveSchedule;
import dtps.monitoring.MonitoringService;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.Clock;
import java.time.Instant;
import java.time.ZoneOffset;
import java.util.concurrent.atomic.AtomicInteger;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The transfer of maintenance dates to monitoring (SRS SCH-8, MON-6, AC-15); "now" is 2026-03-15 12:00. */
class MaintenanceTransferTest extends DtpsMockTestSetup {

  private static final Clock CLOCK = Clock.fixed(Instant.parse("2026-03-15T12:00:00Z"), ZoneOffset.UTC);

  private final AtomicInteger runs = new AtomicInteger();
  private MaintenanceTransfer transfer;
  private MonitoringService monitoring;

  MaintenanceTransferTest() {
    super(ClientSetup.of(1));
  }

  @AfterEach
  void removeHandlers() {
    SchedulingCommandHandling.install(false);
    SchedulingCommandHandling.useTransfer(null);
  }

  private void start() {
    getBackend().activate();
    new DtpsServerApplication().initEntities();
    monitoring = MonitoringService.forRegisteredMachines(new DomainWriter(Runnable::run), CLOCK);
    transfer = new MaintenanceTransfer(CLOCK, () -> {
      runs.incrementAndGet();
      monitoring.recomputeHealthScore();
    });
  }

  private void startWithCommands() {
    start();
    SchedulingCommandHandling.install(true);
    SchedulingCommandHandling.useTransfer(transfer);
  }

  private static Schedule schedule(String key, String start, int every, ScheduleRepeatUnit unit, boolean applied) {
    return DtpsManager.scheduleBuilder().description("s").machine(key).duration(30)
        .durationUnit(ScheduleDurationUnit.MINUTES).repeatEvery(every).repeatUnit(unit).startTime(start)
        .exactTimeSpecified(true).applyToMonitoring(applied).build().orElseThrow();
  }

  private static MonitoringMachine machine(String key) {
    return MachineRegistry.forScheduleKey(key).orElseThrow();
  }

  private static int health() {
    return DtpsManager.getGlobalStatsList().get(0).getHealthScore();
  }

  // ---- what is written

  @Test
  void ac15AnAppliedScheduleOfThirtyDaysFromTenDaysAgo() {
    start();
    schedule("conveyorBelt", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, true);

    transfer.apply();

    assertEquals("2026-03-05", machine("conveyorBelt").getLastMaintenance(), "today minus 10 days");
    assertEquals("2026-04-04", machine("conveyorBelt").getMaintenanceDue(), "today plus 20 days");
    assertEquals(67, health());
  }

  @Test
  void ac15TheScoreIsCappedWhileTheMachineIsInError() {
    start();
    schedule("conveyorBelt", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, true);
    transfer.apply();
    assertEquals(67, health());

    machine("conveyorBelt").setState(MachineState.ERROR);
    monitoring.recomputeHealthScore();

    assertEquals(25, health());
  }

  @Test
  void severalAppliedSchedulesOnOneMachineGiveTheLatestLastAndTheEarliestDue() {
    start();
    schedule("highBay", "2026-03-01T00:00", 30, ScheduleRepeatUnit.DAYS, true);   // last 03-01, due 03-31
    schedule("highBay", "2026-03-10T06:00", 2, ScheduleRepeatUnit.WEEKS, true);   // last 03-10, due 03-24
    schedule("highBay", "2025-01-01T00:00", 1, ScheduleRepeatUnit.YEARS, true);   // last 2026-01-01, due 2027-01-01

    transfer.apply();

    assertEquals("2026-03-10", machine("highBay").getLastMaintenance());
    assertEquals("2026-03-24", machine("highBay").getMaintenanceDue());
  }

  @Test
  void aMachineWhoseAppliedSchedulesAllStartLaterNeverHadMaintenance() {
    start();
    schedule("sortingLine", "2026-04-01T08:00", 1, ScheduleRepeatUnit.WEEKS, true);
    schedule("sortingLine", "2026-03-20T08:00", 1, ScheduleRepeatUnit.WEEKS, true);

    transfer.apply();

    assertEquals("Never", machine("sortingLine").getLastMaintenance());
    assertEquals("2026-03-20", machine("sortingLine").getMaintenanceDue());
  }

  @Test
  void aSeriesWithNoOccurrenceAfterNowLeavesTheDueDateUnknown() {
    start();
    schedule("sortingLine", "2026-01-01T00:00", 1_000_000_000, ScheduleRepeatUnit.YEARS, true);

    transfer.apply();

    assertEquals("2026-01-01", machine("sortingLine").getLastMaintenance());
    assertEquals("Unknown", machine("sortingLine").getMaintenanceDue());
  }

  @Test
  void monthIntervalsKeepTheDayOfTheMonthAndClampToTheLastDay() {
    start();
    schedule("multiProcessing", "2025-11-30T00:00", 1, ScheduleRepeatUnit.MONTHS, true);

    transfer.apply();

    assertEquals("2026-02-28", machine("multiProcessing").getLastMaintenance(), "30 November + 3 months");
    assertEquals("2026-03-30", machine("multiProcessing").getMaintenanceDue());
  }

  @Test
  void aScheduleThatIsNotAppliedChangesNothing() {
    start();
    schedule("conveyorBelt", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, false);

    transfer.apply();

    assertEquals("Never", machine("conveyorBelt").getLastMaintenance());
    assertEquals("Unknown", machine("conveyorBelt").getMaintenanceDue());
    assertEquals(-1, health());
  }

  @Test
  void machinesWithoutAnAppliedScheduleKeepTheirValues() {
    start();
    machine("sortingLine").setLastMaintenance("2020-01-01");
    machine("sortingLine").setMaintenanceDue("2020-02-01");
    schedule("conveyorBelt", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, true);
    schedule("highBay", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, false);

    transfer.apply();

    assertEquals("2020-01-01", machine("sortingLine").getLastMaintenance());
    assertEquals("2020-02-01", machine("sortingLine").getMaintenanceDue());
    assertEquals("Never", machine("highBay").getLastMaintenance());
    assertEquals("2026-03-05", machine("conveyorBelt").getLastMaintenance());
  }

  @Test
  void unapplyingTheOnlyScheduleLeavesTheDatesAsTheyAre() {
    start();
    Schedule belt = schedule("conveyorBelt", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, true);
    transfer.apply();

    belt.setApplyToMonitoring(false);
    transfer.apply();

    assertEquals("2026-03-05", machine("conveyorBelt").getLastMaintenance());
    assertEquals("2026-04-04", machine("conveyorBelt").getMaintenanceDue());
  }

  @Test
  void aScheduleWithAnUnknownKeyOrABadStartIsSkippedAndTheOthersAreStillApplied() {
    start();
    schedule("noSuchMachine", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, true);
    schedule("highBay", "not a date", 30, ScheduleRepeatUnit.DAYS, true);
    schedule("conveyorBelt", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, true);

    transfer.apply();

    assertEquals("2026-03-05", machine("conveyorBelt").getLastMaintenance());
    assertEquals("Never", machine("highBay").getLastMaintenance());
    assertEquals(1, runs.get(), "the health score is recomputed once");
  }

  @Test
  void theHealthScoreIsRecomputedAfterEveryTransferEvenWithNothingToWrite() {
    start();

    transfer.apply();
    transfer.apply();

    assertEquals(2, runs.get());
    assertEquals(-1, health());
  }

  // ---- the triggers

  private static boolean save(Schedule schedule, boolean apply) {
    return new SaveSchedule(schedule.getGemId(), "s", "conveyorBelt", "2026-03-05", "00:00", 30, "minutes", 30, "days",
        apply, false).doAction().wasSuccessful();
  }

  @Test
  void everySaveRunsTheTransferAndTheDatesAppearAtOnce() {
    startWithCommands();
    Schedule belt = schedule("conveyorBelt", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, false);
    assertEquals(0, runs.get());

    assertTrue(save(belt, true));

    assertEquals(1, runs.get());
    assertEquals("2026-03-05", machine("conveyorBelt").getLastMaintenance());
    assertEquals(67, health());
    // a save without the flag runs it too: the machine keeps what it has
    assertTrue(save(belt, false));
    assertEquals(2, runs.get());
    assertEquals("2026-03-05", machine("conveyorBelt").getLastMaintenance());
  }

  @Test
  void aSaveThatFailsItsChecksRunsNoTransfer() {
    startWithCommands();
    Schedule belt = schedule("conveyorBelt", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, true);

    assertTrue(!new SaveSchedule(belt.getGemId(), " ", "conveyorBelt", "2026-03-05", "00:00", 30, "minutes", 30, "days",
        true, false).doAction().wasSuccessful());
    assertTrue(!new SaveSchedule(belt.getGemId() + 1000, "s", "conveyorBelt", "2026-03-05", "00:00", 30, "minutes", 30,
        "days", true, false).doAction().wasSuccessful());

    assertEquals(0, runs.get());
    assertEquals("Never", machine("conveyorBelt").getLastMaintenance());
  }

  @Test
  void aCreateWithoutTheFlagRunsNoTransferAndACreatedScheduleWithTheFlagDoes() {
    startWithCommands();

    assertTrue(new CreateSchedule("Belt check", "conveyorBelt", "2026-03-05", 30, "minutes", 30, "days")
        .doAction().wasSuccessful());
    assertEquals(0, runs.get(), "the create form never sets the flag (I-2)");
    assertEquals("Never", machine("conveyorBelt").getLastMaintenance());

    // the backend's create logic still honours a flag that is set
    Schedule applied = schedule("conveyorBelt", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, true);
    SchedulingCommandHandling.afterCreated(applied);
    assertEquals(1, runs.get());
    assertEquals("2026-03-05", machine("conveyorBelt").getLastMaintenance());
    SchedulingCommandHandling.afterCreated(schedule("highBay", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, false));
    assertEquals(1, runs.get(), "a created schedule without the flag runs nothing");
  }

  @Test
  void deletingRunsNoTransferAndTheNextOneDoesNotCountTheDeletedSchedule() {
    startWithCommands();
    Schedule belt = schedule("conveyorBelt", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, true);
    transfer.apply();
    assertEquals(1, runs.get());

    assertTrue(new DeleteSchedule(belt.getGemId()).doAction().wasSuccessful());

    assertEquals(1, runs.get(), "deleting triggers nothing at once");
    assertEquals("2026-03-05", machine("conveyorBelt").getLastMaintenance(), "the machine keeps its dates");
    // the next transfer has nothing for the machine, which therefore keeps them
    schedule("highBay", "2026-03-01T00:00", 30, ScheduleRepeatUnit.DAYS, true);
    transfer.apply();
    assertEquals("2026-03-05", machine("conveyorBelt").getLastMaintenance());
    assertEquals("2026-03-01", machine("highBay").getLastMaintenance());
  }

  @Test
  void withoutATransferASaveStillWorks() {
    start();
    SchedulingCommandHandling.install(true);
    Schedule belt = schedule("conveyorBelt", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, false);

    assertTrue(save(belt, true));

    assertEquals("Never", machine("conveyorBelt").getLastMaintenance());
  }

  @Test
  void aFailureInTheTransferDoesNotBreakTheSave() {
    startWithCommands();
    SchedulingCommandHandling.useTransfer(new MaintenanceTransfer(CLOCK, () -> {
      throw new IllegalStateException("boom");
    }));
    Schedule belt = schedule("conveyorBelt", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, false);

    assertTrue(save(belt, true));
    assertEquals(30, belt.getRepeatEvery());
  }

  // ---- the periodic run

  @Test
  void thePeriodicRunTransfersAfterOnePeriodWithoutASave() throws Exception {
    start();
    schedule("conveyorBelt", "2026-03-05T00:00", 30, ScheduleRepeatUnit.DAYS, true);
    try (DomainWriter writer = new DomainWriter()) {
      transfer.startPeriodic(writer, 200);

      assertEquals(0, runs.get(), "the first run is one period after the start");
      long until = System.currentTimeMillis() + 10_000;
      while (runs.get() < 2 && System.currentTimeMillis() < until) {
        Thread.sleep(20);
      }
      assertTrue(runs.get() >= 2, "it repeats");
    }
    assertEquals("2026-03-05", machine("conveyorBelt").getLastMaintenance());
    assertEquals(67, health());
  }

  @Test
  void theDefaultPeriodIsThirtyMinutes() {
    assertEquals(30 * 60 * 1000L, DtpsConstants.MAINTENANCE_APPLY_INTERVAL_MS);
  }
}
