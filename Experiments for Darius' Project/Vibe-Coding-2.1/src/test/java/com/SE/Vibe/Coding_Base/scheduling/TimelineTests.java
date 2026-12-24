package com.SE.Vibe.Coding_Base.scheduling;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.LocalDateTime;
import java.time.YearMonth;
import java.util.List;
import java.util.Random;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.EnumSource;
import org.junit.jupiter.params.provider.ValueSource;

class TimelineTests {

	private static final YearMonth MARCH = YearMonth.of(2026, 3);

	@ParameterizedTest
	@ValueSource(ints = { 2, 4, 3, 12 })
	void hasOnePointPerHourOfTheMonth(int monthValue) {
		YearMonth month = YearMonth.of(2026, monthValue);
		Timeline timeline = Timeline.of(ScheduleMachine.HIGH_BAY, month);

		assertEquals(month.lengthOfMonth() * 24, timeline.points().size());
		assertEquals(LocalDateTime.of(2026, monthValue, 1, 0, 0), timeline.points().get(0).time());
		assertEquals(month.atEndOfMonth().atTime(23, 0), timeline.points().get(timeline.points().size() - 1).time());
		for (int i = 1; i < timeline.points().size(); i++) {
			assertEquals(timeline.points().get(i - 1).time().plusHours(1), timeline.points().get(i).time());
		}
	}

	@Test
	void hasSevenHundredTwentyPointsInAThirtyDayMonth() {
		assertEquals(720, Timeline.of(ScheduleMachine.SORTING_LINE, YearMonth.of(2026, 4)).points().size());
	}

	@Test
	void followsTheGeneratorOfThePlan() {
		Timeline timeline = Timeline.of(ScheduleMachine.CONVEYOR_BELT, MARCH);
		Random random = new Random(2 * 1_000_000L + 2026 * 100 + 3);
		int offset = random.nextInt(30);
		int noise = random.nextInt(101) - 50;
		double errorNoise = random.nextDouble() - 0.5;

		assertEquals(Math.max(0, 60 + offset + 9 + noise), timeline.points().get(0).throughput());
		assertEquals(Math.max(0, 2 + 0.1 * (offset % 5) + errorNoise), timeline.points().get(0).errorRate(), 1e-12);
	}

	@ParameterizedTest
	@EnumSource(ScheduleMachine.class)
	void keepsEveryValueInItsRange(ScheduleMachine machine) {
		for (int monthValue = 1; monthValue <= 12; monthValue++) {
			Timeline timeline = Timeline.of(machine, YearMonth.of(2026, monthValue));
			// The offset is what every point has in common: the least of the night base plus offset is a bound.
			for (Timeline.Point point : timeline.points()) {
				int hour = point.time().getHour();
				int base = hour < 6 ? 60 : hour < 12 ? 140 : hour < 18 ? 180 : 100;
				double errorBase = hour < 6 ? 2 : hour < 18 ? 1 : 1.5;
				int middle = base + 3 * monthValue;
				assertTrue(point.throughput() >= Math.max(0, middle - 50), point.toString());
				assertTrue(point.throughput() <= middle + 29 + 50, point.toString());
				assertTrue(point.errorRate() >= Math.max(0, errorBase - 0.5), point.toString());
				assertTrue(point.errorRate() <= errorBase + 0.4 + 0.5, point.toString());
			}
		}
	}

	@Test
	void givesTheSameValuesOnEveryCall() {
		assertEquals(Timeline.of(ScheduleMachine.HIGH_BAY, MARCH), Timeline.of(ScheduleMachine.HIGH_BAY, MARCH));
	}

	@Test
	void differsBetweenMachinesAndMonths() {
		assertNotEquals(Timeline.of(ScheduleMachine.HIGH_BAY, MARCH).points().subList(0, 24),
				Timeline.of(ScheduleMachine.SORTING_LINE, MARCH).points().subList(0, 24));
		assertNotEquals(Timeline.of(ScheduleMachine.HIGH_BAY, MARCH).points().subList(0, 24),
				Timeline.of(ScheduleMachine.HIGH_BAY, YearMonth.of(2026, 4)).points().subList(0, 24));
	}

	/** AC-16. */
	@ParameterizedTest
	@EnumSource(ScheduleMachine.class)
	void findsBothBestHoursAtNightForEveryMachineAndMonth(ScheduleMachine machine) {
		for (int year = 2025; year <= 2027; year++) {
			for (int monthValue = 1; monthValue <= 12; monthValue++) {
				Timeline timeline = Timeline.of(machine, YearMonth.of(year, monthValue));

				String where = machine + " " + year + "-" + monthValue;
				assertTrue(timeline.best().start().getHour() < 6, where);
				assertTrue(timeline.secondBest().start().getHour() < 6, where);
				assertTrue(timeline.best().score() <= timeline.secondBest().score(), where);
			}
		}
	}

	@Test
	void ranksByScoreWithTheErrorRateAsAFraction() {
		Timeline timeline = Timeline.of(ScheduleMachine.VACUUM_GRIPPER_1, MARCH);
		List<Timeline.Point> sorted = timeline.points().stream()
				.sorted((a, b) -> Double.compare(a.score(), b.score())).toList();

		assertEquals(sorted.get(0).time(), timeline.best().start());
		assertEquals(sorted.get(1).time(), timeline.secondBest().start());
		assertEquals(timeline.best().start().plusHours(1), timeline.best().end());
		assertEquals(sorted.get(0).throughput() * (1 + sorted.get(0).errorRate() / 100), timeline.best().score(), 1e-9);
		assertEquals(sorted.get(0).throughput(), timeline.best().throughput());
		assertEquals(sorted.get(0).errorRate(), timeline.best().errorRate());
	}
}
