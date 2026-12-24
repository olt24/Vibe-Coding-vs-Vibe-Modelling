package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.*;

import com.SE.Vibe.Coding_Base.scheduling.SlotSuggestions.Result;
import com.SE.Vibe.Coding_Base.scheduling.SlotSuggestions.Slot;
import java.time.LocalTime;
import java.util.List;
import org.junit.jupiter.api.Test;

/** The slot calculation of SCH-6 (SRS steps 1 to 4, AC-14). */
class SlotSuggestionsTest {

	private static Result suggest(int duration, String from, String to) {
		return SlotSuggestions.suggest(duration, LocalTime.parse(from), LocalTime.parse(to));
	}

	@Test
	void profileOfTheDefaultWindow() {
		List<Double> p = suggest(60, "08:00", "16:00").profile();
		assertEquals(1440, p.size());
		assertEquals(100.0, p.get(8 * 60));
		assertEquals(100.0, p.get(16 * 60 - 1));
		assertEquals(100.0, p.get(16 * 60));
		assertEquals(0.0, p.get(0));
		assertEquals(50.0, p.get(20 * 60));
		assertEquals(50.0, p.get(4 * 60));
	}

	@Test
	void acceptanceValuesFor120Minutes() {
		assertEquals(List.of(new Slot("23:00", "01:00", 6), new Slot("00:15", "02:15", 16)), suggest(120, "08:00", "16:00").slots());
	}

	@Test
	void acceptanceValuesFor60Minutes() {
		assertEquals(List.of(new Slot("23:30", "00:30", 3), new Slot("00:30", "01:30", 12)), suggest(60, "08:00", "16:00").slots());
	}

	@Test
	void aWindowThatWrapsPastMidnight() {
		Result r = suggest(60, "22:00", "06:00");
		assertEquals(100.0, r.profile().get(23 * 60));
		assertEquals(100.0, r.profile().get(0));
		assertEquals(0.0, r.profile().get(14 * 60));
		assertEquals(new Slot("13:30", "14:30", 3), r.slots().get(0));
	}

	@Test
	void aWholeDayWindowDepletesEverythingFully() {
		Result r = suggest(60, "09:00", "09:00");
		assertTrue(r.profile().stream().allMatch(v -> v == 100.0));
		assertEquals(100, r.slots().get(0).depletionPercent());
		// all slots tie on depletion, so the one closest to the window wins, and it is also the alternative
		assertEquals(1, r.slots().size());
		assertEquals("08:00", r.slots().get(0).start());
	}

	@Test
	void durationsAreCappedAtADayAndInvalidOnesCountAsAnHour() {
		assertEquals(120, SlotSuggestions.durationMinutes("2", "hours"));
		assertEquals(45, SlotSuggestions.durationMinutes("045", "minutes"));
		assertEquals(1440, SlotSuggestions.durationMinutes("30", "hours"));
		assertEquals(1440, SlotSuggestions.durationMinutes("99999999999999999999", "minutes"));
		for (String bad : new String[] { null, "", "0", "-5", "1.5", "abc" }) {
			assertEquals(60, SlotSuggestions.durationMinutes(bad, "minutes"), String.valueOf(bad));
		}
		assertEquals(60, SlotSuggestions.durationMinutes("5", "days"));
		Result day = suggest(1440, "08:00", "16:00");
		Slot best = day.slots().get(0);
		assertEquals(best.start(), best.end());
	}
}
