package com.SE.Vibe.Coding_Base.monitoring;

import static org.junit.jupiter.api.Assertions.*;

import java.time.LocalDate;
import java.util.List;
import java.util.OptionalInt;
import org.junit.jupiter.api.Test;

class HealthScoreCalculatorTest {

	static final LocalDate TODAY = LocalDate.of(2026, 6, 15);

	private static OptionalInt score(LocalDate last, LocalDate due, MachineState st) {
		return HealthScoreCalculator.machineScore(last, due, TODAY, st);
	}

	@Test
	void neverUnknownOrUnparsableDatesTakeNoPart() {
		assertTrue(HealthScoreCalculator.machineScore(HealthScoreCalculator.parseDate("Never"),
				HealthScoreCalculator.parseDate("Unknown"), TODAY, MachineState.STOPPED).isEmpty());
		assertTrue(score(TODAY.minusDays(5), null, MachineState.STOPPED).isEmpty());
		assertTrue(score(null, TODAY.plusDays(5), MachineState.STOPPED).isEmpty());
		assertNull(HealthScoreCalculator.parseDate("12/05/2026"));
		assertNull(HealthScoreCalculator.parseDate(null));
		assertEquals(LocalDate.of(2026, 1, 2), HealthScoreCalculator.parseDate("2026-01-02"));
	}

	@Test
	void dueMustBeAfterLast() {
		assertTrue(score(TODAY, TODAY, MachineState.STOPPED).isEmpty());
		assertTrue(score(TODAY, TODAY.minusDays(1), MachineState.STOPPED).isEmpty());
	}

	@Test
	void maintainedTodayScoresHundred() {
		assertEquals(100, score(TODAY, TODAY.plusDays(30), MachineState.STOPPED).getAsInt());
	}

	@Test
	void halfwayScoresFifty() {
		assertEquals(50, score(TODAY.minusDays(10), TODAY.plusDays(10), MachineState.STOPPED).getAsInt());
	}

	@Test
	void dueTodayScoresZero() {
		assertEquals(0, score(TODAY.minusDays(30), TODAY, MachineState.RUNNING).getAsInt());
	}

	@Test
	void overdueIsClampedToZero() {
		assertEquals(0, score(TODAY.minusDays(30), TODAY.minusDays(10), MachineState.STOPPED).getAsInt());
	}

	@Test
	void maintenanceInTheFutureIsClampedToHundred() {
		assertEquals(100, score(TODAY.plusDays(3), TODAY.plusDays(30), MachineState.STOPPED).getAsInt());
	}

	@Test
	void halvesRoundUp() {
		// 1 day of 8: 100 * 7/8 = 87.5 -> 88 ; 3 of 8: 62.5 -> 63 ; 1 of 200: 99.5 -> 100
		assertEquals(88, score(TODAY.minusDays(1), TODAY.plusDays(7), MachineState.STOPPED).getAsInt());
		assertEquals(63, score(TODAY.minusDays(3), TODAY.plusDays(5), MachineState.STOPPED).getAsInt());
		assertEquals(100, score(TODAY.minusDays(1), TODAY.plusDays(199), MachineState.STOPPED).getAsInt());
		// 7 of 8: 12.5 -> 13
		assertEquals(13, score(TODAY.minusDays(7), TODAY.plusDays(1), MachineState.STOPPED).getAsInt());
	}

	@Test
	void errorCapsTheScoreAtTwentyFive() {
		assertEquals(25, score(TODAY, TODAY.plusDays(30), MachineState.ERROR).getAsInt());
		assertEquals(25, score(TODAY.minusDays(10), TODAY.plusDays(30), MachineState.ERROR).getAsInt());
		// a score below the cap is kept: 4 of 40 days elapsed -> 90, 36 of 40 -> 10
		assertEquals(10, score(TODAY.minusDays(36), TODAY.plusDays(4), MachineState.ERROR).getAsInt());
	}

	@Test
	void meanIsRoundedHalfUp() {
		assertEquals(-1, HealthScoreCalculator.healthScore(List.of()));
		assertEquals(63, HealthScoreCalculator.healthScore(List.of(50, 75)));
		assertEquals(50, HealthScoreCalculator.healthScore(List.of(50)));
		assertEquals(0, HealthScoreCalculator.healthScore(List.of(0, 0)));
		assertEquals(33, HealthScoreCalculator.healthScore(List.of(0, 0, 100)));
		assertEquals(67, HealthScoreCalculator.healthScore(List.of(0, 100, 100)));
		assertEquals(100, HealthScoreCalculator.healthScore(List.of(100, 100, 99)) );
	}
}
