package com.SE.Vibe.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.math.BigDecimal;

import org.junit.jupiter.api.Test;

class ScheduleTests {

	private static RecordedMessage at(long offsetNanos) {
		return new RecordedMessage("t", "p", 0, false, offsetNanos);
	}

	@Test
	void convertsSecondsExactly() {
		assertEquals(1_747_051_334_042_951_300L, Schedule.nanos(new BigDecimal("1747051334.0429513")));
		assertEquals(252_485, Schedule.nanos(new BigDecimal("0.0002524852752685547")));
	}

	@Test
	void countsDeadlinesFromThePassStart() {
		assertEquals(5_000, Schedule.deadline(5_000, at(0)));
		assertEquals(5_700, Schedule.deadline(5_000, at(700)));
	}

	@Test
	void movesThePassStartSoThatAMessageIsDueNow() {
		long passStart = Schedule.passStartFor(90_000, at(700));

		assertEquals(90_000, Schedule.deadline(passStart, at(700)));
		assertEquals(90_300, Schedule.deadline(passStart, at(1_000)));
	}
}
