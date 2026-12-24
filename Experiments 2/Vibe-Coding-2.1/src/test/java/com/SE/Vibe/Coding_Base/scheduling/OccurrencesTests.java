package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class OccurrencesTests {

	private static Schedule every(int amount, RepeatUnit unit, String start) {
		return new Schedule(1L, "x", ScheduleMachine.HIGH_BAY, 30, DurationUnit.MINUTES, amount, unit,
				LocalDateTime.parse(start), false, false);
	}

	private static List<LocalDateTime> all(Schedule schedule) {
		return Occurrences.between(schedule, LocalDate.of(0, 1, 1), LocalDate.of(9999, 12, 31));
	}

	private static List<String> dates(List<LocalDateTime> times) {
		return times.stream().map(time -> time.toLocalDate().toString()).collect(Collectors.toList());
	}

	@ParameterizedTest
	@CsvSource({
			"WEEKS, 1, 2026-03-04T00:00, 2026-03-03T23:59, ",
			"WEEKS, 1, 2026-03-04T00:00, 2026-03-04T00:00, 2026-03-04T00:00",
			"WEEKS, 1, 2026-03-04T00:00, 2026-03-11T00:00, 2026-03-11T00:00",
			"WEEKS, 1, 2026-03-04T00:00, 2026-03-10T23:59, 2026-03-04T00:00",
			"MONTHS, 1, 2026-01-31T00:00, 2026-02-28T00:00, 2026-02-28T00:00",
			"MONTHS, 1, 2026-01-31T00:00, 2026-03-30T00:00, 2026-02-28T00:00",
			"YEARS, 1, 2028-02-29T00:00, 2029-02-28T12:00, 2029-02-28T00:00",
			"HOURS, 5, 0001-01-01T00:00, 2026-03-04T12:00, 2026-03-04T08:00",
			"DAYS, 2000000000, 2026-01-01T00:00, 9000-01-01T00:00, 2026-01-01T00:00" })
	void findsTheLatestOccurrenceUpToATimeWithoutAHorizon(RepeatUnit unit, int amount, String start, String now,
			String latest) {
		assertEquals(latest == null ? null : LocalDateTime.parse(latest),
				Occurrences.latest(every(amount, unit, start), LocalDateTime.parse(now)));
	}

	/** AC-13. */
	@Test
	void givesAWeeklyScheduleHundredAndFiveOccurrences() {
		List<LocalDateTime> occurrences = all(every(1, RepeatUnit.WEEKS, "2026-03-04T00:00"));

		assertEquals(105, occurrences.size());
		assertEquals(LocalDateTime.of(2026, 3, 4, 0, 0), occurrences.get(0));
		assertEquals(LocalDateTime.of(2028, 3, 1, 0, 0), occurrences.get(104));
	}

	@Test
	void countsMonthsFromTheOriginalStart() {
		List<String> dates = dates(all(every(1, RepeatUnit.MONTHS, "2026-01-31T00:00")));

		assertEquals(List.of("2026-01-31", "2026-02-28", "2026-03-31", "2026-04-30", "2026-05-31"), dates.subList(0, 5));
		assertEquals("2028-01-31", dates.get(dates.size() - 1), "the horizon itself is included");
		assertEquals(25, dates.size());
		assertEquals("2028-02-29", dates(all(every(1, RepeatUnit.MONTHS, "2027-12-31T00:00"))).get(2));
	}

	@Test
	void countsLeapDaysByTheYearFromTheStart() {
		assertEquals(List.of("2028-02-29", "2029-02-28", "2030-02-28"),
				dates(all(every(1, RepeatUnit.YEARS, "2028-02-29T00:00"))));
	}

	@ParameterizedTest
	@CsvSource({ "HOURS, 5, 3505", "DAYS, 10, 74", "WEEKS, 52, 3", "MONTHS, 24, 2", "YEARS, 3, 1" })
	void stopsAtTheHorizon(RepeatUnit unit, int amount, int count) {
		assertEquals(count, all(every(amount, unit, "2026-01-01T00:00")).size());
	}

	@Test
	void givesOnlyTheDaysAskedFor() {
		Schedule hourly = every(6, RepeatUnit.HOURS, "2026-01-01T00:00");

		assertEquals(4, Occurrences.between(hourly, LocalDate.of(2026, 1, 1), LocalDate.of(2026, 1, 1)).size());
		assertEquals(8, Occurrences.between(hourly, LocalDate.of(2026, 5, 1), LocalDate.of(2026, 5, 2)).size());
		assertEquals(List.of(), Occurrences.between(hourly, LocalDate.of(2025, 1, 1), LocalDate.of(2025, 12, 31)));
	}

	@ParameterizedTest
	@CsvSource(delimiter = '|', value = {
			"1 | HOURS  | 2026-01-01T00:00 | 2026-01-01T00:00 | 2026-01-01T00:00",
			"5 | HOURS  | 2026-01-01T00:00 | 2026-01-01T00:01 | 2026-01-01T05:00",
			"1 | DAYS   | 2026-01-01T10:00 | 2026-03-05T10:00 | 2026-03-05T10:00",
			"1 | DAYS   | 2026-01-01T10:00 | 2026-03-05T10:01 | 2026-03-06T10:00",
			"2 | WEEKS  | 2026-01-01T00:00 | 2026-02-01T00:00 | 2026-02-12T00:00",
			"1 | MONTHS | 2026-01-31T00:00 | 2026-02-28T00:00 | 2026-02-28T00:00",
			"1 | MONTHS | 2026-01-31T00:00 | 2026-02-28T00:01 | 2026-03-31T00:00",
			"1 | MONTHS | 2026-01-31T00:00 | 2026-03-30T00:00 | 2026-03-31T00:00",
			"1 | YEARS  | 2024-02-29T00:00 | 2025-02-28T00:00 | 2025-02-28T00:00",
			"1 | YEARS  | 2024-02-29T00:00 | 2027-03-01T00:00 | 2028-02-29T00:00",
			"1 | DAYS   | 2030-01-01T00:00 | 2026-01-01T00:00 | 2030-01-01T00:00",
			"1 | WEEKS  | 2000-01-05T00:00 | 2026-03-04T12:00 | 2026-03-11T00:00",
			"1 | HOURS  | 0001-01-01T00:30 | 2026-03-04T12:00 | 2026-03-04T12:30",
			"9 | MONTHS | 2026-01-01T00:00 | 2040-01-01T00:00 | 2040-04-01T00:00" })
	void findsTheNextOccurrence(int amount, RepeatUnit unit, String start, String now, String next) {
		assertEquals(LocalDateTime.parse(next), Occurrences.next(every(amount, unit, start), LocalDateTime.parse(now)));
	}

	/** Agrees with stepping from the start, also where month ends move back. */
	@ParameterizedTest
	@CsvSource({ "1,MONTHS", "5,MONTHS", "1,YEARS", "3,WEEKS" })
	void agreesWithSteppingFromTheStart(int amount, RepeatUnit unit) {
		Schedule schedule = every(amount, unit, "2024-02-29T23:00");
		for (LocalDateTime now = LocalDateTime.of(2024, 1, 1, 0, 0); now.getYear() < 2030; now = now.plusHours(13)) {
			long k = 0;
			while (Occurrences.occurrence(schedule, k).isBefore(now)) {
				k++;
			}

			assertEquals(Occurrences.occurrence(schedule, k), Occurrences.next(schedule, now), now.toString());
		}
	}

	@ParameterizedTest
	@CsvSource({ "HOURS", "DAYS", "WEEKS", "MONTHS", "YEARS" })
	void copesWithTheLargestInterval(RepeatUnit unit) {
		assertEquals(1, all(every(Integer.MAX_VALUE, unit, "2026-01-01T00:00")).size());
	}
}
