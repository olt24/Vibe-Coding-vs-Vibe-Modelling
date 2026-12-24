package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.atomic.AtomicInteger;

import org.junit.jupiter.api.Test;

class RealPacerTests {

	private final CountDownLatch stop = new CountDownLatch(1);
	private final AtomicInteger calls = new AtomicInteger();

	private RealPacer pacer(long start, int speed) {
		return new RealPacer(start, speed, stop, calls::incrementAndGet);
	}

	private static long millisSince(long start) {
		return (System.nanoTime() - start) / 1_000_000;
	}

	@Test
	void countsDeadlinesFromTheStartDividedByTheSpeed() {
		assertEquals(1_000 + 250_000_000L, pacer(1_000, 4).deadline(1_000));
		assertTrue(pacer(0, 1).deadline(Long.MAX_VALUE) > 0, "very long times do not overflow");
	}

	@Test
	void reachesAbsoluteDeadlinesWithoutAccumulatingDelays() throws InterruptedException {
		long start = System.nanoTime();
		RealPacer pacer = pacer(start, 100);

		for (int step = 1; step <= 100; step++) {
			assertTrue(pacer.waitUntil(step * 300L));
		}
		pacer.finish(30_000);

		long taken = millisSince(start);
		assertTrue(taken >= 300 && taken < 600, () -> "took " + taken + " ms");
		assertEquals(100, calls.get());
	}

	@Test
	void waitsOutTheLastFractionOfAMillisecondOnlyAtTheEnd() throws InterruptedException {
		long start = System.nanoTime();
		RealPacer pacer = pacer(start, 10_000);

		pacer.finish(5_000);

		assertTrue(System.nanoTime() - start >= 500_000);
	}

	@Test
	void endsAWaitAtOnceWhenStopped() throws InterruptedException {
		long start = System.nanoTime();
		RealPacer pacer = pacer(start, 1);
		Thread.ofVirtual().start(() -> {
			try {
				Thread.sleep(50);
			} catch (InterruptedException ignored) {
				Thread.currentThread().interrupt();
			}
			stop.countDown();
		});

		assertFalse(pacer.waitUntil(60_000));
		pacer.finish(60_000);

		assertTrue(millisSince(start) < 1_000);
		assertTrue(pacer.stopRequested());
		assertFalse(pacer.waitUntil(0));
	}
}
