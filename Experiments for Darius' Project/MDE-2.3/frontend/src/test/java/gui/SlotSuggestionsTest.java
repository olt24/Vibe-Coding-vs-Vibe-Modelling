package gui;

import gui.logic.SlotSuggestions;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SlotSuggestionsTest {

  private static final int EIGHT = 8 * 60;
  private static final int SIXTEEN = 16 * 60;

  private static SlotSuggestions suggest(String duration, String unit) {
    // as the time inputs pass the window on
    return SlotSuggestions.of("1970-01-01T08:00:00", "1970-01-01T16:00:00", duration, unit);
  }

  @Test
  void suggestsTheSlotsOfTwoHoursWithTheDefaultWindow() {
    SlotSuggestions slots = suggest("120", "MINUTES");

    assertEquals("Best slot: 23:00\u201301:00, 6 % depletion", slots.bestText());
    assertTrue(slots.hasAlternative());
    // 21:45 lies as close to the window; the earlier time of day wins
    assertEquals("Alternative: 00:15\u201302:15, 16 % depletion", slots.alternativeText());
    assertEquals(slots.bestText(), suggest("2", "HOURS").bestText());
  }

  @Test
  void suggestsTheSlotsOfOneHourWithTheDefaultWindow() {
    SlotSuggestions slots = suggest("60", "MINUTES");

    assertEquals("Best slot: 23:30\u201300:30, 3 % depletion", slots.bestText());
    assertEquals("Alternative: 00:30\u201301:30, 12 % depletion", slots.alternativeText());
    assertEquals("23:30", slots.bestTime());
    assertEquals("00:30", slots.alternativeTime());
  }

  @Test
  void fallsFromTheWindowEdgesToZeroHalfway() {
    assertEquals(100.0, SlotSuggestions.throughput(EIGHT, SIXTEEN, EIGHT));
    assertEquals(100.0, SlotSuggestions.throughput(EIGHT, SIXTEEN, SIXTEEN - 1));
    assertEquals(100.0, SlotSuggestions.throughput(EIGHT, SIXTEEN, SIXTEEN));
    assertEquals(50.0, SlotSuggestions.throughput(EIGHT, SIXTEEN, 20 * 60));
    assertEquals(0.0, SlotSuggestions.throughput(EIGHT, SIXTEEN, 0));
    assertEquals(50.0, SlotSuggestions.throughput(EIGHT, SIXTEEN, 4 * 60));

    List<Double> profile = SlotSuggestions.profile(EIGHT, SIXTEEN);
    assertEquals(96, profile.size());
    assertEquals(96, SlotSuggestions.profileTimes().size());
    assertEquals("23:45", SlotSuggestions.profileTimes().get(95));
    assertEquals(32, SlotSuggestions.windowProfile(EIGHT, SIXTEEN).stream().filter(v -> v == 100.0).count());
  }

  @Test
  void letsTheWindowRunPastMidnight() {
    int from = 22 * 60;
    int to = 6 * 60;
    assertEquals(100.0, SlotSuggestions.throughput(from, to, 23 * 60));
    assertEquals(100.0, SlotSuggestions.throughput(from, to, to - 1));
    assertEquals(0.0, SlotSuggestions.throughput(from, to, 14 * 60));

    // the default case turned by 14 hours
    SlotSuggestions slots = SlotSuggestions.of("22:00", "06:00", "120", "MINUTES");
    assertEquals("Best slot: 13:00\u201315:00, 6 % depletion", slots.bestText());
    assertEquals(16, slots.alternativePercent);
    // here the earlier time of day of the two equally close slots is the one before the middle
    assertEquals("11:45", slots.alternativeTime());
  }

  @Test
  void coversTheWholeDayWhenStartEqualsEnd() {
    for (int minute = 0; minute < 1440; minute++) {
      assertEquals(100.0, SlotSuggestions.throughput(EIGHT, EIGHT, minute));
    }

    SlotSuggestions slots = SlotSuggestions.of("08:00", "08:00", "60", "MINUTES");
    assertEquals(100, slots.bestPercent);
    // distance 0: a slot that ends or starts at 08:00; 07:00 is the earlier one
    assertEquals("07:00", slots.bestTime());
    assertFalse(slots.hasAlternative());
  }

  @Test
  void takesAnHourForAnInvalidDurationAndAtMostADay() {
    for (String duration : List.of("", "0", "-5", "1.5", "abc", "99999999999")) {
      assertEquals(60, SlotSuggestions.slotLength(duration, "MINUTES"), duration);
    }
    assertEquals(60, SlotSuggestions.slotLength(null, "MINUTES"));
    assertEquals(60, SlotSuggestions.slotLength("30", "DAYS"));
    assertEquals(90, SlotSuggestions.slotLength("90", "MINUTES"));
    assertEquals(180, SlotSuggestions.slotLength("3", "HOURS"));
    assertEquals(1440, SlotSuggestions.slotLength("5000", "MINUTES"));
    assertEquals(1440, SlotSuggestions.slotLength("100", "HOURS"));
    assertEquals(1440, SlotSuggestions.slotLength("2147483647", "HOURS"));
    assertEquals("Best slot: 23:30\u201300:30, 3 % depletion", suggest("", "MINUTES").bestText());

    SlotSuggestions day = suggest("1440", "MINUTES");
    // every slot of a day has the same depletion; the closest to the window wins
    assertEquals("08:00", day.bestTime());
    assertFalse(day.hasAlternative());
  }

  @Test
  void asksForTwoTimesOfDay() {
    assertNull(SlotSuggestions.of("", "16:00", "60", "MINUTES"));
    assertNull(SlotSuggestions.of("08:00", null, "60", "MINUTES"));
    assertEquals(-1, SlotSuggestions.minuteOfDay("24:00"));
    assertEquals(1439, SlotSuggestions.minuteOfDay("1970-01-01T23:59:00"));
  }

  /** Steps 1 to 4 with floating point means, as a second opinion on the whole-number sums. */
  @Test
  void agreesWithADirectComputation() {
    int[][] windows = {{EIGHT, SIXTEEN}, {1320, 360}, {0, 1}, {1, 0}, {615, 615}, {75, 1000}};
    for (int[] window : windows) {
      for (int length : new int[] {1, 7, 60, 480, 961, 1440}) {
        double[] means = new double[96];
        int[] distances = new int[96];
        int best = 0;
        for (int i = 0; i < 96; i++) {
          double sum = 0;
          for (int m = 0; m < length; m++) {
            sum += SlotSuggestions.throughput(window[0], window[1], (i * 15 + m) % 1440);
          }
          means[i] = sum / length;
          distances[i] = Math.min(Math.floorMod(window[0] - i * 15 - length, 1440),
              Math.floorMod(i * 15 - window[1], 1440));
          if (means[i] < means[best] - 1e-7 || means[i] < means[best] + 1e-7 && distances[i] < distances[best]) {
            best = i;
          }
        }
        int alternative = -1;
        for (int i = 0; i < 96; i++) {
          if (means[i] <= means[best] + 10 + 1e-7 && (alternative < 0 || distances[i] < distances[alternative])) {
            alternative = i;
          }
        }
        SlotSuggestions slots = new SlotSuggestions(window[0], window[1], length);
        String label = window[0] + "-" + window[1] + " " + length;
        assertEquals(best * 15, slots.bestStart, label);
        assertEquals(alternative * 15, slots.alternativeStart, label);
        assertEquals(means[best], slots.bestPercent, 0.5 + 1e-7, label);
      }
    }
  }
}
