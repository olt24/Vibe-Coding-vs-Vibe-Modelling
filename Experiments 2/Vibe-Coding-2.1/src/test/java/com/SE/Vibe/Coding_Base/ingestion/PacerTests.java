package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.Test;

class PacerTests {

	/** A clock that only moves when the pacer sleeps or the sender works. */
	private long now;

	@Test
	void letsNoMoreThanTheLimitLeaveInAnySecond() {
		Pacer pacer = new Pacer(2_000, () -> now, nanos -> now += nanos);
		List<Long> times = new ArrayList<>();

		for (int i = 0; i < 9_000; i++) {
			pacer.beforeSending();
			times.add(now);
			// Sending itself takes a tenth of a millisecond.
			now += 100_000;
		}

		for (int i = 2_000; i < times.size(); i++) {
			assertTrue(times.get(i) - times.get(i - 2_000) >= 1_000_000_000L, "message " + i);
		}
		assertEquals(0, times.get(0));
	}

	@Test
	void doesNotDelayASlowSender() {
		long[] slept = { 0 };
		Pacer pacer = new Pacer(10, () -> now, nanos -> slept[0] += nanos);

		for (int i = 0; i < 100; i++) {
			pacer.beforeSending();
			now += 500_000_000L;
		}

		assertEquals(0, slept[0]);
	}
}
