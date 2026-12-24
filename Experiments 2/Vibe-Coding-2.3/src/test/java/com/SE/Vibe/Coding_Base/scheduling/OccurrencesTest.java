package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.*;

import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import org.junit.jupiter.api.Test;

/** Occurrence expansion (SCH-2, I-20) and the CSV format (SCH-7). */
class OccurrencesTest {

	private static final LocalDateTime FAR = LocalDate.of(9999, 12, 31).atStartOfDay();

	private static Schedule every(int n, String unit, LocalDateTime start) {
		return new Schedule(1, "Belt check", "conveyorBelt", 30, "minutes", n, unit, start, false, false);
	}

	private static List<LocalDateTime> all(Schedule s) {
		return Occurrences.inCalendar(s, s.startTime(), FAR);
	}

	@Test
	void weeklyHas105OccurrencesInTwoYears() {
		LocalDateTime d = LocalDate.of(2026, 12, 7).atStartOfDay();
		List<LocalDateTime> found = all(every(1, "weeks", d));
		assertEquals(105, found.size());
		assertEquals(d, found.get(0));
		assertEquals(d.plusWeeks(104), found.get(104));
	}

	@Test
	void theHorizonIsIncluded() {
		LocalDateTime d = LocalDate.of(2026, 1, 1).atStartOfDay();
		List<LocalDateTime> found = all(every(1, "years", d));
		assertEquals(List.of(d, d.plusYears(1), d.plusYears(2)), found);
	}

	@Test
	void monthEndsDoNotDrift() {
		List<LocalDateTime> found = all(every(1, "months", LocalDateTime.of(2027, 1, 31, 0, 0)));
		assertEquals(LocalDateTime.of(2027, 2, 28, 0, 0), found.get(1));
		assertEquals(LocalDateTime.of(2027, 3, 31, 0, 0), found.get(2));
		List<LocalDateTime> leap = all(every(1, "months", LocalDateTime.of(2028, 1, 31, 0, 0)));
		assertEquals(LocalDateTime.of(2028, 2, 29, 0, 0), leap.get(1));
	}

	@Test
	void onlyTheAskedRangeIsReturned() {
		Schedule s = every(1, "days", LocalDateTime.of(2026, 12, 30, 0, 0));
		assertEquals(2, Occurrences.inCalendar(s, LocalDateTime.of(2027, 1, 1, 0, 0), LocalDateTime.of(2027, 1, 2, 0, 0)).size());
		assertTrue(Occurrences.inCalendar(s, LocalDateTime.of(2026, 1, 1, 0, 0), LocalDateTime.of(2026, 2, 1, 0, 0)).isEmpty());
	}

	@Test
	void hugeIntervalsGiveOnlyTheStart() {
		LocalDateTime d = LocalDate.of(2026, 12, 7).atStartOfDay();
		for (String unit : ScheduleRequestParser.REPEAT_UNITS) {
			if (!unit.equals("hours") && !unit.equals("days")) {
				assertEquals(List.of(d), all(every(Integer.MAX_VALUE, unit, d)), unit);
			}
		}
		assertEquals(List.of(d), all(every(Integer.MAX_VALUE, "hours", d)));
		assertEquals(List.of(d), all(every(Integer.MAX_VALUE, "days", d)));
	}

	@Test
	void csvRowOfTheAcceptanceSchedule() {
		Schedule s = every(1, "weeks", LocalDate.of(2026, 12, 7).atStartOfDay());
		assertEquals("\"conveyorBelt\",\"Belt check\",\"2026-12-07T00:00\",\"30\",\"minutes\",\"1\",\"weeks\",\"false\"",
				ScheduleCsv.row(s));
		assertEquals(ScheduleCsv.HEADER + "\n" + ScheduleCsv.row(s) + "\n",
				new String(ScheduleCsv.write(List.of(s)), StandardCharsets.UTF_8));
	}

	@Test
	void csvDoublesQuotesAndKeepsCommasInsideTheField() {
		Schedule s = new Schedule(1, "a \"b\", c", "highBay", 1, "hours", 2, "days", LocalDateTime.of(2026, 1, 2, 3, 4), true, true);
		assertEquals("\"highBay\",\"a \"\"b\"\", c\",\"2026-01-02T03:04\",\"1\",\"hours\",\"2\",\"days\",\"true\"", ScheduleCsv.row(s));
	}
}
