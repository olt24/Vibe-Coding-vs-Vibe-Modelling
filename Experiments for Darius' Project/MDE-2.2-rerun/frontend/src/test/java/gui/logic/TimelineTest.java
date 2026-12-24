/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class TimelineTest {

  /** Year, month and days of the month. */
  private static final int[][] MONTHS = {{2026, 4, 30}, {2026, 12, 31}, {2027, 1, 31}, {2027, 2, 28},
      {2028, 2, 29}, {2026, 6, 30}, {2030, 9, 30}, {1999, 7, 31}};

  @Test
  void everyMachineHasOnePointPerHourAndBothBestHoursAtNight() {
    for (int machine = 0; machine < 6; machine++) {
      for (int[] month : MONTHS) {
        Timeline timeline = new Timeline(machine, month[0], month[1]);
        String which = "machine " + machine + " " + month[0] + "-" + month[1];
        assertEquals(month[2] * 24, timeline.hours(), which);
        assertTrue(timeline.offset >= 0 && timeline.offset <= 29, which);
        int[] best = timeline.bestHours();
        assertTrue(best[0] % 24 < 6 && best[1] % 24 < 6, which);
        assertTrue(timeline.score(best[0]) < timeline.score(best[1]), which);
        for (int i = 0; i < timeline.hours(); i++) {
          int hour = i % 24;
          double base = (hour < 6 ? 60 : hour < 12 ? 140 : hour < 18 ? 180 : 100) + timeline.offset + 3 * month[1];
          double noise = timeline.throughput[i] - base;
          assertTrue(noise >= -50 && noise <= 50 && noise == Math.floor(noise), which + " hour " + i);
          double errorBase = (hour < 6 ? 2 : hour < 18 ? 1 : 1.5) + 0.1 * (timeline.offset % 5);
          assertTrue(Math.abs(timeline.errorRate[i] - errorBase) <= 0.5 + 1e-9, which + " hour " + i);
          assertTrue(i == best[0] || timeline.score(i) >= timeline.score(best[0]), which);
          assertTrue(i == best[0] || i == best[1] || timeline.score(i) >= timeline.score(best[1]), which);
        }
        Timeline again = new Timeline(machine, month[0], month[1]);
        assertArrayEquals(timeline.throughput, again.throughput, which);
        assertArrayEquals(timeline.errorRate, again.errorRate, which);
        assertArrayEquals(best, again.bestHours(), which);
      }
    }
    assertEquals(720, new Timeline(0, 2026, 4).hours());
  }

  /** Computed independently from the rules for conveyorBelt, the third machine, in April 2026. */
  @Test
  void givesTheExpectedValuesForOneMachineAndMonth() {
    Timeline timeline = new Timeline(2, 2026, 4);
    assertEquals(5, timeline.offset);
    assertEquals(90, timeline.throughput[0]);
    assertEquals(127, timeline.throughput[1]);
    assertEquals(118, timeline.throughput[2]);
    assertEquals(2.261, timeline.errorRate[0], 1e-9);
    assertEquals(1.777, timeline.errorRate[1], 1e-9);
    assertEquals(1.902, timeline.errorRate[2], 1e-9);
    double throughput = 0;
    double errors = 0;
    for (int i = 0; i < timeline.hours(); i++) {
      throughput += timeline.throughput[i];
      errors += timeline.errorRate[i];
    }
    assertEquals(99392, throughput);
    assertEquals(995.169, errors, 1e-6);
    assertArrayEquals(new int[] {194, 648}, timeline.bestHours());
    assertEquals("Best hour: 2026-04-09, 02:00–03:00, throughput 28 pkg/h, error rate 2.03 %",
        Timeline.line("conveyorBelt", "2026-04-17", 0));
    assertEquals("Second-best hour: 2026-04-28, 00:00–01:00, throughput 28 pkg/h, error rate 2.05 %",
        Timeline.line("conveyorBelt", "2026-04-01", 1));
    assertEquals("Draft: ConveyorBelt #1, 2026-04-09 02:00–03:00", Timeline.draft("conveyorBelt",
        "2026-04-17", 0));
    assertEquals("April 2026, ConveyorBelt #1", Timeline.title("conveyorBelt", "2026-04-17"));
  }

  @Test
  void writesRatesAndTheLastHourOfADay() {
    assertEquals("0.00 %", Timeline.percent(0));
    assertEquals("2.05 %", Timeline.percent(2.0500000001));
    assertEquals("1.10 %", Timeline.percent(1.0999999999));
    assertEquals("23:00–00:00", new Timeline(0, 2026, 4).range(47));
  }
}
