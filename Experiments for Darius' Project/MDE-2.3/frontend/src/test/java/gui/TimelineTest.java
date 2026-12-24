package gui;

import gui.logic.ScheduleInput;
import gui.logic.Timeline;
import org.junit.jupiter.api.Test;

import java.time.YearMonth;
import java.util.List;
import java.util.stream.Collectors;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

class TimelineTest {

  private static final List<String> MONTHS =
      List.of("2026-12", "2027-01", "2027-02", "2027-03", "2027-04", "2027-06", "2027-09", "2028-02", "2030-11");

  private static String all(Timeline timeline) {
    return timeline.hours.stream().map(h -> h.day + " " + h.hour + " " + h.throughput + " " + h.errorMilliPercent)
        .collect(Collectors.joining("\n"));
  }

  @Test
  void hasOnePointPerHourAndTheBestHoursAtNight() {
    for (String key : ScheduleInput.machineKeys()) {
      for (String month : MONTHS) {
        String label = key + " " + month;
        Timeline timeline = Timeline.of(key, month);
        assertEquals(24 * YearMonth.parse(month).lengthOfMonth(), timeline.hours.size(), label);
        for (int i = 0; i < timeline.hours.size(); i++) {
          assertEquals(i / 24 + 1, timeline.hours.get(i).day, label);
          assertEquals(i % 24, timeline.hours.get(i).hour, label);
        }
        assertTrue(timeline.best.hour < 6 && timeline.second.hour < 6, label);
        assertTrue(timeline.best.score() <= timeline.second.score(), label);
        // against a second opinion: sorted by score, equal ones staying in order of time
        List<Timeline.Hour> ranked = timeline.hours.stream()
            .sorted((a, b) -> Integer.compare(a.score(), b.score())).toList();
        assertTrue(ranked.get(0) == timeline.best && ranked.get(1) == timeline.second, label);
        assertEquals(all(timeline), all(Timeline.of(key, month)), label);
      }
    }
    assertEquals(720, Timeline.of("highBay", "2027-04").hours.size());
  }

  /** The expected values were computed from SCH-9 and PLAN.md with a separate script. */
  @Test
  void givesTheFixedValuesOfTheBeltInMarch2027() {
    Timeline timeline = Timeline.of("conveyorBelt", "2027-03");

    assertEquals(744, timeline.hours.size());
    assertEquals(List.of("1 0 70 2789", "1 1 43 1949", "1 2 86 2559"), all(timeline).lines().limit(3).toList());
    assertTrue(all(timeline).endsWith("\n31 23 83 1807"));
    assertEquals(106006, timeline.hours.stream().mapToInt(h -> h.throughput).sum());
    assertEquals(1330101, timeline.hours.stream().mapToInt(h -> h.errorMilliPercent).sum());
    assertEquals("2027-03-29, 03:00\u201304:00: throughput 34, error rate 2.188 %",
        timeline.describe(timeline.best));
    assertEquals("2027-03-11, 05:00\u201306:00: throughput 34, error rate 2.260 %",
        timeline.describe(timeline.second));
  }

  @Test
  void seedsEveryMachineAndMonthOfItsOwn() {
    Timeline march = Timeline.of("conveyorBelt", "2027-03");
    assertTrue(!all(march).equals(all(Timeline.of("conveyorBelt", "2028-03"))));
    assertTrue(!all(march).equals(all(Timeline.of("vacuumGripper1", "2027-03"))));
  }

  @Test
  void knowsOnlyMachinesAndMonths() {
    assertNull(Timeline.of("oven", "2027-03"));
    assertNull(Timeline.of("highBay", ""));
    assertNull(Timeline.of("highBay", "2027-13"));
    assertEquals("0.007 %", Timeline.percent(7));
    assertEquals("12.050 %", Timeline.percent(12050));
  }
}
