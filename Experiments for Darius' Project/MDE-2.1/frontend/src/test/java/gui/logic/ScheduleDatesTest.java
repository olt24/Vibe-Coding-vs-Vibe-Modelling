/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Calendar arithmetic with whole numbers. */
class ScheduleDatesTest {

  @Test
  void knownDayNumbers() {
    assertEquals(0, ScheduleDates.daysFromCivil(1970, 1, 1));
    assertEquals(10957, ScheduleDates.daysFromCivil(2000, 1, 1));
    assertEquals(-1, ScheduleDates.daysFromCivil(1969, 12, 31));
    assertEquals(19723, ScheduleDates.daysFromCivil(2024, 1, 1));
  }

  @Test
  void everyDayFrom1900To2100RoundTripsAndFollowsTheDayBefore() {
    long previous = ScheduleDates.daysFromCivil(1900, 1, 1) - 1;
    for (int year = 1900; year <= 2100; year++) {
      for (int month = 1; month <= 12; month++) {
        for (int day = 1; day <= ScheduleDates.daysInMonth(year, month); day++) {
          long number = ScheduleDates.daysFromCivil(year, month, day);
          assertEquals(previous + 1, number, year + "-" + month + "-" + day);
          assertArrayEquals(new int[] {year, month, day}, ScheduleDates.civilFromDays(number));
          previous = number;
        }
      }
    }
  }

  @Test
  void leapYears() {
    assertTrue(ScheduleDates.isLeap(2024));
    assertTrue(ScheduleDates.isLeap(2000));
    assertFalse(ScheduleDates.isLeap(1900));
    assertFalse(ScheduleDates.isLeap(2100));
    assertFalse(ScheduleDates.isLeap(2026));
    assertEquals(29, ScheduleDates.daysInMonth(2028, 2));
    assertEquals(28, ScheduleDates.daysInMonth(2027, 2));
    assertEquals(30, ScheduleDates.daysInMonth(2026, 4));
    assertEquals(31, ScheduleDates.daysInMonth(2026, 12));
  }

  @Test
  void theWeekdayCountsFromMonday() {
    assertEquals(3, ScheduleDates.weekday(0), "1970-01-01 was a Thursday");
    assertEquals(5, ScheduleDates.weekday(ScheduleDates.daysFromCivil(2000, 1, 1)), "a Saturday");
    assertEquals(3, ScheduleDates.weekday(ScheduleDates.daysFromCivil(2026, 12, 24)), "a Thursday");
    assertEquals(0, ScheduleDates.weekday(ScheduleDates.daysFromCivil(2027, 2, 1)), "a Monday");
    assertEquals(6, ScheduleDates.weekday(ScheduleDates.daysFromCivil(2027, 1, 3)), "a Sunday");
    assertEquals(2, ScheduleDates.weekday(-1), "1969-12-31 was a Wednesday");
  }

  @Test
  void aDateTextMustBeARealDate() {
    assertArrayEquals(new int[] {2026, 12, 24}, ScheduleDates.parseDate("2026-12-24"));
    assertArrayEquals(new int[] {2028, 2, 29}, ScheduleDates.parseDate("2028-02-29"));
    for (String text : new String[] {"2027-02-29", "2026-02-30", "2026-04-31", "2026-13-01", "2026-00-01",
        "2026-12-00", "2026-1-05", "26-12-24", "2026/12/24", "2026-12-2x", "", "20261224", "2026-12-24 "}) {
      assertNull(ScheduleDates.parseDate(text), text);
      assertFalse(ScheduleDates.isDateText(text), text);
    }
    assertFalse(ScheduleDates.isDateText(null));
  }

  @Test
  void aDateAndTimeIsMinutesSinceTheEpoch() {
    assertEquals(0, ScheduleDates.parseMinutes("1970-01-01T00:00"));
    assertEquals(90, ScheduleDates.parseMinutes("1970-01-01T01:30"));
    assertEquals(1440, ScheduleDates.parseMinutes("1970-01-02T00:00"));
    assertEquals(-1, ScheduleDates.parseMinutes("1970-01-01T24:00"));
    assertEquals(-1, ScheduleDates.parseMinutes("1970-01-01T12:60"));
    assertEquals(-1, ScheduleDates.parseMinutes("1970-01-01 12:00"));
    assertEquals(-1, ScheduleDates.parseMinutes("2026-02-30T00:00"));
    assertEquals(-1, ScheduleDates.parseMinutes(null));
  }

  @Test
  void textRoundTrips() {
    for (String text : new String[] {"2026-12-24T00:00", "2028-02-29T23:59", "1999-01-01T09:05", "2030-10-31T12:30"}) {
      assertEquals(text, ScheduleDates.dateTimeText(ScheduleDates.parseMinutes(text)));
    }
    assertEquals("2026-12-24", ScheduleDates.dateText(ScheduleDates.daysFromCivil(2026, 12, 24)));
    assertEquals("09:05", ScheduleDates.timeText(ScheduleDates.parseMinutes("2026-01-01T09:05")));
  }

  @Test
  void monthsAreAddedFromTheDateAndClampedToTheLastDay() {
    assertEquals("2026-02-28", ScheduleDates.dateText(ScheduleDates.addMonths(2026, 1, 31, 1)));
    assertEquals("2028-02-29", ScheduleDates.dateText(ScheduleDates.addMonths(2028, 1, 31, 1)));
    assertEquals("2026-03-31", ScheduleDates.dateText(ScheduleDates.addMonths(2026, 1, 31, 2)));
    assertEquals("2026-04-30", ScheduleDates.dateText(ScheduleDates.addMonths(2026, 1, 31, 3)));
    assertEquals("2027-01-31", ScheduleDates.dateText(ScheduleDates.addMonths(2026, 1, 31, 12)));
    assertEquals("2025-12-15", ScheduleDates.dateText(ScheduleDates.addMonths(2026, 1, 15, -1)));
    assertEquals("2029-02-28", ScheduleDates.dateText(ScheduleDates.addMonths(2028, 2, 29, 12)));
  }
}
