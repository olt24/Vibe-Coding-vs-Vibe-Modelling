package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.SE.Vibe.Coding_Base.scheduling.TimelineGenerator.Point;
import com.SE.Vibe.Coding_Base.scheduling.TimelineGenerator.Timeline;
import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.List;
import org.junit.jupiter.api.Test;

class TimelineGeneratorTest {

	@Test
	void hasOnePointPerHourOfTheMonth() {
		assertEquals(720, TimelineGenerator.generate("highBay", YearMonth.of(2026, 11)).points().size()); // 30 days
		assertEquals(744, TimelineGenerator.generate("highBay", YearMonth.of(2026, 12)).points().size()); // 31 days
		assertEquals(672, TimelineGenerator.generate("highBay", YearMonth.of(2027, 2)).points().size()); // 28 days
		assertEquals(696, TimelineGenerator.generate("highBay", YearMonth.of(2028, 2)).points().size()); // 29 days
	}

	@Test
	void runsFromMidnightOfTheFirstDayToTheLastHourOfTheMonthInOrder() {
		List<Point> p = TimelineGenerator.generate("sortingLine", YearMonth.of(2026, 11)).points();
		assertEquals(LocalDateTime.of(2026, 11, 1, 0, 0), p.get(0).time());
		assertEquals(LocalDateTime.of(2026, 11, 30, 23, 0), p.get(p.size() - 1).time());
		for (int i = 1; i < p.size(); i++) {
			assertEquals(p.get(i - 1).time().plusHours(1), p.get(i).time()); // no daylight-saving gap or repeat
		}
	}

	@Test
	void everyValueIsInItsRange() {
		for (String machine : Schedule.MACHINES) {
			for (int month = 1; month <= 12; month++) {
				for (Point p : TimelineGenerator.generate(machine, YearMonth.of(2027, month)).points()) {
					assertTrue(p.throughput() >= 0 && p.throughput() <= 180 + 29 + 36 + 50, machine + " " + p);
					assertTrue(p.errorRate() >= 0 && p.errorRate() <= 2.9 + 1e-9, machine + " " + p);
					assertEquals(p.throughput() * (1 + p.errorRate() / 100), p.score(), 1e-9);
				}
			}
		}
	}

	@Test
	void theBaseOfTheHourShapesTheValues() {
		Timeline t = TimelineGenerator.generate("conveyorBelt", YearMonth.of(2026, 11));
		double night = t.points().stream().filter(p -> p.time().getHour() < 6).mapToInt(Point::throughput).average().orElseThrow();
		double noon = t.points().stream().filter(p -> p.time().getHour() >= 12 && p.time().getHour() < 18).mapToInt(Point::throughput).average().orElseThrow();
		assertTrue(noon > night + 80, night + " vs " + noon);
		double nightError = t.points().stream().filter(p -> p.time().getHour() < 6).mapToDouble(Point::errorRate).average().orElseThrow();
		double dayError = t.points().stream().filter(p -> p.time().getHour() >= 6 && p.time().getHour() < 18).mapToDouble(Point::errorRate).average().orElseThrow();
		assertTrue(nightError > dayError, nightError + " vs " + dayError);
	}

	@Test
	void repeatedCallsGiveEqualOutput() {
		for (String machine : Schedule.MACHINES) {
			assertEquals(TimelineGenerator.generate(machine, YearMonth.of(2026, 12)), TimelineGenerator.generate(machine, YearMonth.of(2026, 12)));
		}
	}

	@Test
	void machinesAndMonthsDiffer() {
		Timeline a = TimelineGenerator.generate("sortingLine", YearMonth.of(2026, 12));
		Timeline b = TimelineGenerator.generate("highBay", YearMonth.of(2026, 12));
		Timeline c = TimelineGenerator.generate("sortingLine", YearMonth.of(2026, 11));
		assertNotEquals(a.points().subList(0, 50), b.points().subList(0, 50));
		assertNotEquals(a.points().subList(0, 50), c.points().subList(0, 50));
	}

	@Test
	void theBestAndSecondBestHoursLieBetweenMidnightAnd0559ForAllMachinesInEveryMonthOfSeveralYears() {
		for (int year = 2026; year <= 2029; year++) {
			for (int month = 1; month <= 12; month++) {
				for (String machine : Schedule.MACHINES) {
					Timeline t = TimelineGenerator.generate(machine, YearMonth.of(year, month));
					String where = machine + " " + year + "-" + month;
					assertTrue(t.best().time().getHour() <= 5, where + " best " + t.best());
					assertTrue(t.secondBest().time().getHour() <= 5, where + " second " + t.secondBest());
					assertTrue(t.best().score() <= t.secondBest().score(), where);
				}
			}
		}
	}

	@Test
	void theBestHoursAreTheTwoLowestScoresWithTiesGoingToTheEarlierHour() {
		for (String machine : Schedule.MACHINES) {
			Timeline t = TimelineGenerator.generate(machine, YearMonth.of(2026, 12));
			List<Point> sorted = t.points().stream().sorted(java.util.Comparator.comparingDouble(Point::score)
					.thenComparing(Point::time)).toList();
			assertEquals(sorted.get(0), t.best());
			assertEquals(sorted.get(1), t.secondBest());
			assertNotEquals(t.best(), t.secondBest());
		}
	}

	@Test
	void anUnknownMachineIsRefused() {
		assertThrows(IllegalArgumentException.class, () -> TimelineGenerator.generate("toaster", YearMonth.of(2026, 12)));
		assertThrows(IllegalArgumentException.class, () -> TimelineGenerator.generate("vacuumGripper-1", YearMonth.of(2026, 12)));
	}

	@Test
	void theMachineOffsetIsTheFirstDrawOfTheSeededGenerator() {
		// the offset adds to every hour: a machine's earliest night hour is never below 60 + offset + 3 x month - 50
		java.util.Random random = new java.util.Random(2 * 1_000_000L + 2026 * 100L + 12);
		int offset = random.nextInt(30);
		int noise = random.nextInt(101) - 50;
		Point first = TimelineGenerator.generate("conveyorBelt", YearMonth.of(2026, 12)).points().get(0);
		assertEquals(Math.max(0, 60 + offset + 36 + noise), first.throughput());
		double errorNoise = random.nextDouble() - 0.5;
		assertEquals(Math.max(0, 2 + 0.1 * (offset % 5) + errorNoise), first.errorRate(), 1e-12);
	}
}
