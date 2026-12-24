package com.SE.Vibe.Coding_Base.simulation.run;

import static org.junit.jupiter.api.Assertions.*;

import java.util.concurrent.CountDownLatch;
import org.junit.jupiter.api.Test;

class RealTimePacerTest {

	@Test
	void waitsUntilTheAbsoluteDeadline() {
		RealTimePacer p = new RealTimePacer(System.nanoTime(), 100, new CountDownLatch(1));
		long t0 = System.nanoTime();
		assertTrue(p.awaitModelTime(10_000)); // 10 s plant at speed 100 = 100 ms
		double ms = (System.nanoTime() - t0) / 1e6;
		assertTrue(ms >= 90 && ms < 250, "waited " + ms + " ms");
	}

	@Test
	void doesNotWaitWhenTheDeadlineHasPassedOrIsLessThanOneMillisecondAway() {
		RealTimePacer p = new RealTimePacer(System.nanoTime() - 5_000_000_000L, 1, new CountDownLatch(1));
		long t0 = System.nanoTime();
		assertTrue(p.awaitModelTime(1_000));
		assertTrue((System.nanoTime() - t0) / 1e6 < 20);
		RealTimePacer q = new RealTimePacer(System.nanoTime(), 10_000, new CountDownLatch(1));
		t0 = System.nanoTime();
		assertTrue(q.awaitModelTime(5)); // 0.5 microseconds
		assertTrue((System.nanoTime() - t0) / 1e6 < 20);
	}

	@Test
	void delaysDoNotAccumulateOverManySmallSteps() {
		// 200 steps of 100 ms plant at speed 100 = 1 ms each; total must be about 200 ms, not 200 x timer granularity
		long start = System.nanoTime();
		RealTimePacer p = new RealTimePacer(start, 100, new CountDownLatch(1));
		for (int i = 1; i <= 200; i++) {
			assertTrue(p.awaitModelTime(i * 100L));
		}
		double ms = (System.nanoTime() - start) / 1e6;
		assertTrue(ms >= 190 && ms < 400, "total " + ms + " ms");
	}

	@Test
	void releasingTheLatchEndsTheWaitAtOnceAndReturnsFalse() throws Exception {
		CountDownLatch stop = new CountDownLatch(1);
		RealTimePacer p = new RealTimePacer(System.nanoTime(), 1, stop);
		boolean[] result = { true };
		Thread t = new Thread(() -> result[0] = p.awaitModelTime(60_000)); // would wait a minute
		t.start();
		Thread.sleep(100);
		long t0 = System.nanoTime();
		stop.countDown();
		t.join(2000);
		assertFalse(t.isAlive());
		assertFalse(result[0]);
		assertTrue((System.nanoTime() - t0) / 1e6 < 500);
	}

	@Test
	void aReleasedLatchStopsBeforeAnyFurtherStep() {
		CountDownLatch stop = new CountDownLatch(1);
		stop.countDown();
		assertFalse(new RealTimePacer(System.nanoTime(), 1, stop).awaitModelTime(0));
	}

	@Test
	void speedMustBePositive() {
		assertThrows(IllegalArgumentException.class, () -> new RealTimePacer(0, 0, new CountDownLatch(1)));
	}
}
