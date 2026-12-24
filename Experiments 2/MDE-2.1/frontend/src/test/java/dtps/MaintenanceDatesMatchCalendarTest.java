/* (c) https://github.com/MontiCore/monticore */

package dtps;

import gui.logic.ScheduleDates;
import gui.logic.ScheduleOccurrences;
import org.junit.jupiter.api.Test;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * The backend's occurrences (SCH-8) and the frontend's (SCH-2, SCH-3) are two implementations of the
 * same rules (I-4, I-6). Both are called on the same inputs and must agree.
 */
class MaintenanceDatesMatchCalendarTest {

  private static final String[] STARTS = {
      "2024-01-31T08:15", "2024-02-29T00:00", "2025-12-31T23:59", "2026-03-15T12:00", "2026-05-30T06:30",
      "2023-08-31T00:00", "2026-12-24T00:00"};

  private static String frontendText(long minutes) {
    return ScheduleDates.dateTimeText(minutes);
  }

  /** The latest occurrence at or before now according to the frontend's series: scan from the start. */
  private static String frontendLatest(long start, int every, String unit, long now) {
    long found = -1;
    for (long k = 0; k < 200_000; k++) {
      long occurrence = ScheduleOccurrences.occurrence(start, every, unit, k);
      if (occurrence > now) {
        break;
      }
      found = occurrence;
    }
    return found < 0 ? "none" : frontendText(found);
  }

  @Test
  void theEarliestAfterNowIsTheFrontendsNextOccurrenceAtOrAfterTheNextMinute() {
    int compared = 0;
    for (String startText : STARTS) {
      LocalDateTime start = LocalDateTime.parse(startText);
      long startMinutes = ScheduleDates.parseMinutes(startText);
      for (String unit : new String[] {"hours", "days", "weeks", "months", "years"}) {
        for (int every : new int[] {1, 2, 3, 7, 12, 30}) {
          for (int step = 0; step < 60; step++) {
            LocalDateTime now = start.minusDays(40).plusHours(step * 53L + 7).plusMinutes(step % 5);
            long nowMinutes = ScheduleDates.parseMinutes(now.toString().substring(0, 16));
            Optional<LocalDateTime> backend = MaintenanceDates.earliestAfter(start, every, unit, now);
            long frontend = ScheduleOccurrences.nextAtOrAfter(startMinutes, every, unit, nowMinutes + 1);
            assertEquals(frontendText(frontend), backend.map(t -> t.toString().substring(0, 16)).orElse("none"),
                startText + " " + every + " " + unit + " now " + now);
            compared++;
          }
        }
      }
    }
    assertTrue(compared > 5000);
  }

  @Test
  void theLatestAtOrBeforeNowIsTheLastOccurrenceOfTheFrontendsSeries() {
    int compared = 0;
    for (String startText : STARTS) {
      LocalDateTime start = LocalDateTime.parse(startText);
      long startMinutes = ScheduleDates.parseMinutes(startText);
      for (String unit : new String[] {"days", "weeks", "months", "years"}) {
        for (int every : new int[] {1, 2, 5, 12}) {
          for (int step = 0; step < 25; step++) {
            LocalDateTime now = start.minusDays(10).plusHours(step * 211L).plusMinutes(step % 7);
            long nowMinutes = ScheduleDates.parseMinutes(now.toString().substring(0, 16));
            String backend = MaintenanceDates.latestAtOrBefore(start, every, unit, now)
                .map(t -> t.toString().substring(0, 16)).orElse("none");
            assertEquals(frontendLatest(startMinutes, every, unit, nowMinutes), backend,
                startText + " " + every + " " + unit + " now " + now);
            compared++;
          }
        }
      }
    }
    assertTrue(compared > 1000);
  }

  @Test
  void theOccurrencesAgreeBeyondTheCalendarHorizon() {
    String startText = "2020-02-29T10:00";
    long startMinutes = ScheduleDates.parseMinutes(startText);
    LocalDateTime start = LocalDateTime.parse(startText);
    for (String unit : new String[] {"months", "years"}) {
      for (long k = 0; k < 300; k += 7) {
        assertEquals(frontendText(ScheduleOccurrences.occurrence(startMinutes, 1, unit, k)),
            MaintenanceDates.occurrence(start, 1, unit, k).orElseThrow().toString().substring(0, 16), unit + " " + k);
      }
    }
  }
}
