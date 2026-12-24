package com.SE.Vibe.Coding_Base.ingestion;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.Test;

class ReconnectLoopTests {

	/**
	 * A scripted broker. Each character of the script is the outcome of one attempt: {@code +} connects (and
	 * is lost again), {@code -} fails. After the script every attempt fails.
	 */
	private static final class ScriptedBroker implements BrokerConnection {

		private final String script;
		final List<String> events = new ArrayList<>();
		private int attempts;

		ScriptedBroker(String script) {
			this.script = script;
		}

		@Override
		public void open() throws Exception {
			boolean succeeds = attempts < script.length() && script.charAt(attempts) == '+';
			attempts++;
			events.add(succeeds ? "open" : "fail");
			if (!succeeds) {
				throw new Exception("refused");
			}
		}

		@Override
		public void awaitLoss() {
			events.add("lost");
		}

		@Override
		public void close() {
		}
	}

	private final List<Long> waits = new ArrayList<>();

	private List<String> run(String script, int maxAttempts) {
		ScriptedBroker broker = new ScriptedBroker(script);
		new ReconnectLoop(broker, 5_000, maxAttempts, waits::add).run();
		return broker.events;
	}

	@Test
	void retriesFiveTimesAfterAFailedFirstConnectAndGivesUp() {
		List<String> events = run("", 5);

		assertEquals(List.of("fail", "fail", "fail", "fail", "fail", "fail"), events, "first attempt and 5 retries");
		assertEquals(List.of(5_000L, 5_000L, 5_000L, 5_000L, 5_000L), waits);
	}

	@Test
	void retriesAfterALostConnectionAndConnectsAgain() {
		List<String> events = run("+--+", 5);

		assertEquals(List.of("open", "lost", "fail", "fail", "open", "lost", "fail", "fail", "fail", "fail", "fail"),
				events);
	}

	@Test
	void resetsTheCountAfterEverySuccessfulConnection() {
		List<String> events = run("--+-+", 2);

		assertEquals(List.of("fail", "fail", "open", "lost", "fail", "open", "lost", "fail", "fail"), events);
	}

	@Test
	void doesNotRetryWhenNoAttemptsAreAllowed() {
		assertEquals(List.of("open", "lost"), run("+", 0));
		assertEquals(List.of(), waits);
	}

	@Test
	void returnsWhenInterruptedWhileWaiting() {
		ScriptedBroker broker = new ScriptedBroker("");

		new ReconnectLoop(broker, 5_000, 5, millis -> {
			throw new InterruptedException();
		}).run();

		assertEquals(List.of("fail"), broker.events);
		assertEquals(true, Thread.interrupted());
	}
}
