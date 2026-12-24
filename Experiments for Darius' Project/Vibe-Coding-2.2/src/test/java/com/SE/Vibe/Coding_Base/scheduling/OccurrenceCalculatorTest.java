package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import org.junit.jupiter.api.Test;

class OccurrenceCalculatorTest {

	private static Schedule schedule(LocalDate start, int every, String unit) {
		return new Schedule(1, "s", "conveyorBelt", 30, "minutes", every, unit, start.atStartOfDay(), false, false);
	}

	@Test
	void aWeeklyScheduleHas105OccurrencesAndTheFirstIsItsStart() {
		for (LocalDate start : List.of(LocalDate.of(2027, 3, 1), LocalDate.of(2028, 1, 1), LocalDate.of(2026, 12, 7), LocalDate.of(2027, 2, 28))) {
			List<LocalDateTime> all = OccurrenceCalculator.all(schedule(start, 1, "weeks"));
			assertEquals(105, all.size(), start.toString());
			assertEquals(start.atStartOfDay(), all.get(0));
			assertEquals(start.atStartOfDay().plusWeeks(104), all.get(104));
		}
	}

	@Test
	void aMonthlyScheduleFromThe31stDoesNotDrift() {
		List<LocalDateTime> all = OccurrenceCalculator.all(schedule(LocalDate.of(2027, 1, 31), 1, "months"));
		assertEquals(LocalDateTime.of(2027, 1, 31, 0, 0), all.get(0));
		assertEquals(LocalDateTime.of(2027, 2, 28, 0, 0), all.get(1));
		assertEquals(LocalDateTime.of(2027, 3, 31, 0, 0), all.get(2));
		assertEquals(LocalDateTime.of(2027, 4, 30, 0, 0), all.get(3));
		assertEquals(25, all.size());
		assertEquals(LocalDateTime.of(2029, 1, 31, 0, 0), all.get(24));
	}

	@Test
	void aLeapYearFebruaryGets29() {
		List<LocalDateTime> all = OccurrenceCalculator.all(schedule(LocalDate.of(2027, 12, 31), 2, "months"));
		assertTrue(all.contains(LocalDateTime.of(2028, 2, 29, 0, 0)));
		assertTrue(all.contains(LocalDateTime.of(2028, 4, 30, 0, 0)));
		assertTrue(all.contains(LocalDateTime.of(2028, 6, 30, 0, 0)));
	}

	@Test
	void theHorizonIsInclusive() {
		List<LocalDateTime> daily = OccurrenceCalculator.all(schedule(LocalDate.of(2027, 1, 1), 1, "days"));
		assertEquals(732, daily.size()); // 2027-01-01 to 2029-01-01, including both
		assertEquals(LocalDateTime.of(2029, 1, 1, 0, 0), daily.get(731));
		List<LocalDateTime> yearly = OccurrenceCalculator.all(schedule(LocalDate.of(2027, 5, 5), 1, "years"));
		assertEquals(List.of(LocalDateTime.of(2027, 5, 5, 0, 0), LocalDateTime.of(2028, 5, 5, 0, 0), LocalDateTime.of(2029, 5, 5, 0, 0)), yearly);
	}

	@Test
	void anHourlyScheduleHasAnOccurrenceEveryHour() {
		List<LocalDateTime> all = OccurrenceCalculator.all(schedule(LocalDate.of(2027, 1, 1), 1, "hours"));
		assertEquals(731 * 24 + 1, all.size());
		assertEquals(LocalDateTime.of(2027, 1, 1, 23, 0), all.get(23));
	}

	@Test
	void anIntervalLongerThanTheHorizonHasOnlyTheStart() {
		assertEquals(1, OccurrenceCalculator.all(schedule(LocalDate.of(2027, 1, 1), 3, "years")).size());
		assertEquals(1, OccurrenceCalculator.all(schedule(LocalDate.of(2027, 1, 1), Integer.MAX_VALUE, "years")).size());
		assertEquals(1, OccurrenceCalculator.all(schedule(LocalDate.of(9999, 12, 31), Integer.MAX_VALUE, "hours")).size());
		assertEquals(1, OccurrenceCalculator.all(schedule(LocalDate.of(9999, 12, 31), Integer.MAX_VALUE, "weeks")).size());
	}

	@Test
	void aRangeReturnsOnlyOccurrencesInsideIt() {
		Schedule s = schedule(LocalDate.of(2027, 3, 1), 1, "weeks");
		List<LocalDateTime> march = OccurrenceCalculator.between(s, LocalDateTime.of(2027, 3, 1, 0, 0), LocalDateTime.of(2027, 3, 31, 23, 59));
		assertEquals(List.of(1, 8, 15, 22, 29), march.stream().map(LocalDateTime::getDayOfMonth).toList());
		assertEquals(0, OccurrenceCalculator.between(s, LocalDateTime.of(2027, 2, 1, 0, 0), LocalDateTime.of(2027, 2, 28, 23, 59)).size());
		assertEquals(0, OccurrenceCalculator.between(s, LocalDateTime.of(2029, 3, 2, 0, 0), LocalDateTime.of(2029, 4, 2, 0, 0)).size());
		assertEquals(1, OccurrenceCalculator.between(s, LocalDateTime.of(2029, 2, 20, 0, 0), LocalDateTime.of(2029, 4, 2, 0, 0)).size());
	}

	@Test
	void nextOfAFutureStartIsTheStart() {
		Schedule s = schedule(LocalDate.of(2027, 1, 10), 1, "weeks");
		assertEquals(LocalDateTime.of(2027, 1, 10, 0, 0), OccurrenceCalculator.next(s, LocalDateTime.of(2027, 1, 9, 10, 0)));
		assertEquals(LocalDateTime.of(2027, 1, 10, 0, 0), OccurrenceCalculator.next(s, LocalDateTime.of(2027, 1, 10, 0, 0)));
	}

	@Test
	void nextOfARunningScheduleIsTheFirstOccurrenceAtOrAfterNow() {
		Schedule daily = schedule(LocalDate.of(2026, 1, 1), 1, "days");
		assertEquals(LocalDateTime.of(2027, 1, 2, 0, 0), OccurrenceCalculator.next(daily, LocalDateTime.of(2027, 1, 1, 10, 0)));
		assertEquals(LocalDateTime.of(2027, 1, 1, 0, 0), OccurrenceCalculator.next(daily, LocalDateTime.of(2027, 1, 1, 0, 0)));
		Schedule every3 = schedule(LocalDate.of(2027, 1, 1), 3, "days");
		assertEquals(LocalDateTime.of(2027, 1, 7, 0, 0), OccurrenceCalculator.next(every3, LocalDateTime.of(2027, 1, 5, 12, 0)));
		Schedule hourly = new Schedule(1, "s", "highBay", 1, "minutes", 1, "hours", LocalDateTime.of(1970, 1, 1, 0, 0), false, false);
		assertEquals(LocalDateTime.of(2027, 1, 1, 11, 0), OccurrenceCalculator.next(hourly, LocalDateTime.of(2027, 1, 1, 10, 30)));
	}

	@Test
	void nextIsNotLimitedByTheHorizon() {
		Schedule weekly = schedule(LocalDate.of(2020, 1, 6), 1, "weeks"); // a Monday, started years ago
		LocalDateTime next = OccurrenceCalculator.next(weekly, LocalDateTime.of(2027, 1, 1, 12, 0));
		assertEquals(LocalDateTime.of(2027, 1, 4, 0, 0), next);
		assertEquals(0, OccurrenceCalculator.all(weekly).stream().filter(t -> t.isAfter(LocalDateTime.of(2022, 1, 7, 0, 0))).count());
	}

	@Test
	void nextOfAMonthlyScheduleKeepsTheMonthEndRule() {
		Schedule s = schedule(LocalDate.of(2027, 1, 31), 1, "months");
		assertEquals(LocalDateTime.of(2027, 2, 28, 0, 0), OccurrenceCalculator.next(s, LocalDateTime.of(2027, 2, 1, 0, 0)));
		assertEquals(LocalDateTime.of(2027, 3, 31, 0, 0), OccurrenceCalculator.next(s, LocalDateTime.of(2027, 2, 28, 0, 1)));
		Schedule every13 = schedule(LocalDate.of(2027, 1, 31), 13, "months");
		assertEquals(LocalDateTime.of(2028, 2, 29, 0, 0), OccurrenceCalculator.next(every13, LocalDateTime.of(2028, 2, 1, 0, 0)));
	}

	@Test
	void nextIsNullWhenTheDatesLeaveTheSupportedRange() {
		Schedule huge = schedule(LocalDate.of(2027, 1, 1), Integer.MAX_VALUE, "years");
		assertEquals(LocalDateTime.of(2027, 1, 1, 0, 0), OccurrenceCalculator.next(huge, LocalDateTime.of(2027, 1, 1, 0, 0)));
		assertEquals(null, OccurrenceCalculator.next(huge, LocalDateTime.of(2028, 1, 1, 0, 0)));
	}

	@Test
	void aroundGivesTheLatestAtOrBeforeAndTheEarliestAfterNow() {
		Schedule s = schedule(LocalDate.of(2027, 1, 1), 30, "days");
		OccurrenceCalculator.Around a = OccurrenceCalculator.around(s, LocalDateTime.of(2027, 1, 11, 10, 0));
		assertEquals(LocalDateTime.of(2027, 1, 1, 0, 0), a.last());
		assertEquals(LocalDateTime.of(2027, 1, 31, 0, 0), a.next());
	}

	@Test
	void anOccurrenceExactlyNowCountsAsLastNotAsNext() {
		Schedule s = schedule(LocalDate.of(2027, 1, 1), 1, "weeks");
		OccurrenceCalculator.Around a = OccurrenceCalculator.around(s, LocalDateTime.of(2027, 1, 8, 0, 0));
		assertEquals(LocalDateTime.of(2027, 1, 8, 0, 0), a.last());
		assertEquals(LocalDateTime.of(2027, 1, 15, 0, 0), a.next());
	}

	@Test
	void aroundAFutureStartHasNoLast() {
		Schedule s = schedule(LocalDate.of(2027, 3, 1), 1, "weeks");
		OccurrenceCalculator.Around a = OccurrenceCalculator.around(s, LocalDateTime.of(2027, 2, 1, 0, 0));
		assertEquals(null, a.last());
		assertEquals(LocalDateTime.of(2027, 3, 1, 0, 0), a.next());
		OccurrenceCalculator.Around exact = OccurrenceCalculator.around(s, LocalDateTime.of(2027, 3, 1, 0, 0));
		assertEquals(LocalDateTime.of(2027, 3, 1, 0, 0), exact.last());
		assertEquals(LocalDateTime.of(2027, 3, 8, 0, 0), exact.next());
	}

	@Test
	void aroundIsNotLimitedByTheHorizonAndStaysFastForOldHourlySchedules() {
		Schedule weekly = schedule(LocalDate.of(2020, 1, 6), 1, "weeks");
		OccurrenceCalculator.Around a = OccurrenceCalculator.around(weekly, LocalDateTime.of(2027, 1, 1, 12, 0));
		assertEquals(LocalDateTime.of(2026, 12, 28, 0, 0), a.last());
		assertEquals(LocalDateTime.of(2027, 1, 4, 0, 0), a.next());
		Schedule hourly = new Schedule(1, "s", "highBay", 1, "minutes", 1, "hours", LocalDateTime.of(1970, 1, 1, 0, 0), false, false);
		OccurrenceCalculator.Around h = OccurrenceCalculator.around(hourly, LocalDateTime.of(2027, 1, 1, 10, 30));
		assertEquals(LocalDateTime.of(2027, 1, 1, 10, 0), h.last());
		assertEquals(LocalDateTime.of(2027, 1, 1, 11, 0), h.next());
	}

	@Test
	void aroundKeepsTheMonthEndRuleAndHasNoNextWhenTheDatesRunOut() {
		Schedule monthly = schedule(LocalDate.of(2027, 1, 31), 1, "months");
		OccurrenceCalculator.Around a = OccurrenceCalculator.around(monthly, LocalDateTime.of(2027, 3, 15, 0, 0));
		assertEquals(LocalDateTime.of(2027, 2, 28, 0, 0), a.last());
		assertEquals(LocalDateTime.of(2027, 3, 31, 0, 0), a.next());
		Schedule huge = schedule(LocalDate.of(2027, 1, 1), Integer.MAX_VALUE, "years");
		OccurrenceCalculator.Around h = OccurrenceCalculator.around(huge, LocalDateTime.of(2028, 1, 1, 0, 0));
		assertEquals(LocalDateTime.of(2027, 1, 1, 0, 0), h.last());
		assertEquals(null, h.next());
	}
}
