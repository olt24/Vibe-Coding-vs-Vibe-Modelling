/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.ScheduleRules;
import org.junit.jupiter.api.Test;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The check of the create form (SRS SCH-1), with the same values as the backend's rules. */
class ScheduleFormTest {

  private static List<String> problems(String description, String machine, String date, String duration, String unit,
                                       String every, String repeat) {
    return ScheduleForm.problems(description, machine, date, duration, unit, every, repeat);
  }

  @Test
  void theKeysAndUnitsAreThoseOfTheBackend() {
    assertEquals(ScheduleRules.MACHINES, Arrays.asList(ScheduleForm.MACHINE_KEYS));
    assertEquals(ScheduleRules.DURATION_UNITS, ScheduleForm.durationUnitTexts());
    assertEquals(ScheduleRules.REPEAT_UNITS, ScheduleForm.repeatUnitTexts());
    assertEquals(6, ScheduleForm.MACHINE_NAMES.length);
  }

  @Test
  void theMachinesHaveTheirDisplayNamesInLineOrder() {
    assertEquals("SortingLine #1", ScheduleForm.machineName("sortingLine"));
    assertEquals("VacuumGripper #1", ScheduleForm.machineName("vacuumGripper1"));
    assertEquals("ConveyorBelt #1", ScheduleForm.machineName("conveyorBelt"));
    assertEquals("VacuumGripper #2", ScheduleForm.machineName("vacuumGripper2"));
    assertEquals("MultiProcessingwithOven #1", ScheduleForm.machineName("multiProcessing"));
    assertEquals("HighBay #1", ScheduleForm.machineName("highBay"));
    assertEquals("other", ScheduleForm.machineName("other"));
    assertEquals("", ScheduleForm.machineName(null));
  }

  @Test
  void aCompleteFormHasNoProblem() {
    assertEquals(List.of(), problems("Belt check", "conveyorBelt", "2026-12-24", "30", "minutes", "1", "weeks"));
    assertEquals(List.of(), problems(" x ", "highBay", "2028-02-29", " 2 ", "hours", " 12 ", "years"));
  }

  @Test
  void aBlankDescriptionIsRefused() {
    for (String description : new String[] {"", "   ", null}) {
      List<String> problems = problems(description, "highBay", "2026-12-24", "1", "hours", "1", "days");
      assertEquals(1, problems.size());
      assertTrue(problems.get(0).contains("description"));
    }
  }

  @Test
  void aMachineThatIsNotChosenIsRefused() {
    for (String machine : new String[] {"", null, "nowhere", "vacuumGripper-1", "SortingLine #1"}) {
      List<String> problems = problems("d", machine, "2026-12-24", "1", "hours", "1", "days");
      assertEquals(1, problems.size(), "" + machine);
      assertTrue(problems.get(0).contains("machine"));
    }
  }

  @Test
  void aStartDateMustBeRealAndWritten() {
    for (String date : new String[] {"", null, "2026-02-31", "2027-02-29", "2026-13-01", "24.12.2026", "2026-1-5",
        "tomorrow"}) {
      List<String> problems = problems("d", "highBay", date, "1", "hours", "1", "days");
      assertEquals(1, problems.size(), "" + date);
      assertTrue(problems.get(0).contains("start date"));
    }
    assertEquals(List.of(), problems("d", "highBay", "2028-02-29", "1", "hours", "1", "days"));
  }

  @Test
  void aDateInputHandsOverADateWithATimeWhichTheFormReducesToTheDate() {
    assertEquals("2026-12-10", ScheduleForm.dateOf("2026-12-10T00:00:00"));
    assertEquals("2026-12-10", ScheduleForm.dateOf("2026-12-10"));
    assertEquals("x", ScheduleForm.dateOf("x"));
    assertEquals(null, ScheduleForm.dateOf(null));
    assertEquals(List.of(), problems("d", "highBay", "2026-12-10T00:00:00", "1", "hours", "1", "days"));
    assertEquals(1, problems("d", "highBay", "2026-02-31T00:00:00", "1", "hours", "1", "days").size());
  }

  @Test
  void aDurationAndAnIntervalAreAPositiveWholeNumber() {
    for (String number : new String[] {"", null, "0", "-1", "1.5", "1,5", "two", " ", "+3", "1e3", "99999999999"}) {
      List<String> duration = problems("d", "highBay", "2026-12-24", number, "hours", "1", "days");
      assertEquals(1, duration.size(), "duration " + number);
      assertTrue(duration.get(0).contains("duration"));
      List<String> interval = problems("d", "highBay", "2026-12-24", "1", "hours", number, "days");
      assertEquals(1, interval.size(), "interval " + number);
      assertTrue(interval.get(0).contains("interval"));
    }
  }

  @Test
  void aUnitMustBeAnAllowedOne() {
    for (String unit : new String[] {"", null, "days", "years", "Minutes"}) {
      assertTrue(problems("d", "highBay", "2026-12-24", "1", unit, "1", "days").get(0).contains("duration unit"),
          "" + unit);
    }
    for (String unit : new String[] {"", null, "minutes", "decades", "Days"}) {
      assertTrue(problems("d", "highBay", "2026-12-24", "1", "hours", "1", unit).get(0).contains("interval unit"),
          "" + unit);
    }
    for (String unit : ScheduleForm.REPEAT_UNITS) {
      assertFalse(problems("d", "highBay", "2026-12-24", "1", "hours", "1", unit).size() > 0, unit);
    }
  }

  @Test
  void everyProblemIsNamed() {
    assertEquals(7, problems("", "", "", "", "", "", "").size());
  }

  // ---- saving: the time of day

  @Test
  void aTimeInputIsReducedToHoursAndMinutes() {
    assertEquals("08:30", ScheduleForm.timeOf("08:30"));
    assertEquals("08:30", ScheduleForm.timeOf("08:30:00"));
    assertEquals("08:30", ScheduleForm.timeOf("1970-01-01T08:30:00"));
    assertEquals("08:30", ScheduleForm.timeOf("T08:30"));
    assertEquals("25:00", ScheduleForm.timeOf("25:00"));
    assertEquals("", ScheduleForm.timeOf(""));
    assertEquals(null, ScheduleForm.timeOf(null));
  }

  @Test
  void aStoredStartIsSplitIntoDateAndTime() {
    assertEquals("2026-12-24", ScheduleForm.dateOfStart("2026-12-24T08:30"));
    assertEquals("08:30", ScheduleForm.timeOfStart("2026-12-24T08:30"));
    assertEquals("", ScheduleForm.dateOfStart(null));
    assertEquals("", ScheduleForm.timeOfStart("2026-12-24"));
  }

  @Test
  void theTimesOfDayAreTheSameAsTheBackends() {
    for (String time : new String[] {"00:00", "23:59", "12:05", "24:00", "08:60", "8:30", "0830", "", "ab:cd",
        "08:30:00", null}) {
      assertEquals(ScheduleRules.isTimeOfDay(time), ScheduleForm.isTimeOfDay(time), "" + time);
    }
  }

  @Test
  void aSaveNeedsARealTimeOfDayBesidesTheChecksOfACreate() {
    assertEquals(List.of(), ScheduleForm.saveProblems("d", "highBay", "2026-12-24", "08:30", "1", "hours", "1", "days"));
    assertEquals(List.of(), ScheduleForm.saveProblems("d", "highBay", "2026-12-24T00:00:00", "08:30:00", "1", "hours", "1",
        "days"));
    List<String> bad = ScheduleForm.saveProblems("d", "highBay", "2026-12-24", "25:00", "1", "hours", "1", "days");
    assertEquals(1, bad.size());
    assertTrue(bad.get(0).contains("time of day"));
    assertEquals(8, ScheduleForm.saveProblems("", "", "", "", "", "", "", "").size());
  }
}
