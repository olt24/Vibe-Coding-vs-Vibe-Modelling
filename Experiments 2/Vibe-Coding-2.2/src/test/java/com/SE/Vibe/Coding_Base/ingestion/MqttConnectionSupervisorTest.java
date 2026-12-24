package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.concurrent.atomic.AtomicReference;
import java.util.function.BooleanSupplier;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

class MqttConnectionSupervisorTest {

	/** Fails the first {@code failuresPerEpisode} attempts of each episode, then connects. */
	static class FakeConnector implements MqttConnectionSupervisor.Connector {
		final int failuresPerEpisode;
		final List<Long> times = Collections.synchronizedList(new ArrayList<>());
		final AtomicReference<Runnable> lost = new AtomicReference<>();
		int failedInEpisode;
		int connects;

		FakeConnector(int failuresPerEpisode) {
			this.failuresPerEpisode = failuresPerEpisode;
		}

		@Override
		public synchronized void connect(Runnable onLost) throws Exception {
			times.add(System.nanoTime());
			if (failedInEpisode < failuresPerEpisode) {
				failedInEpisode++;
				throw new java.io.IOException("no broker");
			}
			failedInEpisode = 0;
			connects++;
			lost.set(onLost);
		}
	}

	MqttConnectionSupervisor supervisor;

	@AfterEach
	void stop() {
		if (supervisor != null) {
			supervisor.stop();
		}
	}

	private static void await(BooleanSupplier condition) throws InterruptedException {
		long deadline = System.currentTimeMillis() + 5000;
		while (!condition.getAsBoolean() && System.currentTimeMillis() < deadline) {
			Thread.sleep(5);
		}
		assertTrue(condition.getAsBoolean(), "condition not reached in time");
	}

	@Test
	void connectsAtOnceWhenTheBrokerIsThere() throws InterruptedException {
		FakeConnector c = new FakeConnector(0);
		supervisor = new MqttConnectionSupervisor(c, 10, 5);
		supervisor.start();
		await(() -> c.connects == 1);
		assertEquals(1, supervisor.attempts());
	}

	@Test
	void retriesAfterAFailureUntilTheBrokerAnswers() throws InterruptedException {
		FakeConnector c = new FakeConnector(3);
		supervisor = new MqttConnectionSupervisor(c, 10, 5);
		supervisor.start();
		await(() -> c.connects == 1);
		assertEquals(4, supervisor.attempts()); // the initial attempt and 3 retries
	}

	@Test
	void retriesAreSpacedByTheInterval() throws InterruptedException {
		FakeConnector c = new FakeConnector(3);
		supervisor = new MqttConnectionSupervisor(c, 60, 5);
		supervisor.start();
		await(() -> c.connects == 1);
		for (int i = 1; i < c.times.size(); i++) {
			long gapMs = (c.times.get(i) - c.times.get(i - 1)) / 1_000_000;
			assertTrue(gapMs >= 55, "gap " + gapMs + " ms");
		}
	}

	@Test
	void givesUpAfterTheConfiguredNumberOfRetries() throws InterruptedException {
		FakeConnector c = new FakeConnector(Integer.MAX_VALUE);
		supervisor = new MqttConnectionSupervisor(c, 5, 5);
		supervisor.start();
		await(() -> supervisor.attempts() == 6); // the initial attempt and 5 retries
		Thread.sleep(100);
		assertEquals(6, supervisor.attempts()); // no further attempts
		assertEquals(0, c.connects);
	}

	@Test
	void aLostConnectionStartsAFreshEpisodeWithAResetRetryCount() throws InterruptedException {
		FakeConnector c = new FakeConnector(2);
		supervisor = new MqttConnectionSupervisor(c, 5, 2); // 2 retries allowed per episode
		supervisor.start();
		await(() -> c.connects == 1);
		assertEquals(3, supervisor.attempts());
		c.lost.get().run(); // connection lost
		await(() -> c.connects == 2); // again 2 failures, then success: the count was reset
		assertEquals(6, supervisor.attempts());
		c.lost.get().run();
		await(() -> c.connects == 3);
	}

	@Test
	void stopEndsTheSupervisor() throws InterruptedException {
		FakeConnector c = new FakeConnector(Integer.MAX_VALUE);
		supervisor = new MqttConnectionSupervisor(c, 20, 1000);
		supervisor.start();
		await(() -> supervisor.attempts() >= 2);
		supervisor.stop();
		Thread.sleep(100);
		int after = supervisor.attempts();
		Thread.sleep(100);
		assertEquals(after, supervisor.attempts());
	}
}
