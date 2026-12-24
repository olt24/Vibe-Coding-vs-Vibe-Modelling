/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SlotAdvisorTest {

  private static final int EIGHT = 8 * 60;
  private static final int SIXTEEN = 16 * 60;

  private static String[] suggested(int length, int start, int end) {
    int[] slots = SlotAdvisor.suggest(length, start, end);
    return new String[] {SlotAdvisor.text(slots[0], length, start, end),
        slots[1] < 0 ? "" : SlotAdvisor.text(slots[1], length, start, end)};
  }

  @Test
  void ac14WithTwoHours() {
    String[] slots = suggested(120, EIGHT, SIXTEEN);
    assertEquals("23:00–01:00, depletion 6 %", slots[0]);
    assertEquals("00:15–02:15, depletion 16 %", slots[1]);
  }

  @Test
  void ac14WithOneHour() {
    String[] slots = suggested(60, EIGHT, SIXTEEN);
    assertEquals("23:30–00:30, depletion 3 %", slots[0]);
    assertEquals("00:30–01:30, depletion 12 %", slots[1]);
  }

  @Test
  void theProfileFallsFromTheWindowToHalfwayOutsideIt() {
    assertEquals(100, SlotAdvisor.profile(EIGHT, EIGHT, SIXTEEN));
    assertEquals(100, SlotAdvisor.profile(12 * 60, EIGHT, SIXTEEN));
    assertEquals(100, SlotAdvisor.profile(SIXTEEN, EIGHT, SIXTEEN), "the window's end, u = 0");
    assertEquals(50, SlotAdvisor.profile(20 * 60, EIGHT, SIXTEEN));
    assertEquals(0, SlotAdvisor.profile(0, EIGHT, SIXTEEN));
    assertEquals(50, SlotAdvisor.profile(4 * 60, EIGHT, SIXTEEN));
    assertFalse(SlotAdvisor.isPeak(SIXTEEN, EIGHT, SIXTEEN), "the end is not part of the window");
    assertTrue(SlotAdvisor.isPeak(EIGHT, EIGHT, SIXTEEN));
  }

  @Test
  void aWindowMayWrapPastMidnight() {
    int start = 22 * 60;
    int end = 6 * 60;
    assertEquals(100, SlotAdvisor.profile(23 * 60, start, end));
    assertEquals(100, SlotAdvisor.profile(5 * 60 + 59, start, end));
    assertEquals(0, SlotAdvisor.profile(14 * 60, start, end));
    assertTrue(SlotAdvisor.isPeak(0, start, end));
    // the AC-14 day turned by 14 hours; of the two equally close alternatives the earlier is now
    // the one before the best slot
    String[] slots = suggested(60, start, end);
    assertEquals("13:30–14:30, depletion 3 %", slots[0]);
    assertEquals("12:30–13:30, depletion 13 %", slots[1]);
  }

  @Test
  void equalStartAndEndMakeTheWholeDayPeak() {
    for (int minute = 0; minute < 1440; minute += 37) {
      assertEquals(100, SlotAdvisor.profile(minute, EIGHT, EIGHT));
      assertTrue(SlotAdvisor.isPeak(minute, EIGHT, EIGHT));
    }
    // every slot is alike: the closest to the window wins, then the earlier start
    int[] slots = SlotAdvisor.suggest(60, EIGHT, EIGHT);
    assertEquals(100, SlotAdvisor.depletion(slots[0], 60, EIGHT, EIGHT));
    assertEquals("07:00", SlotAdvisor.time(slots[0]));
    assertEquals(0, SlotAdvisor.distance(slots[0], 60, EIGHT, EIGHT));
    assertEquals(-1, slots[1], "the alternative is the best slot");
  }

  @Test
  void anInvalidDurationCountsAsOneHourAndALongOneAsADay() {
    for (String wrong : new String[] {null, "", "0", "-5", "1.5", "x"}) {
      assertEquals(60, SlotAdvisor.slotLength(wrong, "MINUTES"), "" + wrong);
      assertEquals(60, SlotAdvisor.slotLength(wrong, "HOURS"), "" + wrong);
    }
    assertEquals(60, SlotAdvisor.slotLength("30", ""));
    assertEquals(30, SlotAdvisor.slotLength("30", "MINUTES"));
    assertEquals(120, SlotAdvisor.slotLength("2", "HOURS"));
    assertEquals(1440, SlotAdvisor.slotLength("30", "HOURS"));
    assertEquals(1440, SlotAdvisor.slotLength("2147483647", "HOURS"));
    // a day-long slot: all alike, so the closest to the window, and shown once
    int[] whole = SlotAdvisor.suggest(1440, EIGHT, SIXTEEN);
    assertEquals("08:00", SlotAdvisor.time(whole[0]));
    assertEquals(-1, whole[1]);
  }

  @Test
  void readsWhatATimeInputHandsOver() {
    assertEquals(EIGHT, SlotAdvisor.minute("08:00"));
    assertEquals(23 * 60 + 30, SlotAdvisor.minute("1970-01-01T23:30:00"));
    assertEquals(-1, SlotAdvisor.minute(""));
    assertEquals(-1, SlotAdvisor.minute(null));
    assertEquals(96, SlotAdvisor.samples().size());
  }

  /** Rating by whole sums must agree with the mean of p as the rule states it. */
  @Test
  void theBestSlotHasTheLeastMeanForOtherWindows() {
    for (int[] window : new int[][] {{60, 125}, {13 * 60 + 7, 2 * 60 + 3}, {0, 1439}, {700, 701}}) {
      for (int length : new int[] {1, 45, 600}) {
        int[] slots = SlotAdvisor.suggest(length, window[0], window[1]);
        double best = mean(slots[0], length, window);
        for (int slot = 0; slot < 1440; slot += 15) {
          assertTrue(best <= mean(slot, length, window) + 1e-9);
        }
        if (slots[1] >= 0) {
          assertTrue(mean(slots[1], length, window) <= best + 10 + 1e-9);
          assertTrue(SlotAdvisor.distance(slots[1], length, window[0], window[1])
              <= SlotAdvisor.distance(slots[0], length, window[0], window[1]));
        }
      }
    }
  }

  private static double mean(int slot, int length, int[] window) {
    double sum = 0;
    for (int i = 0; i < length; i++) {
      sum += SlotAdvisor.profile((slot + i) % 1440, window[0], window[1]);
    }
    return sum / length;
  }
}
