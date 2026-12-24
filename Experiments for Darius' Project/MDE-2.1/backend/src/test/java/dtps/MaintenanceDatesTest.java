/* (c) https://github.com/MontiCore/monticore */

package dtps;

import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The latest and the earliest occurrence around now (SRS SCH-8; I-4, I-6, I-7). */
class MaintenanceDatesTest {

  private static LocalDateTime at(String text) {
    return LocalDateTime.parse(text);
  }

  private static String latest(String start, int every, String unit, String now) {
    return text(MaintenanceDates.latestAtOrBefore(at(start), every, unit, at(now)));
  }

  private static String earliest(String start, int every, String unit, String now) {
    return text(MaintenanceDates.earliestAfter(at(start), every, unit, at(now)));
  }

  private static String text(Optional<LocalDateTime> value) {
    return value.map(LocalDateTime::toString).orElse("none");
  }

  @Test
  void betweenTwoOccurrencesOfAThirtyDaySeries() {
    // AC-15: a start 10 days ago, every 30 days
    assertEquals("2026-11-22T00:00", latest("2026-11-22T00:00", 30, "days", "2026-12-02T09:30"));
    assertEquals("2026-12-22T00:00", earliest("2026-11-22T00:00", 30, "days", "2026-12-02T09:30"));
  }

  @Test
  void anOccurrenceOnTheMinuteOfNowIsTheLatestAndTheNextIsTheEarliest() {
    assertEquals("2026-12-02T09:30", latest("2026-11-25T09:30", 1, "weeks", "2026-12-02T09:30"));
    assertEquals("2026-12-09T09:30", earliest("2026-11-25T09:30", 1, "weeks", "2026-12-02T09:30"));
    // seconds do not count: now is taken to the minute
    assertEquals("2026-12-02T09:30",
        text(MaintenanceDates.latestAtOrBefore(at("2026-11-25T09:30"), 1, "weeks", at("2026-12-02T09:30:59"))));
    assertEquals("2026-12-02T09:29",
        text(MaintenanceDates.latestAtOrBefore(at("2026-12-02T09:29"), 1, "weeks", at("2026-12-02T09:29:59"))));
  }

  @Test
  void beforeTheStartThereIsNoLatestAndTheStartIsTheEarliest() {
    assertEquals("none", latest("2026-12-03T00:00", 1, "weeks", "2026-12-02T23:59"));
    assertEquals("2026-12-03T00:00", earliest("2026-12-03T00:00", 1, "weeks", "2026-12-02T23:59"));
  }

  @Test
  void atTheStartItIsTheLatestAndTheNextOneTheEarliest() {
    assertEquals("2026-12-03T00:00", latest("2026-12-03T00:00", 1, "weeks", "2026-12-03T00:00"));
    assertEquals("2026-12-10T00:00", earliest("2026-12-03T00:00", 1, "weeks", "2026-12-03T00:00"));
  }

  @Test
  void aWeeklySeriesOnASaturday() {
    // 2026-11-26 is a Thursday; 2026-11-28 is the Saturday after
    assertEquals("2026-11-26T06:00", latest("2026-11-26T06:00", 1, "weeks", "2026-11-28T12:00"));
    assertEquals("2026-12-03T06:00", earliest("2026-11-26T06:00", 1, "weeks", "2026-11-28T12:00"));
  }

  @Test
  void hoursAndDaysAreWallClockArithmetic() {
    assertEquals("2026-12-02T06:00", latest("2026-12-02T00:00", 3, "hours", "2026-12-02T08:59"));
    assertEquals("2026-12-02T09:00", earliest("2026-12-02T00:00", 3, "hours", "2026-12-02T08:59"));
    assertEquals("2026-12-02T08:00", latest("2026-11-29T08:00", 3, "days", "2026-12-04T07:59"));
    assertEquals("2026-12-05T08:00", earliest("2026-11-29T08:00", 3, "days", "2026-12-04T07:59"));
  }

  @Test
  void monthsFromThe31stUseTheLastDayOfAShorterMonth() {
    assertEquals("2027-01-31T08:00", latest("2027-01-31T08:00", 1, "months", "2027-02-27T12:00"));
    assertEquals("2027-02-28T08:00", earliest("2027-01-31T08:00", 1, "months", "2027-02-27T12:00"));
    assertEquals("2027-02-28T08:00", latest("2027-01-31T08:00", 1, "months", "2027-03-01T00:00"));
    assertEquals("2027-03-31T08:00", earliest("2027-01-31T08:00", 1, "months", "2027-03-01T00:00"));
    assertEquals("2027-04-30T08:00", latest("2027-01-31T08:00", 1, "months", "2027-05-15T00:00"));
    assertEquals("2028-02-29T08:00", latest("2027-01-31T08:00", 1, "months", "2028-03-01T00:00"), "a leap year");
  }

  @Test
  void eachOccurrenceIsComputedFromTheStartNotFromThePreviousOne() {
    // from 31 January: 28 February then 31 March, not 28 March
    assertEquals("2027-03-31T08:00", latest("2027-01-31T08:00", 1, "months", "2027-03-31T08:00"));
    assertEquals("2027-03-31T08:00", text(MaintenanceDates.occurrence(at("2027-01-31T08:00"), 1, "months", 2)));
  }

  @Test
  void everyOtherMonthAndYears() {
    assertEquals("2027-02-15T10:00", latest("2026-12-15T10:00", 2, "months", "2027-03-14T00:00"));
    assertEquals("2027-04-15T10:00", earliest("2026-12-15T10:00", 2, "months", "2027-03-14T00:00"));
    assertEquals("2028-02-29T00:00", earliest("2024-02-29T00:00", 4, "years", "2026-01-01T00:00"));
    assertEquals("2024-02-29T00:00", latest("2024-02-29T00:00", 4, "years", "2026-01-01T00:00"));
    assertEquals("2026-03-31T00:00", latest("2020-03-31T00:00", 2, "years", "2027-12-31T00:00"));
  }

  @Test
  void aSeriesLongerThanTheCalendarHorizonIsStillFound() {
    // five years of yearly occurrences: the calendar would stop two years after the start
    assertEquals("2026-01-01T09:00", latest("2021-01-01T09:00", 1, "years", "2026-12-02T00:00"));
    assertEquals("2027-01-01T09:00", earliest("2021-01-01T09:00", 1, "years", "2026-12-02T00:00"));
    assertEquals("2026-12-01T00:00", latest("2020-01-01T00:00", 1, "days", "2026-12-01T00:00"));
  }

  @Test
  void anImpossibleSeriesHasNoOccurrence() {
    assertEquals("none", latest("2026-11-01T00:00", 0, "days", "2026-12-02T00:00"));
    assertEquals("none", earliest("2026-11-01T00:00", 0, "days", "2026-12-02T00:00"));
    assertEquals("none", latest("2026-11-01T00:00", -3, "days", "2026-12-02T00:00"));
    assertEquals("none", latest("2026-11-01T00:00", 1, "fortnights", "2026-12-02T00:00"));
    assertEquals("none", earliest("2026-11-01T00:00", 1, "", "2026-12-02T00:00"));
    assertEquals("none", earliest("2026-11-01T00:00", 1, null, "2026-12-02T00:00"));
  }

  @Test
  void aHugeIntervalHasNoOccurrenceAfterTheStartAndDoesNotThrow() {
    assertEquals("2026-11-01T00:00", latest("2026-11-01T00:00", 1_000_000_000, "years", "2026-12-02T00:00"));
    assertEquals("none", earliest("2026-11-01T00:00", 1_000_000_000, "years", "2026-12-02T00:00"));
    assertEquals("none", earliest("2026-11-01T00:00", Integer.MAX_VALUE, "years", "2026-12-02T00:00"));
    // 41 million years after the start is still a date: it is found, not an error
    assertTrue(!earliest("2026-11-01T00:00", Integer.MAX_VALUE, "weeks", "2026-12-02T00:00").equals("none"));
    assertEquals("2026-11-01T00:00", latest("2026-11-01T00:00", Integer.MAX_VALUE, "hours", "2026-12-02T00:00"));
  }

  @Test
  void theStartIsParsedOrEmpty() {
    assertTrue(MaintenanceDates.parseStart("2026-12-24T08:30").isPresent());
    for (String bad : new String[] {null, "", "2026-12-24", "2026-02-30T00:00", "2026-12-24 08:30", "2026-12-24T25:00"}) {
      assertEquals(Optional.empty(), MaintenanceDates.parseStart(bad), "" + bad);
    }
  }

  @Test
  void latestIsNeverAfterNowAndEarliestIsAlwaysAfterItOverManyMoments() {
    String[] units = {"hours", "days", "weeks", "months", "years"};
    LocalDateTime start = at("2024-01-31T08:15");
    for (String unit : units) {
      for (int every : new int[] {1, 2, 3, 7, 13}) {
        for (int step = 0; step < 400; step++) {
          LocalDateTime now = at("2024-01-30T00:00").plusHours(step * 37L);
          Optional<LocalDateTime> before = MaintenanceDates.latestAtOrBefore(start, every, unit, now);
          Optional<LocalDateTime> after = MaintenanceDates.earliestAfter(start, every, unit, now);
          before.ifPresent(b -> assertTrue(!b.isAfter(now), unit + every + " " + now));
          assertTrue(after.isPresent() && after.get().isAfter(now), unit + every + " " + now);
          // no occurrence lies strictly between them
          before.ifPresent(b -> assertTrue(b.isBefore(after.get())));
        }
      }
    }
  }
}
