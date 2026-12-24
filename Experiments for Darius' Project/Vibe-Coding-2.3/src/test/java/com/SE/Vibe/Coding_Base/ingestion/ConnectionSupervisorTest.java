package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.*;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import org.junit.jupiter.api.Test;

class ConnectionSupervisorTest {

	@Test
	void brokerNeverAvailableGivesFiveRetriesFiveSecondsApartThenStops() {
		AtomicInteger attempts = new AtomicInteger();
		List<Long> sleeps = new ArrayList<>();
		var s = new ConnectionSupervisor(() -> {
			attempts.incrementAndGet();
			throw new java.io.IOException("refused");
		}, sleeps::add, 5000, 5);
		assertFalse(s.connectWithRetries());
		assertEquals(6, attempts.get(), "first attempt plus 5 retries");
		assertEquals(List.of(5000L, 5000L, 5000L, 5000L, 5000L), sleeps);
	}

	@Test
	void succeedsAfterSomeFailures() {
		AtomicInteger attempts = new AtomicInteger();
		List<Long> sleeps = new ArrayList<>();
		var s = new ConnectionSupervisor(() -> {
			if (attempts.incrementAndGet() < 3) {
				throw new java.io.IOException("refused");
			}
		}, sleeps::add, 5000, 5);
		assertTrue(s.connectWithRetries());
		assertEquals(3, attempts.get());
		assertEquals(2, sleeps.size());
	}

	@Test
	void everyOutageGetsTheFullNumberOfRetries() {
		AtomicInteger attempts = new AtomicInteger();
		boolean[] up = { false };
		var s = new ConnectionSupervisor(() -> {
			attempts.incrementAndGet();
			if (!up[0]) {
				throw new java.io.IOException("down");
			}
		}, ms -> {
		}, 1000, 2);
		assertFalse(s.connectWithRetries());
		assertEquals(3, attempts.get());
		up[0] = true;
		assertTrue(s.connectWithRetries());
		up[0] = false;
		attempts.set(0);
		assertFalse(s.connectWithRetries());
		assertEquals(3, attempts.get(), "count starts from zero after a success");
	}

	@Test
	void immediateSuccessNeedsNoSleep() {
		List<Long> sleeps = new ArrayList<>();
		assertTrue(new ConnectionSupervisor(() -> {
		}, sleeps::add, 5000, 5).connectWithRetries());
		assertTrue(sleeps.isEmpty());
	}

	@Test
	void zeroRetriesMeansOneAttempt() {
		AtomicInteger attempts = new AtomicInteger();
		assertFalse(new ConnectionSupervisor(() -> {
			attempts.incrementAndGet();
			throw new RuntimeException("x");
		}, ms -> {
		}, 10, 0).connectWithRetries());
		assertEquals(1, attempts.get());
	}

	@Test
	void interruptionStopsTheRetries() {
		var s = new ConnectionSupervisor(() -> {
			throw new RuntimeException("x");
		}, ms -> {
			throw new InterruptedException();
		}, 10, 5);
		assertFalse(s.connectWithRetries());
		assertTrue(Thread.interrupted());
	}
}
