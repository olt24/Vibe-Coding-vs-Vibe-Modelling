/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class ScheduleRulesTest {

  private static String problem(String description, String machine, String date, String duration, String every) {
    return ScheduleForm.problem(description, machine, date, duration, "MINUTES", every, "WEEKS");
  }

  @Test
  void everyFieldIsRequiredAndTheNumbersArePositive() {
    assertEquals("", problem("Belt check", "conveyorBelt", "2026-12-05", "30", "1"));
    for (String blank : new String[] {null, "", "  "}) {
      assertEquals("Enter a description.", problem(blank, "conveyorBelt", "2026-12-05", "30", "1"));
    }
    assertEquals("Choose a machine.", problem("x", "", "2026-12-05", "30", "1"));
    assertEquals("Choose a machine.", problem("x", "vacuumGripper-1", "2026-12-05", "30", "1"));
    assertEquals("Enter a start date.", problem("x", "highBay", "", "30", "1"));
    assertEquals("Enter a start date.", problem("x", "highBay", "2027-02-30", "30", "1"));
    for (String wrong : new String[] {"", "0", "-1", "1.5", "x"}) {
      assertEquals("Duration must be a whole number of 1 or more.", problem("x", "highBay", "2026-12-05", wrong, "1"));
      assertEquals("Interval must be a whole number of 1 or more.", problem("x", "highBay", "2026-12-05", "1", wrong));
    }
    assertEquals("Choose the unit of the duration.",
        ScheduleForm.problem("x", "highBay", "2026-12-05", "1", "", "1", "WEEKS"));
    assertEquals("Choose the unit of the interval.",
        ScheduleForm.problem("x", "highBay", "2026-12-05", "1", "HOURS", "1", "MINUTES"));
  }

  @Test
  void takesTheDateOfWhatTheDateInputHandsOver() {
    assertEquals("2026-12-05", ScheduleForm.dateOfEntry("2026-12-05T00:00:00"));
    assertEquals("2026-12-05", ScheduleForm.dateOfEntry("2026-12-05"));
    assertEquals("", ScheduleForm.dateOfEntry(""));
    assertEquals("", problem("x", "highBay", "2026-12-05T00:00:00", "1", "1"));
    assertEquals("Enter a start date.", problem("x", "highBay", "2027-02-30T00:00:00", "1", "1"));
  }

  @Test
  void theEditorAlsoAsksForATimeOfDay() {
    assertEquals("23:30", ScheduleForm.timeOfEntry("1970-01-01T23:30:00"));
    assertEquals("23:30", ScheduleForm.timeOfEntry("23:30"));
    assertEquals("23:30", ScheduleForm.timeOfEntry("23:30:00"));
    for (String wrong : new String[] {null, "", "24:00", "12:60", "1:00", "noon"}) {
      assertEquals("Enter a start time.", ScheduleForm.editProblem("x", "highBay", "2026-12-05", wrong, "1",
          "HOURS", "1", "DAYS"), "" + wrong);
    }
    assertEquals("", ScheduleForm.editProblem("x", "highBay", "2026-12-05T00:00:00", "1970-01-01T00:00:00", "1",
        "HOURS", "1", "DAYS"));
    assertEquals("Enter a description.", ScheduleForm.editProblem(" ", "highBay", "2026-12-05", "", "1", "HOURS",
        "1", "DAYS"));
  }

  @Test
  void quotesEveryFieldAndDoublesQuotes() {
    assertEquals("\"plain\"", ScheduleCsv.quoted("plain"));
    assertEquals("\"\"", ScheduleCsv.quoted(""));
    assertEquals("\"say \"\"stop\"\", then; go\"", ScheduleCsv.quoted("say \"stop\", then; go"));
    assertEquals("\"two\nlines ü\"", ScheduleCsv.quoted("two\nlines ü"));
    assertEquals("\"conveyorBelt\",\"Belt check\",\"2026-12-05T00:00\",\"30\",\"minutes\",\"1\",\"weeks\",\"false\"",
        ScheduleCsv.row("conveyorBelt", "Belt check", "2026-12-05T00:00", "30", "minutes", "1", "weeks", "false"));
    assertEquals(ScheduleCsv.HEADER + "\n", ScheduleCsv.text(null));
  }
}
