/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

/** The next occurrence of a schedule (SRS SCH-3, Interpretation I-4): the unlimited series. */
class ScheduleNextOccurrenceTest {

  private static long at(String dateTime) {
    return ScheduleDates.parseMinutes(dateTime);
  }

  private static String next(String start, int every, String unit, String now) {
    long found = ScheduleOccurrences.nextAtOrAfter(at(start), every, unit, at(now));
    return found < 0 ? "none" : ScheduleDates.dateTimeText(found);
  }

  @Test
  void beforeTheStartItIsTheStart() {
    assertEquals("2026-12-25T08:00", next("2026-12-25T08:00", 1, "weeks", "2026-12-24T09:30"));
    assertEquals("2026-12-25T08:00", next("2026-12-25T08:00", 1, "months", "2020-01-01T00:00"));
  }

  @Test
  void weeklyItIsTheThursdayAfter() {
    // 2026-12-24 is a Thursday; 2027-01-02 is the following Saturday
    assertEquals("2027-01-07T00:00", next("2026-12-24T00:00", 1, "weeks", "2027-01-02T10:00"));
  }

  @Test
  void anOccurrenceOnTheMinuteOfNowIsTheNextOne() {
    assertEquals("2026-12-31T00:00", next("2026-12-24T00:00", 1, "weeks", "2026-12-31T00:00"));
    assertEquals("2027-01-07T00:00", next("2026-12-24T00:00", 1, "weeks", "2026-12-31T00:01"));
    assertEquals("2026-12-24T00:00", next("2026-12-24T00:00", 1, "weeks", "2026-12-24T00:00"));
  }

  @Test
  void everyFixedUnitCountsFromTheStart() {
    assertEquals("2026-12-24T06:00", next("2026-12-24T00:00", 3, "hours", "2026-12-24T04:10"));
    assertEquals("2026-12-27T00:00", next("2026-12-24T00:00", 3, "days", "2026-12-24T00:01"));
    assertEquals("2027-01-14T08:30", next("2026-12-24T08:30", 3, "weeks", "2026-12-31T12:00"));
  }

  @Test
  void aSeriesThatIsMuchOlderThanItsHorizonIsStillFound() {
    // the start is three years before now: the calendar stops two years after the start, this does not
    assertEquals("2027-01-01T09:00", next("2024-01-01T09:00", 1, "years", "2026-12-24T00:00"));
    assertEquals("2026-12-25T00:00", next("2020-01-01T00:00", 1, "days", "2026-12-24T00:01"));
  }

  @Test
  void monthsKeepTheDayOfTheMonthAndClampInShorterOnes() {
    // 31 January, every month: on 1 March the next one is 31 March (28 February has passed)
    assertEquals("2027-03-31T00:00", next("2027-01-31T00:00", 1, "months", "2027-03-01T00:00"));
    assertEquals("2027-02-28T00:00", next("2027-01-31T00:00", 1, "months", "2027-02-01T00:00"));
    assertEquals("2028-02-29T00:00", next("2027-01-31T00:00", 1, "months", "2028-02-02T00:00"));
  }

  @Test
  void everyOtherMonthAndEveryYearAreCounted() {
    assertEquals("2027-02-15T10:00", next("2026-12-15T10:00", 2, "months", "2027-01-20T00:00"));
    assertEquals("2027-02-15T10:00", next("2026-12-15T10:00", 2, "months", "2027-02-15T10:00"));
    assertEquals("2027-04-15T10:00", next("2026-12-15T10:00", 2, "months", "2027-02-15T10:01"));
    assertEquals("2028-02-29T00:00", next("2024-02-29T00:00", 4, "years", "2026-01-01T00:00"));
    assertEquals("2030-03-31T00:00", next("2026-03-31T00:00", 2, "years", "2028-04-01T00:00"));
  }

  @Test
  void aScheduleWithoutAValidStartOrIntervalHasNoNextOccurrence() {
    assertEquals("none", next("2026-12-24T00:00", 0, "weeks", "2026-12-25T00:00"));
    assertEquals(-1, ScheduleOccurrences.nextAtOrAfter(-1, 1, "weeks", at("2026-12-25T00:00")));
    assertEquals("none", next("2026-12-24T00:00", 1, "fortnights", "2026-12-25T00:00"));
  }
}
