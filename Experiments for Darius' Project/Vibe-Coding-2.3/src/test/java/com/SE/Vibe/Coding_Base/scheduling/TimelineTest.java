package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.*;

import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.List;
import java.util.Random;
import org.junit.jupiter.api.Test;

/** The generated timeline and its suggested hours (SCH-9, AC-16). */
class TimelineTest {

	@Test
	void hasOnePointPerHourOfTheMonth() {
		List<Timeline.Point> june = Timeline.of("highBay", YearMonth.of(2027, 6)).points();
		assertEquals(720, june.size());
		assertEquals(LocalDateTime.of(2027, 6, 1, 0, 0), june.get(0).time());
		assertEquals(LocalDateTime.of(2027, 6, 30, 23, 0), june.get(719).time());
		assertEquals(744, Timeline.of("highBay", YearMonth.of(2026, 12)).points().size());
		assertEquals(672, Timeline.of("highBay", YearMonth.of(2027, 2)).points().size());
		// no clock change: every day has 24 hours, also in March
		assertEquals(744, Timeline.of("highBay", YearMonth.of(2027, 3)).points().size());
	}

	@Test
	void valuesLieInTheirRanges() {
		YearMonth month = YearMonth.of(2027, 6);
		for (String machine : ScheduleRequestParser.MACHINES) {
			for (Timeline.Point p : Timeline.of(machine, month).points()) {
				int hour = p.time().getHour();
				int base = hour < 6 ? 60 : hour < 12 ? 140 : hour < 18 ? 180 : 100;
				assertTrue(p.throughput() >= base + 18 - 50 && p.throughput() <= base + 29 + 18 + 50, p.toString());
				double errorBase = hour < 6 ? 2 : hour < 18 ? 1 : 1.5;
				assertTrue(p.errorRate() >= errorBase - 0.5 && p.errorRate() <= errorBase + 0.4 + 0.5, p.toString());
			}
		}
	}

	@Test
	void followsTheFixedGenerator() {
		Random random = new Random(5 * 1_000_000L + 2027 * 100 + 6);
		int offset = random.nextInt(30);
		int throughput = 60 + offset + 18 + random.nextInt(101) - 50;
		double errorRate = 2 + 0.1 * (offset % 5) + random.nextDouble() - 0.5;
		Timeline.Point first = Timeline.of("highBay", YearMonth.of(2027, 6)).points().get(0);
		assertEquals(throughput, first.throughput());
		assertEquals(errorRate, first.errorRate(), 1e-12);
	}

	@Test
	void repeatedCallsAreEqualAndMachinesDiffer() {
		YearMonth month = YearMonth.of(2027, 6);
		assertEquals(Timeline.of("conveyorBelt", month), Timeline.of("conveyorBelt", month));
		assertNotEquals(Timeline.of("conveyorBelt", month).points(), Timeline.of("highBay", month).points());
	}

	@Test
	void theSuggestedHoursAreNightHoursForAllMachinesInEveryMonthOfSeveralYears() {
		for (int year = 2026; year <= 2030; year++) {
			for (int m = 1; m <= 12; m++) {
				for (String machine : ScheduleRequestParser.MACHINES) {
					List<Timeline.Point> best = Timeline.of(machine, YearMonth.of(year, m)).suggestions();
					assertEquals(2, best.size());
					assertTrue(best.get(0).time().getHour() < 6 && best.get(1).time().getHour() < 6, machine + year + "-" + m + best);
					assertTrue(best.get(0).score() <= best.get(1).score());
				}
			}
		}
	}

	@Test
	void equalScoresGoToTheEarlierHour() {
		LocalDateTime t = LocalDateTime.of(2027, 6, 1, 0, 0);
		Timeline.Point a = new Timeline.Point(t, 50, 1);
		Timeline.Point b = new Timeline.Point(t.plusHours(1), 20, 1);
		Timeline.Point c = new Timeline.Point(t.plusHours(2), 20, 1);
		Timeline.Point d = new Timeline.Point(t.plusHours(3), 20, 1);
		assertEquals(List.of(b, c), Timeline.best(List.of(a, b, c, d)));
	}

	@Test
	void refusesAnUnknownMachine() {
		assertThrows(InvalidScheduleException.class, () -> Timeline.of("oven", YearMonth.of(2027, 6)));
		assertThrows(InvalidScheduleException.class, () -> Timeline.of(null, YearMonth.of(2027, 6)));
	}
}
