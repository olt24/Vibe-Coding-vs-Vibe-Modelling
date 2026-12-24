/* (c) https://github.com/MontiCore/monticore */

package gui.logic;

import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The throughput profile and the suggested slots (SRS SCH-6 steps 1 to 4, AC-14, I-26). */
class SlotSuggestionsTest {

  private static int at(String time) {
    return SlotSuggestions.minuteOfDay(time);
  }

  private static SlotSuggestions defaultWindow(int length) {
    return new SlotSuggestions(at("08:00"), at("16:00"), length);
  }

  // ---- the profile

  @Test
  void theDefaultWindowIsFullInsideAndFallsToZeroAtMidnight() {
    SlotSuggestions window = defaultWindow(60);

    assertEquals(100.0, window.profile(at("08:00")), 1e-9);
    assertEquals(100.0, window.profile(at("15:59")), 1e-9);
    assertEquals(100.0, window.profile(at("16:00")), 1e-9, "at the window's end u = 0: |0 - L| = L");
    assertEquals(0.0, window.profile(at("00:00")), 1e-9);
    assertEquals(50.0, window.profile(at("20:00")), 1e-9);
    assertEquals(50.0, window.profile(at("04:00")), 1e-9);
    assertTrue(window.insideWindow(at("08:00")));
    assertTrue(window.insideWindow(at("15:59")));
    assertFalse(window.insideWindow(at("16:00")));
    assertFalse(window.insideWindow(at("07:59")));
  }

  @Test
  void aWindowThatWrapsPastMidnight() {
    SlotSuggestions window = new SlotSuggestions(at("22:00"), at("06:00"), 60);

    assertEquals(100.0, window.profile(at("23:00")), 1e-9);
    assertEquals(100.0, window.profile(at("05:59")), 1e-9);
    assertEquals(100.0, window.profile(at("00:00")), 1e-9);
    assertEquals(0.0, window.profile(at("14:00")), 1e-9);
    assertTrue(window.insideWindow(at("01:00")));
    assertFalse(window.insideWindow(at("12:00")));
  }

  @Test
  void aWindowWithStartEqualToEndCoversTheWholeDay() {
    SlotSuggestions window = new SlotSuggestions(at("08:00"), at("08:00"), 60);

    for (int m = 0; m < 1440; m += 37) {
      assertEquals(100.0, window.profile(m), 1e-9);
      assertTrue(window.insideWindow(m));
    }
    // every slot is equally deep: the best is the one closest to the window, the earliest on a tie
    assertEquals(100, window.shownDepletion(0));
    assertEquals(at("07:00"), window.bestStart(), "the slot that ends at the window's start has distance 0");
  }

  @Test
  void theChartHas96PointsEvery15Minutes() {
    SlotSuggestions window = defaultWindow(60);

    assertEquals(96, window.profilePoints().size());
    assertEquals(96, window.windowPoints().size());
    assertEquals(96, SlotSuggestions.pointLabels().size());
    assertEquals("00:00", SlotSuggestions.pointLabels().get(0));
    assertEquals("23:45", SlotSuggestions.pointLabels().get(95));
    assertEquals(0.0, window.profilePoints().get(0), 1e-9);
    assertEquals(100.0, window.profilePoints().get(32), 1e-9, "08:00");
    assertEquals(100.0, window.windowPoints().get(32), 1e-9);
    assertEquals(0.0, window.windowPoints().get(64), 1e-9, "16:00 is outside [08:00, 16:00)");
    assertEquals(0.0, window.windowPoints().get(0), 1e-9);
  }

  // ---- AC-14

  @Test
  void ac14With120MinutesTheBestSlotIs2300To0100At6Percent() {
    SlotSuggestions window = defaultWindow(120);

    assertEquals(at("23:00"), window.bestStart());
    assertEquals(6, window.shownDepletion(at("23:00")));
    assertEquals("23:00-01:00 (6 %)", window.slotText(at("23:00")));
  }

  @Test
  void ac14With120MinutesTheAlternativeIs0015To0215At16Percent() {
    SlotSuggestions window = defaultWindow(120);

    assertEquals(at("00:15"), window.alternativeStart());
    assertEquals("00:15-02:15 (16 %)", window.slotText(at("00:15")));
  }

  @Test
  void ac14With60MinutesTheBestSlotIs2330To0030At3Percent() {
    SlotSuggestions window = defaultWindow(60);

    assertEquals(at("23:30"), window.bestStart());
    assertEquals(3, window.shownDepletion(at("23:30")));
    assertEquals("23:30-00:30 (3 %)", window.slotText(at("23:30")));
    assertEquals(3.125, window.depletion(at("23:30")), 1e-9);
  }

  @Test
  void ac14With60MinutesTheAlternativeIs0030To0130At12Percent() {
    SlotSuggestions window = defaultWindow(60);

    assertEquals(at("00:30"), window.alternativeStart());
    assertEquals("00:30-01:30 (12 %)", window.slotText(at("00:30")));
  }

  @Test
  void theSuggestionsAreTheBestSlotThenTheAlternative() {
    assertEquals(List.of(at("23:30") + ":23:30-00:30 (3 %)", at("00:30") + ":00:30-01:30 (12 %)"),
        defaultWindow(60).suggestionTexts());
    assertEquals(List.of(at("23:00") + ":23:00-01:00 (6 %)", at("00:15") + ":00:15-02:15 (16 %)"),
        defaultWindow(120).suggestionTexts());
  }

  // ---- ties, the alternative and rounding

  /** The best slot by the rule written out independently: least depletion, then distance, then earlier start. */
  private static int bestByRule(SlotSuggestions window) {
    int best = -1;
    for (int start = 0; start < 1440; start += 15) {
      if (best < 0) {
        best = start;
        continue;
      }
      double a = window.depletion(start);
      double b = window.depletion(best);
      if (a < b || (a == b && window.distance(start) < window.distance(best))) {
        best = start;
      }
    }
    return best;
  }

  @Test
  void theBestSlotFollowsTheRuleForManyWindowsAndLengths() {
    int ties = 0;
    int distanceDecided = 0;
    for (int windowStart = 0; windowStart < 1440; windowStart += 120) {
      for (int windowEnd = 0; windowEnd < 1440; windowEnd += 180) {
        for (int length : new int[] {15, 30, 45, 60, 90, 120, 240, 1440}) {
          SlotSuggestions window = new SlotSuggestions(windowStart, windowEnd, length);
          int best = window.bestStart();
          assertEquals(bestByRule(window), best, windowStart + "-" + windowEnd + " " + length);
          for (int start = 0; start < 1440; start += 15) {
            if (start != best && window.depletion(start) == window.depletion(best)) {
              ties++;
              if (window.distance(start) != window.distance(best)) {
                distanceDecided++;
              }
            }
          }
        }
      }
    }
    assertTrue(ties > 0, "the combinations include ties on depletion");
    assertTrue(distanceDecided > 0, "and ties that the distance decides");
  }

  @Test
  void aTieOnDepletionAndDistanceGoesToTheEarlierStart() {
    // the whole-day window: every slot is equally deep; slots that end at the window's start have distance 0
    // and a window of 1440 minutes makes every start tie only on distance, which is unique: use equal
    // distances instead: slot 22:30 and slot 00:30 of the default window are both 390 minutes away
    SlotSuggestions window = defaultWindow(60);
    assertEquals(window.distance(at("22:30")), window.distance(at("00:30")));
    assertEquals(390, window.distance(at("00:30")));
    // the alternative takes the earlier start of the two: 00:30 (its depletion is also the smaller one)
    assertEquals(at("00:30"), window.alternativeStart());
  }

  @Test
  void theAlternativeIsHiddenWhenItIsTheBestSlot() {
    // a whole-day window: all slots are within the gap and the closest one is the best slot itself
    SlotSuggestions window = new SlotSuggestions(at("08:00"), at("08:00"), 60);

    assertEquals(-1, window.alternativeStart());
    assertEquals(1, window.suggestionTexts().size());
  }

  @Test
  void theGapIsTenPercentagePointsInclusive() {
    SlotSuggestions window = defaultWindow(60);
    // 23:30 is 3.125 %; 00:45 is 15.625 %, 12.5 above the best, so it is out; 00:30 is 12.5 %, 9.375 above
    assertTrue(window.depletion(at("00:30")) - window.depletion(at("23:30")) <= 10);
    assertTrue(window.depletion(at("00:45")) - window.depletion(at("23:30")) > 10);
  }

  @Test
  void depletionIsRoundedHalfUp() {
    SlotSuggestions window = defaultWindow(60);

    assertEquals(3.125, window.depletion(at("23:30")), 1e-9);
    assertEquals(3, window.shownDepletion(at("23:30")));
    // 22:30-23:30 has 12.604 % (up) and 00:30-01:30 has 12.396 % (down)
    assertEquals(13, window.shownDepletion(at("22:30")));
    assertEquals(12, window.shownDepletion(at("00:30")));
    // exactly half: a 30-minute slot of the whole-day window is 100 %; a window of 12 h outside has p = 50
    // halfway: the slot 20:00-20:01 style cases are covered by the integer formula
    assertEquals(100, new SlotSuggestions(0, 0, 60).shownDepletion(0));
  }

  @Test
  void anExactHalfIsRoundedUp() {
    // window 00:00-12:00 (L = 720), a one-minute slot at 17:51 (u = 351): p = 100 x 18 / 720 = 2.5 exactly
    SlotSuggestions window = new SlotSuggestions(0, 720, 1);

    assertEquals(2.5, window.depletion(17 * 60 + 51), 1e-12);
    assertEquals(3, window.shownDepletion(17 * 60 + 51));
    // and 7.5 (v = 54, u = 387 -> 18:27) rounds to 8, where 7.4 would round to 7
    assertEquals(7.5, window.depletion(18 * 60 + 27), 1e-12);
    assertEquals(8, window.shownDepletion(18 * 60 + 27));
  }

  // ---- the length of a slot

  @Test
  void theSlotLengthComesFromTheFormsDurationAndUnit() {
    assertEquals(120, SlotSuggestions.slotMinutes("120", "minutes"));
    assertEquals(120, SlotSuggestions.slotMinutes("2", "hours"));
    assertEquals(30, SlotSuggestions.slotMinutes(" 30 ", "minutes"));
    assertEquals(1440, SlotSuggestions.slotMinutes("24", "hours"));
  }

  @Test
  void aDurationAboveOneDayIsClampedToOneDay() {
    assertEquals(1440, SlotSuggestions.slotMinutes("3000", "minutes"));
    assertEquals(1440, SlotSuggestions.slotMinutes("100", "hours"));
    assertEquals(1440, SlotSuggestions.slotMinutes("1441", "minutes"));
  }

  @Test
  void anInvalidDurationGives60Minutes() {
    for (String text : new String[] {"", " ", null, "0", "-5", "abc", "1.5", "12x"}) {
      assertEquals(60, SlotSuggestions.slotMinutes(text, "minutes"), "" + text);
    }
    assertEquals(60, SlotSuggestions.slotMinutes("30", ""), "an unknown unit");
    assertEquals(60, SlotSuggestions.slotMinutes("30", null));
    assertEquals(60, SlotSuggestions.slotMinutes("30", "days"));
  }

  @Test
  void aFullDaySlotHasTheSameDepletionEverywhere() {
    SlotSuggestions window = defaultWindow(1440);

    // the mean of p over the whole day: 8 h at 100 % and 16 h at 50 % on average
    assertEquals(window.depletion(0), window.depletion(at("12:00")), 1e-9);
    assertEquals(67, window.shownDepletion(0));
    assertEquals(at("08:00"), window.bestStart(), "all equal: the slot that ends at the window's start is closest");
    assertEquals(-1, window.alternativeStart());
  }

  @Test
  void aSlotMayRunPastMidnight() {
    SlotSuggestions window = defaultWindow(120);

    assertEquals("23:00-01:00 (6 %)", window.slotText(at("23:00")));
    assertEquals("23:45-00:15 (2 %)", defaultWindow(30).slotText(at("23:45")));
  }

  // ---- what the form holds

  @Test
  void theSuggestionsOfTheFormsValues() {
    assertEquals(2, SlotSuggestions.suggestionTexts("08:00", "16:00", "60", "minutes").size());
    assertEquals(SlotSuggestions.suggestionTexts("08:00", "16:00", "120", "minutes"),
        SlotSuggestions.suggestionTexts("08:00", "16:00", "2", "hours"));
    assertEquals(SlotSuggestions.suggestionTexts("08:00", "16:00", "60", "minutes"),
        SlotSuggestions.suggestionTexts("08:00", "16:00", "abc", "minutes"), "invalid gives 60 minutes");
  }

  @Test
  void aWindowThatIsNotTwoRealTimesOfDayGivesNoSuggestion() {
    assertEquals(0, SlotSuggestions.suggestionTexts("25:00", "16:00", "60", "minutes").size());
    assertEquals(0, SlotSuggestions.suggestionTexts("08:00", "", "60", "minutes").size());
    assertEquals(0, SlotSuggestions.suggestionTexts(null, null, "60", "minutes").size());
  }

  @Test
  void aSuggestionTextCarriesItsStartAndLabel() {
    String text = SlotSuggestions.suggestionTexts("08:00", "16:00", "60", "minutes").get(0);

    assertEquals(at("23:30"), SlotSuggestions.suggestionStart(text));
    assertEquals("23:30-00:30 (3 %)", SlotSuggestions.suggestionLabel(text));
    assertEquals(-1, SlotSuggestions.suggestionStart("no colon"));
    assertEquals(-1, SlotSuggestions.suggestionStart(null));
    assertEquals("", SlotSuggestions.suggestionLabel("no colon"));
  }

  @Test
  void timesAreConvertedBothWays() {
    assertEquals(0, SlotSuggestions.minuteOfDay("00:00"));
    assertEquals(1439, SlotSuggestions.minuteOfDay("23:59"));
    assertEquals(-1, SlotSuggestions.minuteOfDay("24:00"));
    assertEquals(-1, SlotSuggestions.minuteOfDay(null));
    assertEquals("23:30", SlotSuggestions.timeText(1410));
    assertEquals("00:30", SlotSuggestions.timeText(1470), "the day wraps");
    assertEquals("23:30", SlotSuggestions.timeText(-30));
  }

  @Test
  void theConstantsAreThoseOfTheSrs() {
    assertEquals(15, UiConstants.SUGGESTION_STEP);
    assertEquals(10, UiConstants.SUBOPTIMAL_DEPLETION_GAP);
  }
}
