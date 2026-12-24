/* (c) https://github.com/MontiCore/monticore */

package dtps;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The checks of a new schedule (SRS SCH-1) as plain Java. */
class ScheduleRulesTest {

  private static List<String> problems(String description, String machine, String date, int duration, String unit,
                                       int every, String repeat) {
    return ScheduleRules.problems(description, machine, date, duration, unit, every, repeat);
  }

  @Test
  void theSixMachinesAreThoseOfTable12InLineOrder() {
    assertEquals(List.of("sortingLine", "vacuumGripper1", "conveyorBelt", "vacuumGripper2", "multiProcessing",
        "highBay"), ScheduleRules.MACHINES);
  }

  @Test
  void aCompleteScheduleHasNoProblem() {
    assertEquals(List.of(), problems("Belt check", "conveyorBelt", "2026-12-24", 30, "minutes", 1, "weeks"));
  }

  @Test
  void eachProblemNamesItsField() {
    assertTrue(problems("", "conveyorBelt", "2026-12-24", 30, "minutes", 1, "weeks").get(0).contains("description"));
    assertTrue(problems("d", "x", "2026-12-24", 30, "minutes", 1, "weeks").get(0).contains("machine"));
    assertTrue(problems("d", "conveyorBelt", "2026-02-30", 30, "minutes", 1, "weeks").get(0).contains("start date"));
    assertTrue(problems("d", "conveyorBelt", "2026-12-24", 0, "minutes", 1, "weeks").get(0).contains("duration"));
    assertTrue(problems("d", "conveyorBelt", "2026-12-24", 30, "days", 1, "weeks").get(0).contains("duration unit"));
    assertTrue(problems("d", "conveyorBelt", "2026-12-24", 30, "minutes", 0, "weeks").get(0).contains("interval"));
    assertTrue(problems("d", "conveyorBelt", "2026-12-24", 30, "minutes", 1, "x").get(0).contains("interval unit"));
  }

  @Test
  void everyProblemIsReported() {
    assertEquals(7, problems(" ", "x", "", 0, "x", 0, "x").size());
  }

  @Test
  void realDatesAreRecognised() {
    assertTrue(ScheduleRules.isRealDate("2026-12-31"));
    assertTrue(ScheduleRules.isRealDate("2028-02-29"));
    assertTrue(ScheduleRules.isRealDate("2000-02-29"));
    assertFalse(ScheduleRules.isRealDate("2100-02-29"));
    assertFalse(ScheduleRules.isRealDate("2027-02-29"));
    assertFalse(ScheduleRules.isRealDate("2026-04-31"));
    assertFalse(ScheduleRules.isRealDate("2026-00-10"));
    assertFalse(ScheduleRules.isRealDate("2026-12-00"));
    assertFalse(ScheduleRules.isRealDate("2026/12/24"));
    assertFalse(ScheduleRules.isRealDate("26-12-24"));
    assertFalse(ScheduleRules.isRealDate("2026-12-2x"));
    assertFalse(ScheduleRules.isRealDate(""));
    assertFalse(ScheduleRules.isRealDate(null));
  }

  @Test
  void aSavedScheduleAlsoNeedsARealTimeOfDay() {
    assertEquals(List.of(),
        ScheduleRules.problems("d", "conveyorBelt", "2026-12-24", "08:30", 30, "minutes", 1, "weeks"));
    for (String bad : new String[] {"25:00", "08:60", "8:30", "0830", "", "ab:cd", "08:30:00", "-1:00"}) {
      List<String> problems =
          ScheduleRules.problems("d", "conveyorBelt", "2026-12-24", bad, 30, "minutes", 1, "weeks");
      assertEquals(1, problems.size(), bad);
      assertTrue(problems.get(0).contains("time of day"), bad);
    }
    assertEquals(1,
        ScheduleRules.problems("d", "conveyorBelt", "2026-12-24", null, 30, "minutes", 1, "weeks").size());
  }

  @Test
  void timesOfDayRunFrom0000To2359() {
    assertTrue(ScheduleRules.isTimeOfDay("00:00"));
    assertTrue(ScheduleRules.isTimeOfDay("23:59"));
    assertFalse(ScheduleRules.isTimeOfDay("24:00"));
  }

  @Test
  void theConfirmationRuleHasThreeWaysToConfirm() {
    assertTrue(ScheduleRules.confirmed(false, "00:00", "08:30", false));
    assertFalse(ScheduleRules.confirmed(false, "00:00", "00:00", false));
    assertTrue(ScheduleRules.confirmed(false, "00:00", "00:00", true));
    assertTrue(ScheduleRules.confirmed(false, "08:30", "00:00", false));
    assertTrue(ScheduleRules.confirmed(true, "08:30", "08:30", false));
    assertTrue(ScheduleRules.confirmed(true, "08:30", "09:00", false));
  }
}
