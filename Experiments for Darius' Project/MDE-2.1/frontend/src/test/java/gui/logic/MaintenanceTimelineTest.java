/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * The random numbers, the hourly timeline and the best hours of SRS SCH-9. The expected values were
 * computed on their own from the rules of the SRS and PLAN (not with the class under test).
 */
class MaintenanceTimelineTest {

  // ---- the generator

  @Test
  void parkMillerGivesTheFirstThreeNumbersOfTheSeed() {
    TimelineRandom random = new TimelineRandom(100202612);
    assertEquals(747110808.0, random.next());
    assertEquals(1092928897.0, random.next());
    assertEquals(1687514885.0, random.next());
  }

  @Test
  void theGeneratorStaysInItsRange() {
    TimelineRandom random = new TimelineRandom(300202603);
    for (int i = 0; i < 10000; i++) {
      double value = random.next();
      assertTrue(value >= 1 && value <= 2147483646.0);
    }
  }

  @Test
  void theSeedIsMachineYearMonth() {
    assertEquals(100202612.0, MaintenanceTimeline.seed(0, 2026, 12));
    assertEquals(300202603.0, MaintenanceTimeline.seed(2, 2026, 3));
    assertEquals(600202501.0, MaintenanceTimeline.seed(5, 2025, 1));
  }

  // ---- the points

  @Test
  void oneHourlyPointPerHourOfTheMonth() {
    assertEquals(720, new MaintenanceTimeline(0, 2026, 4).getHours());
    assertEquals(744, new MaintenanceTimeline(0, 2026, 12).getHours());
    assertEquals(696, new MaintenanceTimeline(0, 2024, 2).getHours());
    assertEquals(672, new MaintenanceTimeline(0, 2026, 2).getHours());
  }

  @Test
  void hourAndDayOfAPoint() {
    assertEquals(0, MaintenanceTimeline.hourOfDay(0));
    assertEquals(5, MaintenanceTimeline.hourOfDay(461));
    assertEquals(1, MaintenanceTimeline.dayOf(0));
    assertEquals(1, MaintenanceTimeline.dayOf(23));
    assertEquals(2, MaintenanceTimeline.dayOf(24));
    assertEquals(20, MaintenanceTimeline.dayOf(461));
  }

  @Test
  void basesFollowTheHourOfDay() {
    int[] throughput = {60, 60, 60, 60, 60, 60, 140, 140, 140, 140, 140, 140,
        180, 180, 180, 180, 180, 180, 100, 100, 100, 100, 100, 100};
    for (int hour = 0; hour < 24; hour++) {
      assertEquals(throughput[hour], MaintenanceTimeline.baseThroughput(hour), "throughput base at " + hour);
      double error = hour < 6 ? 2 : hour < 18 ? 1 : 1.5;
      assertEquals(error, MaintenanceTimeline.baseErrorRate(hour), "error base at " + hour);
    }
  }

  @Test
  void valuesStayInTheirRangesForAllMachinesAndMonths() {
    for (int machine = 0; machine < 6; machine++) {
      for (int month = 1; month <= 12; month++) {
        MaintenanceTimeline timeline = new MaintenanceTimeline(machine, 2026, month);
        assertTrue(timeline.getOffset() >= 0 && timeline.getOffset() <= 29);
        for (int h = 0; h < timeline.getHours(); h++) {
          int hourOfDay = h % 24;
          double middle = MaintenanceTimeline.baseThroughput(hourOfDay) + timeline.getOffset() + 3 * month;
          assertTrue(timeline.throughputAt(h) >= 0);
          assertTrue(timeline.throughputAt(h) >= middle - 50 && timeline.throughputAt(h) <= middle + 50);
          assertEquals(Math.floor(timeline.throughputAt(h)), timeline.throughputAt(h), "a whole number");
          double errorMiddle = MaintenanceTimeline.baseErrorRate(hourOfDay) + 0.1 * (timeline.getOffset() % 5);
          assertTrue(timeline.errorRateAt(h) >= 0);
          assertTrue(timeline.errorRateAt(h) >= errorMiddle - 0.5 - 1e-9
              && timeline.errorRateAt(h) <= errorMiddle + 0.5 + 1e-9);
        }
      }
    }
  }

  @Test
  void aMachineAndMonthAlwaysGiveTheSameValues() {
    MaintenanceTimeline first = new MaintenanceTimeline(3, 2026, 7);
    MaintenanceTimeline again = new MaintenanceTimeline(3, 2026, 7);
    assertEquals(first.getOffset(), again.getOffset());
    for (int h = 0; h < first.getHours(); h++) {
      assertEquals(first.throughputAt(h), again.throughputAt(h));
      assertEquals(first.errorRateAt(h), again.errorRateAt(h));
    }
    assertEquals(first.getBestHour(), again.getBestHour());
    assertEquals(first.getSecondHour(), again.getSecondHour());
  }

  @Test
  void machinesAndMonthsDiffer() {
    MaintenanceTimeline a = new MaintenanceTimeline(0, 2026, 12);
    MaintenanceTimeline b = new MaintenanceTimeline(1, 2026, 12);
    MaintenanceTimeline c = new MaintenanceTimeline(0, 2026, 11);
    int sameAsB = 0;
    int sameAsC = 0;
    for (int h = 0; h < 720; h++) {
      sameAsB += a.throughputAt(h) == b.throughputAt(h) ? 1 : 0;
      sameAsC += a.throughputAt(h) == c.throughputAt(h) ? 1 : 0;
    }
    assertTrue(sameAsB < 100, "only chance matches between machines: " + sameAsB);
    assertTrue(sameAsC < 100, "only chance matches between months: " + sameAsC);
  }

  // ---- fixed values: machine 0 (SortingLine), December 2026

  @Test
  void fixedValuesOfTheSortingLineInDecember2026() {
    MaintenanceTimeline timeline = new MaintenanceTimeline(0, 2026, 12);
    assertEquals(18, timeline.getOffset());
    assertEquals(744, timeline.getHours());
    assertEquals(83.0, timeline.throughputAt(0));
    assertEquals(1.856, timeline.errorRateAt(0), 1e-9);
    assertEquals(117.0, timeline.throughputAt(1));
    assertEquals(2.152, timeline.errorRateAt(1), 1e-9);
    assertEquals(125.0, timeline.throughputAt(743));
    assertEquals(2.035, timeline.errorRateAt(743), 1e-9);
  }

  @Test
  void fixedBestHoursOfTheSortingLineInDecember2026() {
    MaintenanceTimeline timeline = new MaintenanceTimeline(0, 2026, 12);
    assertEquals(461, timeline.getBestHour());
    assertEquals(64.0, timeline.throughputAt(461));
    assertEquals(2.419, timeline.errorRateAt(461), 1e-9);
    assertEquals(65.54816, timeline.score(461), 1e-6);
    assertEquals(3, timeline.getSecondHour());
    assertEquals(64.0, timeline.throughputAt(3));
    assertEquals(2.622, timeline.errorRateAt(3), 1e-9);
    assertEquals(65.67808, timeline.score(3), 1e-6);
  }

  // ---- the best hours

  @Test
  void bothBestHoursLieBetweenMidnightAndSixForAllMachinesAndMonths() {
    for (int year = 2025; year <= 2027; year++) {
      for (int machine = 0; machine < 6; machine++) {
        for (int month = 1; month <= 12; month++) {
          MaintenanceTimeline timeline = new MaintenanceTimeline(machine, year, month);
          String where = machine + "/" + year + "-" + month;
          assertTrue(MaintenanceTimeline.hourOfDay(timeline.getBestHour()) < 6, "best " + where);
          assertTrue(MaintenanceTimeline.hourOfDay(timeline.getSecondHour()) < 6, "second " + where);
          assertNotEquals(timeline.getBestHour(), timeline.getSecondHour());
          assertTrue(timeline.score(timeline.getBestHour()) <= timeline.score(timeline.getSecondHour()), where);
        }
      }
    }
  }

  @Test
  void theBestHourHasTheLowestScoreAndTheSecondTheNextLowest() {
    MaintenanceTimeline timeline = new MaintenanceTimeline(4, 2026, 9);
    double best = timeline.score(timeline.getBestHour());
    double second = timeline.score(timeline.getSecondHour());
    for (int h = 0; h < timeline.getHours(); h++) {
      if (h != timeline.getBestHour()) {
        assertTrue(timeline.score(h) >= best);
      }
      if (h != timeline.getBestHour() && h != timeline.getSecondHour()) {
        assertTrue(timeline.score(h) >= second);
      }
    }
  }

  @Test
  void theScoreUsesTheErrorRateAsAFraction() {
    MaintenanceTimeline timeline = new MaintenanceTimeline(0, 2026, 12);
    assertEquals(83.0 * (1 + 1.856 / 100), timeline.score(0), 1e-9);
  }
}
