/* (c) https://github.com/MontiCore/monticore */

package dtps;

import dtps.commands.CreateSchedule;
import dtps.commands.DeleteSchedule;
import dtps.commands.SaveSchedule;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The commands that save and delete a schedule by identifier (SRS SCH-4, SCH-5), run on the backend. */
class SaveDeleteScheduleTest extends DtpsMockTestSetup {

  SaveDeleteScheduleTest() {
    super(ClientSetup.of(1));
  }

  @AfterEach
  void removeHandler() {
    SchedulingCommandHandling.install(false);
  }

  private Schedule created(String description) {
    getBackend().activate();
    SchedulingCommandHandling.install(true);
    assertTrue(new CreateSchedule(description, "conveyorBelt", "2026-12-24", 30, "minutes", 1, "weeks")
        .doAction().wasSuccessful());
    return DtpsManager.getScheduleList().stream().filter(s -> s.getDescription().equals(description)).findFirst()
        .orElseThrow();
  }

  private static boolean save(Schedule schedule, String description, String date, String time, boolean apply,
                              boolean picked) {
    return new SaveSchedule(schedule.getGemId(), description, "highBay", date, time, 2, "hours", 3, "days", apply,
        picked).doAction().wasSuccessful();
  }

  @Test
  void aSaveChangesEveryField() {
    Schedule schedule = created("Belt check");

    assertTrue(save(schedule, " Renamed ", "2027-01-05", "08:30", true, false));

    assertEquals("Renamed", schedule.getDescription());
    assertEquals("highBay", schedule.getMachine());
    assertEquals("2027-01-05T08:30", schedule.getStartTime());
    assertEquals(2, schedule.getDuration());
    assertEquals(ScheduleDurationUnit.HOURS, schedule.getDurationUnit());
    assertEquals(3, schedule.getRepeatEvery());
    assertEquals(ScheduleRepeatUnit.DAYS, schedule.getRepeatUnit());
    assertTrue(schedule.isApplyToMonitoring());
  }

  @Test
  void aNewTimeOfDayConfirms() {
    Schedule schedule = created("Belt check");
    assertFalse(schedule.isExactTimeSpecified());

    assertTrue(save(schedule, "Belt check", "2026-12-24", "08:30", false, false));

    assertTrue(schedule.isExactTimeSpecified());
  }

  @Test
  void aDateOnlyChangeStaysUnconfirmed() {
    Schedule schedule = created("Belt check");

    assertTrue(save(schedule, "Belt check", "2027-02-01", "00:00", false, false));

    assertFalse(schedule.isExactTimeSpecified());
    assertEquals("2027-02-01T00:00", schedule.getStartTime());
  }

  @Test
  void theSameTimeEnteredAgainStaysUnconfirmed() {
    Schedule schedule = created("Belt check");

    assertTrue(save(schedule, "Belt check", "2026-12-24", "00:00", true, false));

    assertFalse(schedule.isExactTimeSpecified());
    assertTrue(schedule.isApplyToMonitoring());
  }

  @Test
  void aPickedTimeConfirmsEvenAtTheSameTimeOfDay() {
    Schedule schedule = created("Belt check");

    assertTrue(save(schedule, "Belt check", "2026-12-24", "00:00", false, true));

    assertTrue(schedule.isExactTimeSpecified());
  }

  @Test
  void aConfirmedScheduleNeverBecomesUnconfirmed() {
    Schedule schedule = created("Belt check");
    assertTrue(save(schedule, "Belt check", "2026-12-24", "08:30", false, false));

    assertTrue(save(schedule, "Belt check", "2026-12-25", "08:30", false, false));
    assertTrue(save(schedule, "Belt check", "2026-12-25", "00:00", false, false));

    assertTrue(schedule.isExactTimeSpecified());
  }

  @Test
  void anInvalidSaveChangesNothing() {
    Schedule schedule = created("Belt check");
    String start = schedule.getStartTime();

    assertFalse(save(schedule, "  ", "2027-01-05", "08:30", true, true));
    assertFalse(save(schedule, "x", "2027-02-30", "08:30", true, true));
    assertFalse(save(schedule, "x", "2027-01-05", "25:00", true, true));
    assertFalse(new SaveSchedule(schedule.getGemId(), "x", "highBay", "2027-01-05", "08:30", 0, "hours", 3, "days",
        true, true).doAction().wasSuccessful());
    assertFalse(new SaveSchedule(schedule.getGemId(), "x", "highBay", "2027-01-05", "08:30", 2, "years", 3, "days",
        true, true).doAction().wasSuccessful());

    assertEquals("Belt check", schedule.getDescription());
    assertEquals("conveyorBelt", schedule.getMachine());
    assertEquals(start, schedule.getStartTime());
    assertEquals(30, schedule.getDuration());
    assertEquals(ScheduleDurationUnit.MINUTES, schedule.getDurationUnit());
    assertFalse(schedule.isApplyToMonitoring());
    assertFalse(schedule.isExactTimeSpecified());
  }

  @Test
  void anUnknownIdentifierChangesNothing() {
    Schedule schedule = created("Belt check");
    long unknown = schedule.getGemId() + 1000;

    assertFalse(new SaveSchedule(unknown, "x", "highBay", "2027-01-05", "08:30", 2, "hours", 3, "days", true, true)
        .doAction().wasSuccessful());
    assertFalse(new DeleteSchedule(unknown).doAction().wasSuccessful());

    assertEquals(1, DtpsManager.getScheduleList().size());
    assertEquals("Belt check", schedule.getDescription());
    assertFalse(schedule.isExactTimeSpecified());
  }

  @Test
  void deletingByIdentifierLeavesTheOthers() {
    Schedule first = created("first");
    Schedule second = created("second");
    Schedule third = created("third");

    assertTrue(new DeleteSchedule(second.getGemId()).doAction().wasSuccessful());

    assertEquals(2, DtpsManager.getScheduleList().size());
    assertEquals(first.getGemId(), DtpsManager.getScheduleList().get(0).getGemId());
    assertEquals(third.getGemId(), DtpsManager.getScheduleList().get(1).getGemId());
    assertFalse(new DeleteSchedule(second.getGemId()).doAction().wasSuccessful());
  }

  @Test
  void withoutAHandlerNothingHappens() {
    Schedule schedule = created("Belt check");
    SchedulingCommandHandling.install(false);

    assertFalse(save(schedule, "x", "2027-01-05", "08:30", true, true));
    assertFalse(new DeleteSchedule(schedule.getGemId()).doAction().wasSuccessful());
    assertEquals(1, DtpsManager.getScheduleList().size());
  }
}
