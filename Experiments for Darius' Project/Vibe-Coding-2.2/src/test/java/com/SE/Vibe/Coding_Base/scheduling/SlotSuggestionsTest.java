package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.SE.Vibe.Coding_Base.scheduling.SlotSuggestions.Result;
import com.SE.Vibe.Coding_Base.scheduling.SlotSuggestions.Slot;
import org.junit.jupiter.api.Test;

class SlotSuggestionsTest {

	private static final int DEFAULT_START = 8 * 60;
	private static final int DEFAULT_END = 16 * 60;

	private static Result defaults(int minutes) {
		return SlotSuggestions.compute(minutes, DEFAULT_START, DEFAULT_END);
	}

	private static void assertSlot(Slot slot, String start, String end, long wholePercent) {
		assertNotNull(slot);
		assertEquals(start, SlotSuggestions.format(slot.start()));
		assertEquals(end, SlotSuggestions.format(slot.end()));
		assertEquals(wholePercent, Math.round(slot.depletionPercent()), "depletion " + slot.depletionPercent());
	}

	@Test
	void ac14With120MinutesBestSlotIs2300To0100At6AndTheAlternativeIs0015To0215At16() {
		Result r = defaults(120);
		assertSlot(r.best(), "23:00", "01:00", 6);
		assertEquals(6.25, r.best().depletionPercent(), 0.005);
		assertSlot(r.alternative(), "00:15", "02:15", 16);
		assertEquals(15.52, r.alternative().depletionPercent(), 0.005);
	}

	@Test
	void ac14With60MinutesBestSlotIs2330To0030At3AndTheAlternativeIs0030To0130At12() {
		Result r = defaults(60);
		assertSlot(r.best(), "23:30", "00:30", 3);
		assertEquals(3.13, r.best().depletionPercent(), 0.005);
		assertSlot(r.alternative(), "00:30", "01:30", 12);
		assertEquals(12.4, r.alternative().depletionPercent(), 0.01);
	}

	@Test
	void theProfileIs100InsideTheWindowAndFallsToZeroHalfwayAroundTheClock() {
		double[] p = defaults(60).profile();
		assertEquals(1440, p.length);
		assertEquals(100, p[8 * 60]);
		assertEquals(100, p[12 * 60]);
		assertEquals(100, p[16 * 60 - 1]);
		assertEquals(100, p[16 * 60]); // u = 0 just after the window
		assertEquals(0, p[0]); // u = 480 = L / 2
		assertEquals(99.79, p[8 * 60 - 1], 0.01); // u = 959: 958 / 960
		assertEquals(50, p[16 * 60 + 240], 0.01); // u = 240: |480 - 960| / 960
		assertEquals(50, p[8 * 60 - 240], 0.01); // u = 720: |1440 - 960| / 960 = 50 %
	}

	@Test
	void aWindowThatWrapsPastMidnightIsHandled() {
		Result r = SlotSuggestions.compute(60, 22 * 60, 6 * 60);
		double[] p = r.profile();
		assertEquals(100, p[23 * 60]);
		assertEquals(100, p[0]);
		assertEquals(100, p[5 * 60 + 59]);
		assertEquals(100, p[6 * 60]); // just after the window
		assertEquals(0, p[14 * 60]); // halfway between the window's end and its start
		assertEquals(99.79, p[22 * 60 - 1], 0.01); // just before the window starts
		assertSlot(r.best(), "13:30", "14:30", 3);
	}

	@Test
	void aWholeDayWindowIsAlways100AndTheFirstClosestSlotWins() {
		Result r = SlotSuggestions.compute(60, 0, 0);
		for (double v : r.profile()) {
			assertEquals(100, v);
		}
		assertSlot(r.best(), "00:00", "01:00", 100);
		assertNull(r.alternative());
		Result same = SlotSuggestions.compute(60, 9 * 60, 9 * 60);
		assertEquals(100, same.best().depletionPercent());
	}

	@Test
	void aDurationOfAWholeDayGivesEverySlotTheSameDepletion() {
		Result r = defaults(SlotSuggestions.minutes("3000", "minutes"));
		assertEquals(1440, r.durationMinutes());
		assertEquals("08:00", SlotSuggestions.format(r.best().start()));
		assertEquals("08:00", SlotSuggestions.format(r.best().end()));
		assertEquals(0, r.best().distance());
		assertNull(r.alternative());
	}

	@Test
	void durationsAreTurnedIntoMinutes() {
		assertEquals(120, SlotSuggestions.minutes("120", null));
		assertEquals(120, SlotSuggestions.minutes("120", "minutes"));
		assertEquals(120, SlotSuggestions.minutes("2", "hours"));
		assertEquals(1440, SlotSuggestions.minutes("24", "hours"));
		assertEquals(1440, SlotSuggestions.minutes("25", "hours"));
		assertEquals(1440, SlotSuggestions.minutes("1440", "minutes"));
		assertEquals(1440, SlotSuggestions.minutes("1441", "minutes"));
		assertEquals(1440, SlotSuggestions.minutes("99999999999999999999", "minutes"));
		assertEquals(7, SlotSuggestions.minutes("007", "minutes"));
		assertEquals(1, SlotSuggestions.minutes("1", "minutes"));
	}

	@Test
	void anInvalidDurationMeans60Minutes() {
		for (String bad : new String[] { null, "", "0", "000", "-5", "2.5", "abc", "1e3", " 30" }) {
			assertEquals(60, SlotSuggestions.minutes(bad, "minutes"), String.valueOf(bad));
		}
		assertEquals(60, SlotSuggestions.minutes("30", "seconds"));
		assertEquals(60, SlotSuggestions.minutes("30", "Minutes"));
	}

	@Test
	void ahourDurationGivesTheSameSuggestionsAsItsMinutes() {
		Result hours = defaults(SlotSuggestions.minutes("2", "hours"));
		Result minutes = defaults(SlotSuggestions.minutes("120", "minutes"));
		assertEquals(minutes.best(), hours.best());
		assertEquals(minutes.alternative(), hours.alternative());
	}

	@Test
	void theAlternativeIsOnlyShownWhenItDiffersFromTheBestSlot() {
		// a window around noon with a long duration: the best slot is also the closest within the gap
		Result r = SlotSuggestions.compute(1380, 12 * 60, 12 * 60 + 15);
		assertTrue(r.alternative() == null || r.alternative().start() != r.best().start());
	}

	@Test
	void slotsStartEvery15MinutesAndTheDistanceIsTheSmallerForwardGap() {
		Result r = defaults(60);
		assertEquals(0, r.best().start() % 15);
		assertEquals(0, r.alternative().start() % 15);
		// best 23:30-00:30: from its end (00:30) to the window start (08:00) is 450; from the window end (16:00) to its start 450
		assertEquals(450, r.best().distance());
		// alternative 00:30-01:30: 390 minutes from its end to 08:00; 510 from 16:00 to its start
		assertEquals(390, r.alternative().distance());
	}

	@Test
	void timesAreParsedAndWrittenAsHhMm() {
		assertEquals(0, SlotSuggestions.parseTime("00:00"));
		assertEquals(23 * 60 + 59, SlotSuggestions.parseTime("23:59"));
		assertEquals(8 * 60, SlotSuggestions.parseTime("08:00"));
		for (String bad : new String[] { null, "", "8:00", "24:00", "12:60", "12:5", "1200", "ab:cd", "12:00:00" }) {
			assertEquals(-1, SlotSuggestions.parseTime(bad), String.valueOf(bad));
		}
		assertEquals("00:05", SlotSuggestions.format(5));
		assertEquals("23:45", SlotSuggestions.format(23 * 60 + 45));
		assertEquals("01:00", SlotSuggestions.format(1500));
	}
}
