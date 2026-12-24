/* (c) https://github.com/MontiCore/monticore */

package dtps.schedules;

import dtps.RepeatUnit;
import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;

import static org.junit.jupiter.api.Assertions.assertEquals;

class OccurrenceSeriesTest {

  /** "last | next" of a series at a moment; "-" where there is none. */
  private static String around(String start, int every, RepeatUnit unit, String moment) {
    OccurrenceSeries series = new OccurrenceSeries(LocalDateTime.parse(start), every, unit);
    LocalDateTime now = LocalDateTime.parse(moment);
    return series.latestAtOrBefore(now).map(LocalDateTime::toString).orElse("-") + " | "
        + series.earliestAfter(now).map(LocalDateTime::toString).orElse("-");
  }

  @Test
  void theLastIsAtOrBeforeAndTheNextAfterTheMoment() {
    assertEquals("- | 2026-03-20T10:00", around("2026-03-20T10:00", 1, RepeatUnit.DAYS, "2026-03-15T00:00"));
    assertEquals("2026-03-15T10:00 | 2026-03-16T10:00",
        around("2026-03-01T10:00", 1, RepeatUnit.DAYS, "2026-03-15T10:00"));
    assertEquals("2026-03-14T10:00 | 2026-03-15T10:00",
        around("2026-03-01T10:00", 1, RepeatUnit.DAYS, "2026-03-15T09:59"));
    assertEquals("2026-03-15T09:00 | 2026-03-15T12:00",
        around("2026-03-15T00:00", 3, RepeatUnit.HOURS, "2026-03-15T11:00"));
    assertEquals("2026-03-09T00:00 | 2026-03-23T00:00",
        around("2026-02-23T00:00", 2, RepeatUnit.WEEKS, "2026-03-15T00:00"));
  }

  @Test
  void monthsAndYearsAreCountedFromTheStartAndClamped() {
    assertEquals("2027-02-28T00:00 | 2027-03-31T00:00",
        around("2027-01-31T00:00", 1, RepeatUnit.MONTHS, "2027-03-01T00:00"));
    assertEquals("2027-01-31T00:00 | 2027-02-28T00:00",
        around("2027-01-31T00:00", 1, RepeatUnit.MONTHS, "2027-02-27T23:59"));
    assertEquals("2027-02-28T00:00 | 2027-03-31T00:00",
        around("2027-01-31T00:00", 1, RepeatUnit.MONTHS, "2027-02-28T00:00"));
    assertEquals("2029-02-28T00:00 | 2030-02-28T00:00",
        around("2028-02-29T00:00", 1, RepeatUnit.YEARS, "2029-06-01T00:00"));
    assertEquals("2024-02-29T00:00 | 2028-02-29T00:00",
        around("2000-02-29T00:00", 4, RepeatUnit.YEARS, "2025-01-01T00:00"));
  }

  @Test
  void theSeriesHasNoHorizonAndEndsWithTheYear9999() {
    assertEquals("2026-03-09T00:00 | 2026-03-16T00:00",
        around("2001-01-01T00:00", 1, RepeatUnit.WEEKS, "2026-03-15T00:00"));
    assertEquals("0001-01-01T00:00 | -", around("0001-01-01T00:00", Integer.MAX_VALUE, RepeatUnit.YEARS,
        "2026-03-15T00:00"));
    assertEquals("2026-01-01T00:00 | -", around("2026-01-01T00:00", Integer.MAX_VALUE, RepeatUnit.WEEKS,
        "2026-03-15T00:00"));
    assertEquals("9999-12-01T00:00 | -", around("9999-12-01T00:00", 1, RepeatUnit.MONTHS, "9999-12-15T00:00"));
  }
}
