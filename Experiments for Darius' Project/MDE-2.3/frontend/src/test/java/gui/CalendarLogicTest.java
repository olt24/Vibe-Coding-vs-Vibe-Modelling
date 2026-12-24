package gui;

import dtps.RepeatUnit;
import dtps.machines.MachineLine;
import gui.logic.CalendarMath;
import gui.logic.MonthView;
import gui.logic.Occurrences;
import gui.logic.ScheduleCsv;
import gui.logic.ScheduleInput;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.function.Consumer;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

class CalendarLogicTest {

  private static final double EVER = 1e12;

  /** All occurrences up to the horizon, written as date and time. */
  private static List<String> occurrences(String start, int every, RepeatUnit unit) {
    return Occurrences.within(start, every, unit, 0 - EVER, EVER).stream().map(CalendarLogicTest::written).toList();
  }

  private static String written(double stamp) {
    CalendarMath.Day day = CalendarMath.dayOf((int) Math.floor(stamp / 1440));
    return CalendarMath.formatDate(day.year, day.month, day.day) + "T" + CalendarMath.formatTime(stamp);
  }

  @Test
  void countsDaysAsTheJdkDoes() {
    for (LocalDate date = LocalDate.of(1899, 12, 25); date.getYear() < 2105; date = date.plusDays(1)) {
      int number = CalendarMath.dayNumber(date.getYear(), date.getMonthValue(), date.getDayOfMonth());
      assertEquals(date.toEpochDay(), number);
      CalendarMath.Day back = CalendarMath.dayOf(number);
      assertEquals(date, LocalDate.of(back.year, back.month, back.day));
      assertEquals(date.getDayOfWeek().getValue() - 1, CalendarMath.weekday(number));
    }
  }

  @Test
  void readsOnlyDatesThatExist() {
    assertEquals(29, CalendarMath.parseDate("2028-02-29").day);
    for (String text : new String[] {"", "2027-02-29", "2027-13-01", "2027-00-10", "2027-1-01", "abcd-01-01",
        "0000-01-01", "2027/01/01"}) {
      assertNull(CalendarMath.parseDate(text), text);
    }
  }

  @Test
  void repeatsByHoursDaysAndWeeks() {
    assertEquals(List.of("2027-03-31T22:00", "2027-04-01T03:00", "2027-04-01T08:00"),
        occurrences("2027-03-31T22:00", 5, RepeatUnit.HOURS).subList(0, 3));
    assertEquals(List.of("2027-12-30T08:15", "2028-01-02T08:15", "2028-01-05T08:15"),
        occurrences("2027-12-30T08:15", 3, RepeatUnit.DAYS).subList(0, 3));
    assertEquals(List.of("2028-02-22T00:00", "2028-03-07T00:00"),
        occurrences("2028-02-22T00:00", 2, RepeatUnit.WEEKS).subList(0, 2));
  }

  @Test
  void showsWeeklyOccurrencesForTwoYears() {
    List<String> weekly = occurrences("2026-12-03T00:00", 1, RepeatUnit.WEEKS);

    assertEquals(105, weekly.size());
    assertEquals("2026-12-03T00:00", weekly.get(0));
    assertEquals("2028-11-30T00:00", weekly.get(104));
  }

  @Test
  void includesTheEndOfTheHorizon() {
    List<String> daily = occurrences("2027-01-01T06:00", 1, RepeatUnit.DAYS);

    assertEquals("2029-01-01T06:00", daily.get(daily.size() - 1));
    assertEquals(List.of("2027-01-01T00:00", "2029-01-01T00:00"),
        occurrences("2027-01-01T00:00", 2, RepeatUnit.YEARS));
  }

  @Test
  void countsMonthsFromTheStartAndClampsToTheEndOfTheMonth() {
    assertEquals(List.of("2027-01-31T00:00", "2027-02-28T00:00", "2027-03-31T00:00", "2027-04-30T00:00",
        "2027-05-31T00:00"), occurrences("2027-01-31T00:00", 1, RepeatUnit.MONTHS).subList(0, 5));
    assertEquals(25, occurrences("2027-01-31T00:00", 1, RepeatUnit.MONTHS).size());
    assertEquals(List.of("2027-11-30T00:00", "2028-02-29T00:00", "2028-05-30T00:00"),
        occurrences("2027-11-30T00:00", 3, RepeatUnit.MONTHS).subList(0, 3));
  }

  @Test
  void clampsTheLeapDayInOtherYears() {
    assertEquals(List.of("2028-02-29T00:00", "2029-02-28T00:00", "2030-02-28T00:00"),
        occurrences("2028-02-29T00:00", 1, RepeatUnit.YEARS));
  }

  @Test
  void survivesHugeIntervals() {
    for (RepeatUnit unit : RepeatUnit.values()) {
      assertEquals(List.of("2027-01-01T00:00"), occurrences("2027-01-01T00:00", Integer.MAX_VALUE, unit), "" + unit);
    }
  }

  @Test
  void givesOnlyTheOccurrencesOfTheRange() {
    double day = CalendarMath.dayNumber(2027, 6, 15) * 1440.0;

    assertEquals(24, Occurrences.within("2027-01-01T00:00", 1, RepeatUnit.HOURS, day, day + 1439).size());
    assertEquals(0, Occurrences.within("2027-07-01T00:00", 1, RepeatUnit.HOURS, day, day + 1439).size());
    assertEquals(0, Occurrences.within("2024-01-01T00:00", 1, RepeatUnit.HOURS, day, day + 1439).size());
  }

  @Test
  void laysOutAMonthInWeeksFromMonday() {
    List<String> december = MonthView.days("2026-12");

    assertEquals(35, december.size());
    assertEquals(List.of("", "2026-12-01"), december.subList(0, 2));
    assertEquals(List.of("2026-12-31", "", "", ""), december.subList(31, 35));
    assertEquals("December 2026", MonthView.title("2026-12"));
    assertEquals("2027-01", MonthView.shifted("2026-12", 1));
    assertEquals("2025-12", MonthView.shifted("2026-01", -1));
    assertEquals("0001-01", MonthView.shifted("0001-01", -1));
    assertEquals("9999-12", MonthView.shifted("9999-12", 1));
  }

  private static String problemAfter(Consumer<ScheduleInput> change) {
    ScheduleInput input = new ScheduleInput();
    input.description = "d";
    input.machine = "highBay";
    input.startDate = "2027-01-01";
    input.duration = "30";
    input.interval = "1";
    change.accept(input);
    return input.problem();
  }

  @Test
  void requiresEveryField() {
    assertEquals("", problemAfter(i -> { }));
    assertEquals("Enter a description", problemAfter(i -> i.description = "  "));
    assertEquals("Choose a machine", problemAfter(i -> i.machine = ""));
    assertEquals("Enter a start date", problemAfter(i -> i.startDate = ""));
    for (String number : new String[] {"", "0", "-1", "1.5", "two", "2147483648"}) {
      assertEquals("Duration must be a positive whole number", problemAfter(i -> i.duration = number), number);
      assertEquals("Interval must be a positive whole number", problemAfter(i -> i.interval = number), number);
    }
    assertEquals("Choose a unit for the duration", problemAfter(i -> i.durationUnit = ""));
    assertEquals("Choose a unit for the interval", problemAfter(i -> i.intervalUnit = "MINUTES"));
  }

  @Test
  void readsTheDateOfTheEntryOfADateInput() {
    assertEquals("2027-01-01", ScheduleInput.dateOf("2027-01-01T00:00:00"));
    assertEquals("2027-01-01", ScheduleInput.dateOf("2027-01-01"));
    assertEquals("", ScheduleInput.dateOf(null));
    assertEquals("", problemAfter(i -> i.startDate = "2027-01-01T00:00:00"));
    assertEquals("Enter a start date", problemAfter(i -> i.startDate = "20270-01-01T00:00:00"));
  }

  private static String next(String start, int every, RepeatUnit unit, String now) {
    double stamp = Occurrences.next(start, every, unit, CalendarMath.minuteStamp(now));
    return stamp >= Occurrences.none() ? "none" : written(stamp);
  }

  @Test
  void findsTheNextOccurrenceFromNowWithoutAHorizon() {
    assertEquals("2027-05-01T08:00", next("2027-05-01T08:00", 1, RepeatUnit.DAYS, "2027-04-01T00:00"));
    assertEquals("2027-05-01T08:00", next("2027-05-01T08:00", 1, RepeatUnit.DAYS, "2027-05-01T08:00"));
    assertEquals("2027-05-02T08:00", next("2027-05-01T08:00", 1, RepeatUnit.DAYS, "2027-05-01T08:01"));
    assertEquals("2035-06-15T06:00", next("2020-01-01T06:00", 1, RepeatUnit.DAYS, "2035-06-14T07:00"));
    assertEquals("2027-03-17T00:00", next("2027-03-03T00:00", 2, RepeatUnit.WEEKS, "2027-03-04T00:00"));
    assertEquals("2030-02-28T10:00", next("2027-01-31T10:00", 1, RepeatUnit.MONTHS, "2030-02-01T00:00"));
    assertEquals("2030-03-31T10:00", next("2027-01-31T10:00", 1, RepeatUnit.MONTHS, "2030-02-28T10:01"));
    assertEquals("2032-02-29T00:00", next("2028-02-29T00:00", 4, RepeatUnit.YEARS, "2028-03-01T00:00"));
    for (RepeatUnit unit : RepeatUnit.values()) {
      assertEquals("none", next("2027-01-01T00:00", Integer.MAX_VALUE, unit, "2027-01-02T00:00"), "" + unit);
    }
  }

  @Test
  void readsTheTimeOfTheEntryOfATimeInput() {
    assertEquals("23:30", ScheduleInput.timeOf("1970-01-01T23:30:00"));
    assertEquals("08:05", ScheduleInput.timeOf("2027-01-01T08:05"));
    assertEquals("08:05", ScheduleInput.timeOf("08:05"));
    ScheduleInput input = new ScheduleInput();
    input.description = "d";
    input.machine = "highBay";
    input.startDate = "2027-01-01";
    input.duration = "1";
    input.interval = "1";
    for (String time : new String[] {"", "24:00", "7:30", "07:60", "later"}) {
      input.startTime = time;
      assertEquals("Enter a start time", input.editProblem(), time);
    }
    input.startTime = "2027-01-01T00:00";
    assertEquals("", input.editProblem());
  }

  @Test
  void knowsTheMachinesOfTheLine() {
    assertEquals(MachineLine.STATIONS.stream().map(MachineLine.Station::scheduleKey).toList(),
        ScheduleInput.machineKeys());
    assertEquals("MultiProcessingwithOven #1", MonthView.machineName("multiProcessing"));
  }

  @Test
  void quotesFieldsAndDoublesTheirQuotes() {
    assertEquals("\"plain\"", ScheduleCsv.quoted("plain"));
    assertEquals("\"say \"\"stop\"\", then go\"", ScheduleCsv.quoted("say \"stop\", then go"));
    assertEquals("\"\"", ScheduleCsv.quoted(""));
    assertEquals("machine,description,startTime,duration,durationUnit,repeatEvery,repeatUnit,exactTimeSpecified\n",
        ScheduleCsv.text(new ArrayList<>()));
  }
}
