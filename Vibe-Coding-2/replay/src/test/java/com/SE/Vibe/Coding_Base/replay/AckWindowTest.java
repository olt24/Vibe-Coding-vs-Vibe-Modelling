package com.SE.Vibe.Coding_Base.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.time.Duration;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;

import org.junit.jupiter.api.Test;

class AckWindowTest {

	private static final Duration LONG = Duration.ofSeconds(10);

	private final AckWindow window = new AckWindow(MqttPublisher.IN_FLIGHT_LIMIT);

	private interface Wait {
		void run() throws ReplayException, InterruptedException;
	}

	@Test
	void theLimitIsAThousand() {
		assertEquals(1000, MqttPublisher.IN_FLIGHT_LIMIT);
		assertEquals(1000, MqttPublisher.options().getMaxInflight());
	}

	@Test
	void theMessageAfterAThousandUnacknowledgedOnesWaitsForAnAcknowledgement() throws Exception {
		fill();
		CompletableFuture<Void> next = inBackground(window::take);
		assertStillWaiting(next);

		window.acknowledged();

		next.get(10, TimeUnit.SECONDS);
	}

	@Test
	void aFailureEndsAWaitingTake() {
		fill();
		CompletableFuture<Void> next = inBackground(window::take);
		assertStillWaiting(next);

		window.fail("lost");

		assertEquals("lost", failureOf(next));
	}

	@Test
	void afterAFailureNothingIsAcceptedAndTheFirstReasonIsKept() {
		window.fail("first");
		window.fail("second");

		assertEquals("first", assertThrows(ReplayException.class, window::take).getMessage());
		assertEquals("first", assertThrows(ReplayException.class, () -> window.awaitAll(LONG)).getMessage());
	}

	@Test
	void finishingWaitsForEveryAcknowledgement() throws Exception {
		window.take();
		window.take();
		CompletableFuture<Void> all = inBackground(() -> window.awaitAll(LONG));
		window.acknowledged();
		assertStillWaiting(all);

		window.acknowledged();

		all.get(10, TimeUnit.SECONDS);
	}

	@Test
	void finishingFailsWhenAcknowledgementsStayOut() throws Exception {
		window.take();

		ReplayException failure = assertThrows(ReplayException.class,
				() -> window.awaitAll(Duration.ofMillis(300)));

		assertTrue(failure.getMessage().startsWith("1 messages were not acknowledged"), failure.getMessage());
	}

	private void fill() {
		assertTimeoutPreemptively(LONG, () -> {
			for (int i = 0; i < 1000; i++) {
				window.take();
			}
		});
	}

	/** Runs a wait on another thread. */
	private static CompletableFuture<Void> inBackground(Wait wait) {
		return CompletableFuture.runAsync(() -> {
			try {
				wait.run();
			} catch (ReplayException | InterruptedException failure) {
				throw new IllegalStateException(failure.getMessage(), failure);
			}
		});
	}

	private static void assertStillWaiting(CompletableFuture<Void> waiting) {
		assertThrows(TimeoutException.class, () -> waiting.get(500, TimeUnit.MILLISECONDS));
	}

	private static String failureOf(CompletableFuture<Void> waiting) {
		return assertThrows(ExecutionException.class, () -> waiting.get(10, TimeUnit.SECONDS))
				.getCause().getMessage();
	}
}
