package com.SE.Vibe.Coding_Base.simulation;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.concurrent.CountDownLatch;
import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicLong;
import org.junit.jupiter.api.Test;

class RealPacerTest {

	private static long ms(long fromNanos) {
		return (System.nanoTime() - fromNanos) / 1_000_000L;
	}

	@Test
	void waitsForTheDeadlineOfTheModelTimeDividedBySpeed() {
		RealPacer pacer = new RealPacer(System.nanoTime(), 10, new CountDownLatch(1));
		long start = System.nanoTime();
		assertTrue(pacer.advanceTo(500)); // 500 ms of model time at speed 10: 50 ms
		long elapsed = ms(start);
		assertTrue(elapsed >= 45 && elapsed < 300, "waited " + elapsed + " ms");
	}

	@Test
	void doesNotWaitWhenLessThanOneMillisecondAhead() {
		RealPacer pacer = new RealPacer(System.nanoTime(), 1000, new CountDownLatch(1));
		long start = System.nanoTime();
		assertTrue(pacer.advanceTo(500)); // 0.5 ms
		assertTrue(ms(start) < 20, "waited " + ms(start) + " ms");
	}

	@Test
	void aDeadlineInThePastReturnsAtOnce() {
		RealPacer pacer = new RealPacer(System.nanoTime() - 5_000_000_000L, 1, new CountDownLatch(1));
		long start = System.nanoTime();
		assertTrue(pacer.advanceTo(1000));
		assertTrue(ms(start) < 20);
	}

	@Test
	void usesAbsoluteDeadlinesSoThatDelaysDoNotAccumulate() {
		RealPacer pacer = new RealPacer(System.nanoTime(), 100, new CountDownLatch(1));
		long start = System.nanoTime();
		for (int i = 1; i <= 100; i++) {
			assertTrue(pacer.advanceTo(i * 100L)); // 100 x 1 ms, ending at model time 10,000 ms = 100 ms real
		}
		long elapsed = ms(start);
		assertTrue(elapsed >= 95 && elapsed < 400, "100 small waits took " + elapsed + " ms");
	}

	@Test
	void aReleasedLatchStopsAtOnce() {
		CountDownLatch stop = new CountDownLatch(1);
		RealPacer pacer = new RealPacer(System.nanoTime(), 1, stop);
		assertFalse(pacer.stopped());
		stop.countDown();
		assertTrue(pacer.stopped());
		long start = System.nanoTime();
		assertFalse(pacer.advanceTo(60_000));
		assertTrue(ms(start) < 20);
	}

	@Test
	void aStopEndsALongWaitQuickly() throws Exception {
		CountDownLatch stop = new CountDownLatch(1);
		RealPacer pacer = new RealPacer(System.nanoTime(), 1, stop);
		AtomicBoolean result = new AtomicBoolean(true);
		AtomicLong tookMs = new AtomicLong();
		Thread waiter = new Thread(() -> {
			long start = System.nanoTime();
			result.set(pacer.advanceTo(60_000)); // would take a minute
			tookMs.set(ms(start));
		});
		waiter.start();
		Thread.sleep(100);
		stop.countDown();
		waiter.join(3000);
		assertFalse(waiter.isAlive());
		assertFalse(result.get());
		assertTrue(tookMs.get() >= 90 && tookMs.get() < 1000, "took " + tookMs.get() + " ms");
	}

	@Test
	void anInterruptCountsAsAStop() throws Exception {
		RealPacer pacer = new RealPacer(System.nanoTime(), 1, new CountDownLatch(1));
		AtomicBoolean result = new AtomicBoolean(true);
		AtomicBoolean interrupted = new AtomicBoolean();
		Thread waiter = new Thread(() -> {
			result.set(pacer.advanceTo(60_000));
			interrupted.set(Thread.currentThread().isInterrupted());
		});
		waiter.start();
		Thread.sleep(100);
		waiter.interrupt();
		waiter.join(3000);
		assertFalse(waiter.isAlive());
		assertFalse(result.get());
		assertTrue(interrupted.get(), "the interrupt status is kept");
	}

	@Test
	void theModelTimeIsConsistentWithAnInstantPacerForTheSameModel() {
		// the slot's results must not depend on the pacer: a real pacer at a high speed gives the same results
		SimConfig cfg = SimConfig.defaults().withWorkpieces(2, 2).withErrors(20, 10).withSeed(3);
		for (SlotDefinition def : Slots.ALL) {
			SlotResult instant = new SlotProcessor(def, cfg, Batch.create(2, 2, cfg.packageOrder(), 3), 3, InstantPacer.INSTANCE, ActionLog.NONE).run();
			SlotResult real = new SlotProcessor(def, cfg, Batch.create(2, 2, cfg.packageOrder(), 3), 3,
					new RealPacer(System.nanoTime(), 100_000, new CountDownLatch(1)), ActionLog.NONE).run();
			assertEquals(instant, real, def.key());
		}
	}
}
