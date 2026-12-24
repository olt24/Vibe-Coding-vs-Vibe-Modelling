/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.DtpsManager;
import dtps.Schedule;
import dtps.ScheduleDurationUnit;
import dtps.ScheduleRepeatUnit;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The CSV text (SRS SCH-7, AC-13) and the calendar's days and occurrences (SCH-2). */
class ScheduleCalendarCsvTest extends DtpsMockTestSetup {

  ScheduleCalendarCsvTest() {
    super(ClientSetup.of(0));
  }

  private static Schedule schedule(String description, String machine, String start, int duration,
                                   ScheduleDurationUnit durationUnit, int every, ScheduleRepeatUnit repeatUnit,
                                   boolean confirmed) {
    return DtpsManager.scheduleBuilder().description(description).machine(machine).duration(duration)
        .durationUnit(durationUnit).repeatEvery(every).repeatUnit(repeatUnit).startTime(start)
        .exactTimeSpecified(confirmed).applyToMonitoring(false).build().orElseThrow();
  }

  private static Schedule beltCheck(String day) {
    return schedule("Belt check", "conveyorBelt", day + "T00:00", 30, ScheduleDurationUnit.MINUTES, 1,
        ScheduleRepeatUnit.WEEKS, false);
  }

  // ---- the CSV

  @Test
  void ac13TheRowOfTheBeltCheck() {
    List<Schedule> schedules = List.of(beltCheck("2026-12-24"));

    assertEquals("\"conveyorBelt\",\"Belt check\",\"2026-12-24T00:00\",\"30\",\"minutes\",\"1\",\"weeks\",\"false\"",
        ScheduleCsv.line(schedules.get(0)));
    assertEquals("machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified\n"
        + "\"conveyorBelt\",\"Belt check\",\"2026-12-24T00:00\",\"30\",\"minutes\",\"1\",\"weeks\",\"false\"\n",
        ScheduleCsv.text(schedules));
  }

  @Test
  void withoutSchedulesTheFileHoldsOnlyTheHeader() {
    assertEquals(ScheduleCsv.HEADER + "\n", ScheduleCsv.text(new ArrayList<>()));
    assertEquals(ScheduleCsv.HEADER + "\n", ScheduleCsv.text(null));
    assertEquals("schedules.csv", ScheduleCsv.FILE_NAME);
  }

  @Test
  void quotesInAFieldAreDoubledAndCommasAndLineBreaksStayInside() {
    assertEquals("\"say \"\"hi\"\", ok\"", ScheduleCsv.quoted("say \"hi\", ok"));
    assertEquals("\"\"", ScheduleCsv.quoted(""));
    assertEquals("\"\"", ScheduleCsv.quoted(null));
    assertEquals("\"a\nb\"", ScheduleCsv.quoted("a\nb"));
    assertEquals("\"\"\"\"", ScheduleCsv.quoted("\""));
  }

  @Test
  void everyUnitIsALowerCaseWordAndAConfirmedScheduleSaysTrue() {
    String hourly = ScheduleCsv.line(schedule("h", "highBay", "2026-01-01T09:30", 2, ScheduleDurationUnit.HOURS, 6,
        ScheduleRepeatUnit.HOURS, true));
    assertEquals("\"highBay\",\"h\",\"2026-01-01T09:30\",\"2\",\"hours\",\"6\",\"hours\",\"true\"", hourly);
    String[] units = {"hours", "days", "weeks", "months", "years"};
    ScheduleRepeatUnit[] repeat = ScheduleRepeatUnit.values();
    for (int i = 0; i < repeat.length; i++) {
      String line = ScheduleCsv.line(schedule("x", "sortingLine", "2026-01-01T00:00", 1, ScheduleDurationUnit.MINUTES,
          3, repeat[i], false));
      assertTrue(line.contains("\"3\",\"" + units[i] + "\",\"false\""), line);
    }
  }

  @Test
  void theLinesFollowTheOrderOfTheirCreation() {
    Schedule first = schedule("first", "highBay", "2026-01-01T00:00", 1, ScheduleDurationUnit.HOURS, 1,
        ScheduleRepeatUnit.DAYS, false);
    Schedule second = schedule("second", "highBay", "2026-01-01T00:00", 1, ScheduleDurationUnit.HOURS, 1,
        ScheduleRepeatUnit.DAYS, false);
    Schedule third = schedule("third", "highBay", "2026-01-01T00:00", 1, ScheduleDurationUnit.HOURS, 1,
        ScheduleRepeatUnit.DAYS, false);

    String[] lines = ScheduleCsv.text(List.of(third, first, second)).split("\n");

    assertEquals(4, lines.length);
    assertTrue(lines[1].contains("\"first\""));
    assertTrue(lines[2].contains("\"second\""));
    assertTrue(lines[3].contains("\"third\""));
  }

  // ---- the calendar

  @Test
  void theMonthCoversWholeWeeksFromMonday() {
    List<String> december = ScheduleCalendar.days(2026, 12);
    assertEquals(35, december.size());
    assertEquals("2026-11-30", december.get(0));
    assertEquals("2027-01-03", december.get(34));

    assertEquals(28, ScheduleCalendar.days(2027, 2).size(), "a February that starts on a Monday: four rows");
    assertEquals("2027-02-01", ScheduleCalendar.days(2027, 2).get(0));
    assertEquals(42, ScheduleCalendar.days(2026, 8).size(), "six rows");
    assertEquals("2026-07-27", ScheduleCalendar.days(2026, 8).get(0));
    assertEquals(List.of(), ScheduleCalendar.days(2026, 13));
  }

  @Test
  void theMonthMovesAcrossYearEnds() {
    assertEquals("[2027, 1]", java.util.Arrays.toString(ScheduleCalendar.next(2026, 12)));
    assertEquals("[2026, 12]", java.util.Arrays.toString(ScheduleCalendar.previous(2027, 1)));
    assertEquals("[2026, 7]", java.util.Arrays.toString(ScheduleCalendar.next(2026, 6)));
    assertEquals("[2026, 5]", java.util.Arrays.toString(ScheduleCalendar.previous(2026, 6)));
    assertEquals("December 2026", ScheduleCalendar.monthTitle(2026, 12));
    assertEquals("January 2027", ScheduleCalendar.monthTitle(2027, 1));
    assertEquals("24", ScheduleCalendar.dayNumber("2026-12-24"));
    assertEquals("", ScheduleCalendar.dayNumber("x"));
    assertEquals(7, ScheduleCalendar.weekdayTexts().size());
  }

  @Test
  void ac13TheBeltCheckAppearsOnDAndEveryWeekAfterWithTheWarningMark() {
    List<Schedule> schedules = List.of(beltCheck("2026-12-24"));
    String label = ScheduleCalendar.WARNING_MARK + "00:00 Belt check (ConveyorBelt #1)";

    assertEquals(List.of(label), ScheduleCalendar.entries(schedules, "2026-12-24", "conveyorBelt"));
    assertEquals(List.of(), ScheduleCalendar.entries(schedules, "2026-12-25", "conveyorBelt"));
    assertEquals(List.of(label), ScheduleCalendar.entries(schedules, "2026-12-31", "conveyorBelt"));
    assertEquals(List.of(label), ScheduleCalendar.entries(schedules, "2027-01-07", "conveyorBelt"));
    assertEquals(List.of(), ScheduleCalendar.entries(schedules, "2026-12-17", "conveyorBelt"), "before the start");
    assertEquals(List.of(), ScheduleCalendar.entries(schedules, "2028-12-28", "conveyorBelt"), "after the horizon");
    assertEquals(List.of(), ScheduleCalendar.entries(schedules, "2026-12-24", "highBay"), "another machine");
  }

  @Test
  void aConfirmedScheduleHasNoMarkAndTheDayIsOrderedByTime() {
    List<Schedule> schedules = List.of(
        schedule("late", "highBay", "2026-12-24T22:00", 1, ScheduleDurationUnit.HOURS, 1, ScheduleRepeatUnit.DAYS, true),
        schedule("early", "highBay", "2026-12-24T07:30", 1, ScheduleDurationUnit.HOURS, 1, ScheduleRepeatUnit.DAYS, false),
        schedule("same time b", "highBay", "2026-12-24T12:00", 1, ScheduleDurationUnit.HOURS, 1, ScheduleRepeatUnit.DAYS, true),
        schedule("same time a", "highBay", "2026-12-24T12:00", 1, ScheduleDurationUnit.HOURS, 1, ScheduleRepeatUnit.DAYS, true));

    assertEquals(List.of(ScheduleCalendar.WARNING_MARK + "07:30 early (HighBay #1)",
        "12:00 same time a (HighBay #1)", "12:00 same time b (HighBay #1)", "22:00 late (HighBay #1)"),
        ScheduleCalendar.entries(schedules, "2026-12-24", "highBay"));
  }

  @Test
  void anHourlyScheduleHas24EntriesOnADay() {
    List<Schedule> schedules = List.of(schedule("h", "sortingLine", "2026-01-01T00:00", 10,
        ScheduleDurationUnit.MINUTES, 1, ScheduleRepeatUnit.HOURS, false));
    assertEquals(24, ScheduleCalendar.entries(schedules, "2026-06-10", "sortingLine").size());
  }

  @Test
  void noSchedulesOrAnUnknownDayGiveNoEntries() {
    assertEquals(List.of(), ScheduleCalendar.entries(null, "2026-12-24", "highBay"));
    assertEquals(List.of(), ScheduleCalendar.entries(new ArrayList<>(), "2026-12-24", "highBay"));
    assertEquals(List.of(), ScheduleCalendar.entries(List.of(beltCheck("2026-12-24")), "nonsense", "conveyorBelt"));
  }

  @Test
  void theUnitsOfAScheduleAreWrittenOut() {
    Schedule schedule = beltCheck("2026-12-24");
    assertEquals("weeks", ScheduleCalendar.unitText(schedule));
    assertEquals("minutes", ScheduleCalendar.durationUnitText(schedule));
    assertTrue(ScheduleCalendar.sameTexts(List.of("a", "b"), List.of("a", "b")));
    assertEquals(false, ScheduleCalendar.sameTexts(List.of("a", "b"), List.of("a", "c")));
  }
}
