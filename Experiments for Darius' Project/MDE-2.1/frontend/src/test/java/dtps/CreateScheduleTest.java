/* (c) https://github.com/MontiCore/monticore */

package dtps;

import dtps.commands.CreateSchedule;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The command that creates a schedule (SRS SCH-1), run on the backend and read on a client. */
class CreateScheduleTest extends DtpsMockTestSetup {

  CreateScheduleTest() {
    super(ClientSetup.of(1));
  }

  private void backendWithHandler() {
    getBackend().activate();
    SchedulingCommandHandling.install(true);
  }

  @AfterEach
  void removeHandler() {
    SchedulingCommandHandling.install(false);
  }

  private static boolean create(String description, String machine, String date, int duration, String durationUnit,
                                int every, String repeatUnit) {
    return new CreateSchedule(description, machine, date, duration, durationUnit, every, repeatUnit).doAction()
        .wasSuccessful();
  }

  private static int count() {
    return DtpsManager.getScheduleList().size();
  }

  @Test
  void aScheduleStartsAt0000UnconfirmedAndNotAppliedToMonitoring() {
    backendWithHandler();

    assertTrue(create("Belt check", "conveyorBelt", "2026-12-24", 30, "minutes", 1, "weeks"));

    assertEquals(1, count());
    Schedule schedule = DtpsManager.getScheduleList().get(0);
    assertEquals("Belt check", schedule.getDescription());
    assertEquals("conveyorBelt", schedule.getMachine());
    assertEquals("2026-12-24T00:00", schedule.getStartTime());
    assertEquals(30, schedule.getDuration());
    assertEquals(ScheduleDurationUnit.MINUTES, schedule.getDurationUnit());
    assertEquals(1, schedule.getRepeatEvery());
    assertEquals(ScheduleRepeatUnit.WEEKS, schedule.getRepeatUnit());
    assertFalse(schedule.isExactTimeSpecified());
    assertFalse(schedule.isApplyToMonitoring());
  }

  @Test
  void aClientReadsTheScheduleAndSeveralKeepTheirOrder() {
    backendWithHandler();
    create("first", "sortingLine", "2026-01-31", 2, "hours", 6, "hours");
    create("second", "highBay", "2026-02-01", 1, "hours", 2, "years");
    create("third", "vacuumGripper2", "2026-03-01", 45, "minutes", 3, "days");

    getClients(0).activate();
    List<Schedule> schedules = DtpsManager.getScheduleList();
    assertEquals(3, schedules.size());
    assertEquals(List.of("first", "second", "third"),
        schedules.stream().map(Schedule::getDescription).toList());
    assertEquals(ScheduleRepeatUnit.YEARS, schedules.get(1).getRepeatUnit());
    assertEquals(ScheduleDurationUnit.HOURS, schedules.get(1).getDurationUnit());
  }

  @Test
  void everyMachineKeyAndEveryUnitIsAccepted() {
    backendWithHandler();
    for (String machine : ScheduleRules.MACHINES) {
      assertTrue(create("d", machine, "2026-05-05", 1, "hours", 1, "days"), machine);
    }
    for (String unit : ScheduleRules.DURATION_UNITS) {
      assertTrue(create("d", "highBay", "2026-05-05", 1, unit, 1, "days"), unit);
    }
    for (String unit : ScheduleRules.REPEAT_UNITS) {
      assertTrue(create("d", "highBay", "2026-05-05", 1, "hours", 1, unit), unit);
    }
    assertEquals(6 + 2 + 5, count());
  }

  @Test
  void aLeapDayIsARealDateOnlyInALeapYear() {
    backendWithHandler();
    assertTrue(create("d", "highBay", "2028-02-29", 1, "hours", 1, "years"));
    assertFalse(create("d", "highBay", "2027-02-29", 1, "hours", 1, "years"));
    assertEquals(1, count());
  }

  @Test
  void everyInvalidInputCreatesNothing() {
    backendWithHandler();
    boolean[] created = {
        create("", "conveyorBelt", "2026-12-24", 30, "minutes", 1, "weeks"),
        create("   ", "conveyorBelt", "2026-12-24", 30, "minutes", 1, "weeks"),
        create(null, "conveyorBelt", "2026-12-24", 30, "minutes", 1, "weeks"),
        create("d", "nowhere", "2026-12-24", 30, "minutes", 1, "weeks"),
        create("d", "vacuumGripper-1", "2026-12-24", 30, "minutes", 1, "weeks"),
        create("d", null, "2026-12-24", 30, "minutes", 1, "weeks"),
        create("d", "conveyorBelt", "", 30, "minutes", 1, "weeks"),
        create("d", "conveyorBelt", null, 30, "minutes", 1, "weeks"),
        create("d", "conveyorBelt", "2026-02-31", 30, "minutes", 1, "weeks"),
        create("d", "conveyorBelt", "2026-13-01", 30, "minutes", 1, "weeks"),
        create("d", "conveyorBelt", "24.12.2026", 30, "minutes", 1, "weeks"),
        create("d", "conveyorBelt", "2026-1-5", 30, "minutes", 1, "weeks"),
        create("d", "conveyorBelt", "2026-12-24", 0, "minutes", 1, "weeks"),
        create("d", "conveyorBelt", "2026-12-24", -5, "minutes", 1, "weeks"),
        create("d", "conveyorBelt", "2026-12-24", 30, "minutes", 0, "weeks"),
        create("d", "conveyorBelt", "2026-12-24", 30, "minutes", -1, "weeks"),
        create("d", "conveyorBelt", "2026-12-24", 30, "years", 1, "weeks"),
        create("d", "conveyorBelt", "2026-12-24", 30, "days", 1, "weeks"),
        create("d", "conveyorBelt", "2026-12-24", 30, null, 1, "weeks"),
        create("d", "conveyorBelt", "2026-12-24", 30, "minutes", 1, "minutes"),
        create("d", "conveyorBelt", "2026-12-24", 30, "minutes", 1, "fortnights"),
        create("d", "conveyorBelt", "2026-12-24", 30, "minutes", 1, "Weeks"),
        create("d", "conveyorBelt", "2026-12-24", 30, "minutes", 1, null),
    };
    for (int i = 0; i < created.length; i++) {
      assertFalse(created[i], "case " + i);
    }
    assertEquals(0, count());
  }

  @Test
  void withoutAHandlerNothingIsCreated() {
    getBackend().activate();
    SchedulingCommandHandling.install(false);

    assertFalse(create("d", "conveyorBelt", "2026-12-24", 30, "minutes", 1, "weeks"));
    assertEquals(0, count());
  }
}
