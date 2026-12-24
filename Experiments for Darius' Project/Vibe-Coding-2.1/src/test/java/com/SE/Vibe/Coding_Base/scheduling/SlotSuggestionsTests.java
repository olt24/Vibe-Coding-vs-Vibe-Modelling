package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.math.BigDecimal;
import java.math.MathContext;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class SlotSuggestionsTests {

	private static Suggestions suggest(int duration, String from, String to) {
		return SlotSuggestions.suggest(duration, LocalTime.parse(from), LocalTime.parse(to));
	}

	private static List<String> slots(Suggestions suggestions) {
		return suggestions.slots().stream().map(slot -> slot.start() + "-" + slot.end() + " " + slot.depletion())
				.collect(Collectors.toList());
	}

	/** AC-14. */
	@Test
	void suggestsTheSlotsOfAc14() {
		assertEquals(List.of("23:00-01:00 6", "00:15-02:15 16"), slots(suggest(120, "08:00", "16:00")));
		assertEquals(List.of("23:30-00:30 3", "00:30-01:30 12"), slots(suggest(60, "08:00", "16:00")));
	}

	@Test
	void fallsLinearlyFromBothEdgesOfTheWindowToZeroHalfway() {
		List<Double> profile = suggest(60, "08:00", "16:00").profile();

		assertEquals(1_440, profile.size());
		assertEquals(100.0, profile.get(8 * 60));
		assertEquals(100.0, profile.get(16 * 60 - 1));
		assertEquals(100.0, profile.get(16 * 60));
		assertEquals(0.0, profile.get(0));
		assertEquals(50.0, profile.get(20 * 60));
		assertEquals(50.0, profile.get(4 * 60));
	}

	@Test
	void copesWithAWindowThatRunsPastMidnight() {
		Suggestions night = suggest(60, "22:00", "06:00");

		assertEquals(100.0, night.profile().get(0));
		assertEquals(100.0, night.profile().get(23 * 60));
		assertEquals(0.0, night.profile().get(14 * 60), "halfway between 06:00 and 22:00");
		assertEquals("13:30-14:30 3", slots(night).get(0));
	}

	@Test
	void takesAWindowThatEndsWhereItStartsAsTheWholeDay() {
		Suggestions always = suggest(60, "08:00", "08:00");

		assertTrue(always.profile().stream().allMatch(value -> value == 100.0));
		assertEquals(List.of("07:00-08:00 100"), slots(always), "closest to the window, the earlier of two");
	}

	@Test
	void makesASlotOfAWholeDayForLongerDurations() {
		Suggestions day = suggest(SlotSuggestions.durationMinutes("30", "hours"), "08:00", "16:00");

		assertEquals(1_440, day.durationMinutes());
		assertEquals(List.of("08:00-08:00 67"), slots(day));
	}

	@ParameterizedTest
	@CsvSource(value = { "30,minutes,30", "2,hours,120", "1440,minutes,1440", "1441,minutes,1440",
			"99999999999999999999,hours,1440", "0,minutes,60", "-5,minutes,60", "1.5,hours,60", "'',minutes,60",
			"abc,minutes,60", "NIL,minutes,60", "30,days,60", "30,NIL,60" }, nullValues = "NIL")
	void usesSixtyMinutesForAnInvalidDuration(String duration, String unit, int minutes) {
		assertEquals(minutes, SlotSuggestions.durationMinutes(duration, unit));
	}

	/** The definition written out with decimal fractions, as a second opinion over many windows. */
	@ParameterizedTest
	@CsvSource({ "00:00,12:00,15", "08:00,16:00,45", "06:15,06:30,600", "20:00,04:00,95", "00:00,23:59,30",
			"13:07,02:41,333", "09:00,09:00,200", "10:00,22:00,1440", "05:00,17:00,1" })
	void agreesWithTheDefinition(String from, String to, int duration) {
		Suggestions found = suggest(duration, from, to);
		int start = LocalTime.parse(from).toSecondOfDay() / 60;
		int end = LocalTime.parse(to).toSecondOfDay() / 60;
		int outside = Math.floorMod(start - end, 1_440);
		List<BigDecimal[]> candidates = new ArrayList<>();
		for (int slot = 0; slot < 1_440; slot += 15) {
			BigDecimal sum = BigDecimal.ZERO;
			for (int i = 0; i < duration; i++) {
				int u = Math.floorMod(slot + i - end, 1_440);
				boolean peak = outside == 0 || u >= outside;
				sum = sum.add(peak ? BigDecimal.valueOf(100) : BigDecimal.valueOf(100L * Math.abs(2 * u - outside))
						.divide(BigDecimal.valueOf(outside), MathContext.DECIMAL128));
			}
			BigDecimal mean = sum.divide(BigDecimal.valueOf(duration), MathContext.DECIMAL128)
					.setScale(20, java.math.RoundingMode.HALF_EVEN);
			int distance = Math.min(Math.floorMod(start - slot - duration, 1_440), Math.floorMod(slot - end, 1_440));
			candidates.add(new BigDecimal[] { mean, BigDecimal.valueOf(distance), BigDecimal.valueOf(slot) });
		}
		Comparator<BigDecimal[]> closest = Comparator.<BigDecimal[], BigDecimal>comparing(c -> c[1])
				.thenComparing(c -> c[2]);
		BigDecimal[] best = candidates.stream()
				.min(Comparator.<BigDecimal[], BigDecimal>comparing(c -> c[0]).thenComparing(closest)).orElseThrow();
		BigDecimal[] other = candidates.stream()
				.filter(c -> c[0].compareTo(best[0].add(BigDecimal.TEN)) <= 0).min(closest).orElseThrow();

		List<String> expected = new ArrayList<>(List.of(LocalTime.ofSecondOfDay(best[2].intValue() * 60L).toString()));
		if (other != best) {
			expected.add(LocalTime.ofSecondOfDay(other[2].intValue() * 60L).toString());
		}
		assertEquals(expected, found.slots().stream().map(Suggestions.Slot::start).collect(Collectors.toList()));
		assertEquals(best[0].setScale(0, java.math.RoundingMode.HALF_UP).intValue(), found.slots().get(0).depletion());
	}
}
