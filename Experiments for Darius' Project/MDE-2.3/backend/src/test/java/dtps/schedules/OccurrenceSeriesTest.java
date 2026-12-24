package dtps.schedules;

import dtps.RepeatUnit;
import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;

class OccurrenceSeriesTest {

  private static OccurrenceSeries series(String start, int every, RepeatUnit unit) {
    return new OccurrenceSeries(LocalDateTime.parse(start), every, unit);
  }

  private static void check(OccurrenceSeries series, String now, String last, String next) {
    LocalDateTime time = LocalDateTime.parse(now);
    assertEquals(Optional.ofNullable(last).map(LocalDateTime::parse), series.latestAtOrBefore(time), "last " + now);
    assertEquals(Optional.ofNullable(next).map(LocalDateTime::parse), series.firstAfter(time), "next " + now);
  }

  @Test
  void stepsInHoursDaysAndWeeks() {
    check(series("2027-03-01T00:00", 5, RepeatUnit.HOURS), "2027-03-02T03:59:59",
        "2027-03-02T01:00", "2027-03-02T06:00");
    check(series("2027-02-28T08:00", 30, RepeatUnit.DAYS), "2027-03-10T12:00",
        "2027-02-28T08:00", "2027-03-30T08:00");
    check(series("2027-03-01T10:00", 2, RepeatUnit.WEEKS), "2027-03-20T00:00",
        "2027-03-15T10:00", "2027-03-29T10:00");
  }

  @Test
  void countsAnOccurrenceAtNowAsPast() {
    OccurrenceSeries daily = series("2027-03-01T10:00", 1, RepeatUnit.DAYS);
    check(daily, "2027-03-05T10:00", "2027-03-05T10:00", "2027-03-06T10:00");
    check(daily, "2027-03-05T09:59:59", "2027-03-04T10:00", "2027-03-05T10:00");
    check(daily, "2027-03-01T10:00", "2027-03-01T10:00", "2027-03-02T10:00");
  }

  @Test
  void hasNothingPastBeforeItsStart() {
    check(series("2027-04-01T00:00", 1, RepeatUnit.MONTHS), "2027-03-10T12:00", null, "2027-04-01T00:00");
  }

  @Test
  void countsMonthsAndYearsFromTheStart() {
    OccurrenceSeries monthly = series("2027-01-31T09:00", 1, RepeatUnit.MONTHS);
    check(monthly, "2027-03-10T12:00", "2027-02-28T09:00", "2027-03-31T09:00");
    check(monthly, "2027-04-30T08:59", "2027-03-31T09:00", "2027-04-30T09:00");
    check(monthly, "2027-04-30T09:00", "2027-04-30T09:00", "2027-05-31T09:00");
    check(series("2027-01-15T00:00", 5, RepeatUnit.MONTHS), "2028-02-01T00:00",
        "2027-11-15T00:00", "2028-04-15T00:00");
    OccurrenceSeries leapDay = series("2024-02-29T00:00", 1, RepeatUnit.YEARS);
    check(leapDay, "2027-03-10T12:00", "2027-02-28T00:00", "2028-02-29T00:00");
    check(leapDay, "2028-02-28T00:00", "2027-02-28T00:00", "2028-02-29T00:00");
  }

  @Test
  void goesOnBeyondTheCalendarsTwoYears() {
    check(series("1990-06-15T00:00", 1, RepeatUnit.YEARS), "2027-03-10T12:00",
        "2026-06-15T00:00", "2027-06-15T00:00");
    check(series("2000-01-01T00:00", 1, RepeatUnit.DAYS), "2027-03-10T12:00",
        "2027-03-10T00:00", "2027-03-11T00:00");
  }

  @Test
  void hasNoNextOccurrenceBeyondTheYear9999() {
    for (RepeatUnit unit : new RepeatUnit[] {RepeatUnit.MONTHS, RepeatUnit.YEARS, RepeatUnit.WEEKS,
        RepeatUnit.DAYS}) {
      check(series("2027-01-01T00:00", Integer.MAX_VALUE, unit), "2027-03-10T12:00", "2027-01-01T00:00", null);
    }
    check(series("2027-01-01T00:00", 7972, RepeatUnit.YEARS), "2027-03-10T12:00",
        "2027-01-01T00:00", "9999-01-01T00:00");
  }
}
