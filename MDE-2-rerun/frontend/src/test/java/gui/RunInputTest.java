package gui;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The meaning of the entries of the run parameter form (SRS Table 3.2). */
class RunInputTest {

  private static void assertRange(String kind, String[] allowed, String[] refused) {
    for (String text : allowed) {
      assertTrue(RunInput.isValid(kind, text), kind + " should allow '" + text + "'");
    }
    for (String text : refused) {
      assertFalse(RunInput.isValid(kind, text), kind + " should refuse '" + text + "'");
    }
  }

  @Test
  void acceptsExactlyTheRangesOfTable32() {
    assertRange(RunInput.DAYS, new String[] {"0", "365", " 7 "},
        new String[] {"366", "-1", "1.0", "", "a", "1e2", null});
    assertRange(RunInput.HOURS, new String[] {"0", "23"}, new String[] {"24", "2h"});
    assertRange(RunInput.MINUTES, new String[] {"0", "59"}, new String[] {"60", "5 5"});
    assertRange(RunInput.SPEED, new String[] {"1", "500"}, new String[] {"0", "501", "2.5", "9999999999"});
    assertRange(RunInput.INTERVAL, new String[] {"1", "1.0", "5.0", "2,5"},
        new String[] {"0.9", "5.1", "1.25", "1.", ".5", "1.5.1", "NaN"});
    assertRange(RunInput.MULTIPLIER, new String[] {"0.5", "1", "2.0"}, new String[] {"0.4", "2.1", "2.5", "1.50"});
  }

  @Test
  void readsDecimals() {
    assertEquals(2.5, RunInput.decimal("2,5"));
    assertEquals(1.0, RunInput.decimal("1"));
    assertEquals(0.7, RunInput.decimal(" 0.7 "));
  }

  @Test
  void showsTAndTheRealDuration() {
    assertEquals("T = 150 min", RunInput.durationText("0", "2", "30"));
    assertEquals("Real duration: 4500 s", RunInput.realDurationText("0", "2", "30", "2"));
    assertEquals("T = 151 min", RunInput.durationText("0", "2", "31"));
    assertEquals("Real duration: 4530 s", RunInput.realDurationText("0", "2", "31", "2"));
    assertEquals("Real duration: 1285.7 s", RunInput.realDurationText("0", "2", "30", "7"));
    assertEquals("Real duration: 0.1 s", RunInput.realDurationText("0", "0", "1", "500"));
    assertEquals("Real duration: 31536000 s", RunInput.realDurationText("365", "0", "0", "1"));
  }

  @Test
  void showsNoDurationForEntriesThatGiveNone() {
    assertEquals("T = -", RunInput.durationText("0", "", "30"));
    assertEquals("Real duration: -", RunInput.realDurationText("0", "", "30", "2"));
    assertEquals("Real duration: -", RunInput.realDurationText("0", "2", "30", "0"));
    assertEquals("T = 0 min is not allowed: 1 min to 365 days", RunInput.durationText("0", "0", "0"));
    assertEquals("T = 525601 min is not allowed: 1 min to 365 days", RunInput.durationText("365", "0", "1"));
    assertFalse(RunInput.isDurationValid("365", "0", "1"));
    assertTrue(RunInput.isDurationValid("365", "0", "0"));
  }
}
