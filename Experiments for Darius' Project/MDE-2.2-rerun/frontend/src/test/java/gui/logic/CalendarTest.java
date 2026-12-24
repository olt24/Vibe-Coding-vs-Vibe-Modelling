/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import dtps.RepeatUnit;
import org.junit.jupiter.api.Test;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

class CalendarTest {

  /** All occurrences up to the horizon, as {@code yyyy-MM-dd HH:mm}. */
  private static List<String> all(String start, int every, RepeatUnit unit) {
    double from = CalendarDates.moment(start);
    List<String> found = new ArrayList<>();
    for (Double at : CalendarDates.occurrences(from, every, unit, from, 1.0e14)) {
      found.add(CalendarDates.dateOf((int) Math.floor(at / CalendarDates.MINUTES_PER_DAY)) + " "
          + CalendarDates.timeOf(at));
    }
    return found;
  }

  @Test
  void dayNumbersAgreeWithTheCalendarOfJava() {
    for (LocalDate date = LocalDate.of(1896, 1, 1); date.getYear() < 2110; date = date.plusDays(1)) {
      int number = CalendarDates.dayNumber(date.getYear(), date.getMonthValue(), date.getDayOfMonth());
      assertEquals(date.toEpochDay(), number);
      assertEquals(date.toString(), CalendarDates.dateOf(number));
      assertEquals(number, CalendarDates.parseDay(date.toString()));
    }
  }

  @Test
  void readsOnlyDatesThatExist() {
    for (String wrong : new String[] {null, "", "2027-02-29", "2027-13-01", "2027-00-10", "2027-01-00",
        "2027-1-1", "20027-01-01", "0000-01-01", "2027/01/01", "abcd-ef-gh"}) {
      assertNull(CalendarDates.parseDay(wrong), "" + wrong);
    }
  }

  @Test
  void aWeeklyScheduleOccurs105TimesWithinTwoYears() {
    List<String> weekly = all("2026-12-05T00:00", 1, RepeatUnit.WEEKS);
    assertEquals(105, weekly.size());
    assertEquals("2026-12-05 00:00", weekly.get(0));
    assertEquals("2026-12-12 00:00", weekly.get(1));
    assertEquals("2028-12-02 00:00", weekly.get(104));
  }

  @Test
  void addsHoursAndDaysAndIncludesTheEndOfTheHorizon() {
    List<String> hourly = all("2027-01-31T22:00", 3, RepeatUnit.HOURS);
    assertEquals(List.of("2027-01-31 22:00", "2027-02-01 01:00", "2027-02-01 04:00"), hourly.subList(0, 3));
    List<String> daily = all("2027-03-01T00:00", 1, RepeatUnit.DAYS);
    assertEquals(732, daily.size(), "731 days up to 1 March 2029, both ends included");
    assertEquals("2029-03-01 00:00", daily.get(daily.size() - 1));
    assertEquals(List.of("2027-03-01 00:00"), all("2027-03-01T00:00", Integer.MAX_VALUE, RepeatUnit.WEEKS));
    assertEquals(List.of("2027-03-01 00:00"), all("2027-03-01T00:00", Integer.MAX_VALUE, RepeatUnit.YEARS));
    assertEquals(List.of("2027-03-01 00:00"), all("2027-03-01T00:00", Integer.MAX_VALUE, RepeatUnit.MONTHS));
  }

  @Test
  void monthsAreCountedFromTheStartAndClamped() {
    List<String> monthly = all("2027-01-31T13:45", 1, RepeatUnit.MONTHS);
    assertEquals(List.of("2027-01-31 13:45", "2027-02-28 13:45", "2027-03-31 13:45", "2027-04-30 13:45"),
        monthly.subList(0, 4));
    assertTrue(monthly.contains("2028-02-29 13:45"));
    assertEquals(25, monthly.size());
    assertEquals(List.of("2027-11-30 00:00", "2028-02-29 00:00", "2028-05-30 00:00"),
        all("2027-11-30T00:00", 3, RepeatUnit.MONTHS).subList(0, 3));
  }

  @Test
  void aLeapDayFallsOnTheLastDayOfFebruary() {
    assertEquals(List.of("2028-02-29 00:00", "2029-02-28 00:00", "2030-02-28 00:00"),
        all("2028-02-29T00:00", 1, RepeatUnit.YEARS));
    assertEquals(List.of("2028-02-29 00:00"), all("2028-02-29T00:00", 4, RepeatUnit.YEARS));
  }

  private static String next(String start, int every, RepeatUnit unit, String now) {
    return ScheduleLists.nextText(start, every, unit, now);
  }

  @Test
  void theNextOccurrenceIsTheFirstAtOrAfterNowWithoutAHorizon() {
    assertEquals("2026-12-05 08:00", next("2026-12-05T08:00", 1, RepeatUnit.WEEKS, "2026-01-01T00:00:00"));
    assertEquals("2026-12-12 08:00", next("2026-12-05T08:00", 1, RepeatUnit.WEEKS, "2026-12-12T08:00:00"));
    assertEquals("2026-12-19 08:00", next("2026-12-05T08:00", 1, RepeatUnit.WEEKS, "2026-12-12T08:00:30"));
    assertEquals("2026-12-12 00:00", next("2001-01-01T00:00", 1, RepeatUnit.DAYS, "2026-12-11T12:00:00"));
    assertEquals("2027-02-28 10:00", next("2001-01-31T10:00", 1, RepeatUnit.MONTHS, "2027-02-01T00:00:00"));
    assertEquals("2027-03-31 10:00", next("2001-01-31T10:00", 1, RepeatUnit.MONTHS, "2027-02-28T10:00:01"));
    assertEquals("2028-02-29 00:00", next("2000-02-29T00:00", 4, RepeatUnit.YEARS, "2025-01-01T00:00:00"));
    assertEquals("2027-04-30 00:00", next("2026-10-31T00:00", 6, RepeatUnit.MONTHS, "2026-11-01T00:00:00"));
    assertEquals("", next("2026-01-01T00:00", Integer.MAX_VALUE, RepeatUnit.YEARS, "2026-06-01T00:00:00"));
    assertEquals("", next("2026-01-01T00:00", Integer.MAX_VALUE, RepeatUnit.WEEKS, "2026-06-01T00:00:00"));
  }

  @Test
  void aMonthIsShownInWeeksFromMonday() {
    assertEquals(List.of("2026-11-30", "2026-12-07", "2026-12-14", "2026-12-21", "2026-12-28"),
        ScheduleCalendar.weeks(2026, 12));
    assertEquals(List.of("~2026-11-30", "2026-12-01", "2026-12-02", "2026-12-03", "2026-12-04", "2026-12-05",
        "2026-12-06"), ScheduleCalendar.cells(2026, 12, "2026-11-30"));
    assertEquals(4, ScheduleCalendar.weeks(2027, 2).size(), "February 2027 begins on a Monday");
    assertEquals(6, ScheduleCalendar.weeks(2027, 8).size());
    assertEquals("December 2026", ScheduleCalendar.title(2026, 12));
    assertTrue(ScheduleCalendar.weeks(0, 0).isEmpty());
  }

  @Test
  void aDayListsItsOccurrences() {
    String start = "2026-12-05T00:00";
    assertEquals(List.of("00:00"), ScheduleCalendar.times(start, 1, RepeatUnit.WEEKS, "2026-12-12"));
    assertTrue(ScheduleCalendar.times(start, 1, RepeatUnit.WEEKS, "2026-12-13").isEmpty());
    assertTrue(ScheduleCalendar.times(start, 1, RepeatUnit.WEEKS, "2026-11-28").isEmpty(), "before the start");
    assertTrue(ScheduleCalendar.times(start, 1, RepeatUnit.WEEKS, "~2026-12-12").isEmpty());
    assertEquals(24, ScheduleCalendar.times(start, 1, RepeatUnit.HOURS, "2027-06-15").size());
    assertEquals(List.of("00:00"), ScheduleCalendar.times(start, 1, RepeatUnit.HOURS, "2028-12-05"),
        "the horizon ends the day");
    assertTrue(ScheduleCalendar.times(start, 1, RepeatUnit.WEEKS, "2028-12-09").isEmpty());
  }
}
