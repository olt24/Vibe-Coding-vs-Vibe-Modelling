/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The occurrences of a schedule (SRS SCH-2; I-4 to I-6). */
class ScheduleOccurrencesTest {

  private static long at(String dateTime) {
    return ScheduleDates.parseMinutes(dateTime);
  }

  private static List<String> texts(List<Long> occurrences) {
    List<String> texts = new ArrayList<>();
    for (long occurrence : occurrences) {
      texts.add(ScheduleDates.dateTimeText(occurrence));
    }
    return texts;
  }

  private static List<String> firstOf(String start, int every, String unit, int count) {
    List<String> all = texts(ScheduleOccurrences.all(at(start), every, unit));
    return all.subList(0, Math.min(count, all.size()));
  }

  @Test
  void ac13AWeeklyScheduleHas105OccurrencesInTwoYears() {
    long start = at("2026-12-24T00:00");
    List<Long> all = ScheduleOccurrences.all(start, 1, "weeks");

    assertEquals(105, all.size());
    assertEquals(start, all.get(0));
    assertEquals("2026-12-31T00:00", ScheduleDates.dateTimeText(all.get(1)));
    assertEquals(start + 728L * 1440, all.get(104), "104 weeks later: 728 days");
    assertTrue(all.get(104) <= ScheduleOccurrences.horizonEnd(start));
    assertTrue(start + 735L * 1440 > ScheduleOccurrences.horizonEnd(start), "the next week is past the horizon");
  }

  @Test
  void theHorizonIsTheStartPlusTwoYears() {
    assertEquals("2028-12-24T00:00", ScheduleDates.dateTimeText(ScheduleOccurrences.horizonEnd(at("2026-12-24T00:00"))));
    assertEquals("2030-02-28T08:30", ScheduleDates.dateTimeText(ScheduleOccurrences.horizonEnd(at("2028-02-29T08:30"))),
        "a leap day clamps to 28 February");
  }

  @Test
  void anOccurrenceOnTheHorizonEndIsIncludedAndTheNextIsNot() {
    assertEquals(List.of("2026-06-15T00:00", "2027-06-15T00:00", "2028-06-15T00:00"),
        texts(ScheduleOccurrences.all(at("2026-06-15T00:00"), 1, "years")));
    assertEquals(List.of("2026-06-15T10:00", "2028-06-15T10:00"),
        texts(ScheduleOccurrences.all(at("2026-06-15T10:00"), 2, "years")));
  }

  @Test
  void hoursDaysWeeksMonthsAndYears() {
    assertEquals(List.of("2026-03-01T00:00", "2026-03-01T06:00", "2026-03-01T12:00", "2026-03-01T18:00",
        "2026-03-02T00:00"), firstOf("2026-03-01T00:00", 6, "hours", 5));
    assertEquals(List.of("2026-03-01T00:00", "2026-03-03T00:00", "2026-03-05T00:00"),
        firstOf("2026-03-01T00:00", 2, "days", 3));
    assertEquals(List.of("2026-03-01T00:00", "2026-03-22T00:00", "2026-04-12T00:00"),
        firstOf("2026-03-01T00:00", 3, "weeks", 3));
    assertEquals(List.of("2026-01-15T00:00", "2026-03-15T00:00", "2026-05-15T00:00"),
        firstOf("2026-01-15T00:00", 2, "months", 3));
    assertEquals(List.of("2026-01-15T07:15", "2027-01-15T07:15", "2028-01-15T07:15"),
        firstOf("2026-01-15T07:15", 1, "years", 5));
  }

  @Test
  void aMonthEndIsClampedAndEachOccurrenceIsComputedFromTheStart() {
    assertEquals(List.of("2026-01-31T00:00", "2026-02-28T00:00", "2026-03-31T00:00", "2026-04-30T00:00",
        "2026-05-31T00:00", "2026-06-30T00:00"), firstOf("2026-01-31T00:00", 1, "months", 6));
    assertEquals("2028-02-29T00:00", firstOf("2028-01-31T00:00", 1, "months", 2).get(1), "a leap year");
    assertEquals(List.of("2026-01-31T00:00", "2026-03-31T00:00", "2026-05-31T00:00"),
        firstOf("2026-01-31T00:00", 2, "months", 3));
  }

  @Test
  void aLeapDayStaysWithinTwoYears() {
    assertEquals(List.of("2028-02-29T00:00", "2029-02-28T00:00", "2030-02-28T00:00"),
        texts(ScheduleOccurrences.all(at("2028-02-29T00:00"), 1, "years")));
    assertEquals(List.of("2024-02-29T00:00", "2025-02-28T00:00", "2026-02-28T00:00"),
        texts(ScheduleOccurrences.all(at("2024-02-29T00:00"), 1, "years")));
    assertEquals(List.of("2024-02-29T00:00"), texts(ScheduleOccurrences.all(at("2024-02-29T00:00"), 4, "years")));
    assertEquals(List.of("2028-02-29T00:00", "2029-02-28T00:00", "2030-02-28T00:00"),
        firstOf("2028-02-29T00:00", 12, "months", 5));
  }

  @Test
  void anHourlyScheduleIsComputedPerRangeAndNeverWalksEveryOccurrence() {
    long start = at("2026-01-01T00:00");
    assertEquals(17_521, ScheduleOccurrences.all(start, 1, "hours").size(), "two years of hours, both ends");

    long dayStart = at("2026-06-10T00:00");
    List<Long> day = ScheduleOccurrences.between(start, 1, "hours", dayStart, dayStart + 1439);
    assertEquals(24, day.size());
    assertEquals("2026-06-10T00:00", ScheduleDates.dateTimeText(day.get(0)));
    assertEquals("2026-06-10T23:00", ScheduleDates.dateTimeText(day.get(23)));
  }

  @Test
  void aRangeBeforeInsideAndAfterTheSchedule() {
    long start = at("2026-12-24T00:00");
    long end = ScheduleOccurrences.horizonEnd(start);

    assertEquals(0, ScheduleOccurrences.between(start, 1, "days", start - 3 * 1440, start - 1).size(), "before");
    assertEquals(1, ScheduleOccurrences.between(start, 1, "days", start - 1440, start).size(), "ends on the start");
    assertEquals(3, ScheduleOccurrences.between(start, 1, "days", start + 1440, start + 3 * 1440).size(), "inside");
    assertEquals(0, ScheduleOccurrences.between(start, 1, "days", end + 1, end + 5000).size(), "after the horizon");
    assertEquals(1, ScheduleOccurrences.between(start, 1, "days", end, end + 5000).size(), "from the last moment");
    assertEquals(0, ScheduleOccurrences.between(start, 1, "weeks", start + 1, start + 6 * 1440).size(), "between two");
    assertEquals(0, ScheduleOccurrences.between(start, 1, "months", start + 1, start + 20 * 1440).size());
  }

  @Test
  void aRangeInsideAMonthlyOrYearlySchedule() {
    long start = at("2026-01-31T00:00");
    List<Long> march = ScheduleOccurrences.between(start, 1, "months", at("2026-03-01T00:00"), at("2026-03-31T23:59"));
    assertEquals(List.of("2026-03-31T00:00"), texts(march));
    assertEquals(0, ScheduleOccurrences.between(start, 1, "months", at("2026-02-01T00:00"), at("2026-02-27T23:59")).size());
  }

  @Test
  void impossibleInputGivesNoOccurrences() {
    long start = at("2026-12-24T00:00");
    assertEquals(0, ScheduleOccurrences.all(start, 0, "weeks").size());
    assertEquals(0, ScheduleOccurrences.all(start, 1, "fortnights").size());
    assertEquals(0, ScheduleOccurrences.all(-1, 1, "weeks").size());
    assertEquals(0, ScheduleOccurrences.between(start, 1, "weeks", start + 10, start).size());
  }
}
