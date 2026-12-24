package com.SE.Vibe.Coding_Base.live;

import static org.assertj.core.api.Assertions.assertThat;

import java.io.IOException;
import java.lang.reflect.Proxy;
import java.time.Instant;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.function.LongConsumer;

import com.SE.Vibe.Coding_Base.simulation.run.RunFeed;
import com.SE.Vibe.Coding_Base.simulation.run.RunStatus;
import com.SE.Vibe.Coding_Base.simulation.run.RunTracking;
import com.SE.Vibe.Coding_Base.twin.LiveTwinStore;
import com.SE.Vibe.Coding_Base.twin.Machine;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;

/**
 * With sessions whose sends can be held for ever, which a real network does not
 * do reliably in a test.
 */
class StuckSendTest {

	/** A session that records what it is sent, or never finishes sending. */
	private static final class FakeSession {

		final List<String> received = new CopyOnWriteArrayList<>();
		final CountDownLatch closed = new CountDownLatch(1);
		volatile long closedAt;
		volatile CloseStatus closeStatus;
		final WebSocketSession session;

		FakeSession(String id, boolean stuck) {
			session = (WebSocketSession) Proxy.newProxyInstance(WebSocketSession.class.getClassLoader(),
					new Class<?>[] { WebSocketSession.class }, (proxy, method, arguments) -> {
						switch (method.getName()) {
							case "getId":
								return id;
							case "isOpen":
								return closed.getCount() > 0;
							case "sendMessage":
								if (stuck) {
									closed.await();
									throw new IOException("closed while sending");
								}
								received.add(((TextMessage) arguments[0]).getPayload());
								return null;
							case "close":
								closeStatus = arguments == null ? CloseStatus.NORMAL : (CloseStatus) arguments[0];
								closedAt = System.nanoTime();
								closed.countDown();
								return null;
							case "toString":
								return "FakeSession " + id;
							case "hashCode":
								return id.hashCode();
							case "equals":
								return proxy == arguments[0];
							default:
								return null;
						}
					});
		}
	}

	private final LiveTwinStore twins = new LiveTwinStore();
	/** A line without simulation runs. */
	private static final RunFeed NO_RUNS = new RunFeed() {
		@Override
		public RunStatus status() {
			return new RunStatus(false, null, null, null, null, null, null, null, null, null, null);
		}

		@Override
		public RunTracking tracking() {
			return new RunTracking(null, 0, Map.of(), null, null, List.of());
		}

		@Override
		public void addEndListener(LongConsumer listener) {
			// None ever ends.
		}
	};

	private final LivePush push =
			new LivePush(twins, NO_RUNS, new ObjectMapper().registerModule(new JavaTimeModule()));

	@AfterEach
	void stop() {
		push.stop();
	}

	@Test
	void endsAConnectionWhoseSendLastsOverFiveSecondsWithoutDelayingAnyoneElse() throws Exception {
		FakeSession stalled = new FakeSession("stalled", true);
		FakeSession healthy = new FakeSession("healthy", false);
		push.connect(stalled.session);
		long connectedAt = System.nanoTime();
		push.connect(healthy.session);

		// The line keeps changing while one client takes nothing.
		long value = 0;
		long slowestUpdate = 0;
		while (stalled.closed.getCount() > 0 && System.nanoTime() - connectedAt < TimeUnit.SECONDS.toNanos(9)) {
			long next = ++value;
			long before = System.nanoTime();
			twins.update(Machine.HIGH_BAY_01, Instant.now(), draft -> draft.set("horizontal", next));
			slowestUpdate = Math.max(slowestUpdate, System.nanoTime() - before);
			String expected = "\"horizontal\":" + next;
			long deadline = before + TimeUnit.SECONDS.toNanos(1);
			while (healthy.received.stream().noneMatch(message -> message.contains(expected))) {
				assertThat(System.nanoTime()).as("update %d reaches the other client within 1 s", next)
						.isLessThan(deadline);
				Thread.sleep(5);
			}
			Thread.sleep(100);
		}

		assertThat(stalled.closed.await(1, TimeUnit.SECONDS)).as("the stalled connection is closed").isTrue();
		assertThat(TimeUnit.NANOSECONDS.toMillis(stalled.closedAt - connectedAt)).isBetween(5_000L, 6_500L);
		assertThat(stalled.closeStatus).isEqualTo(CloseStatus.SESSION_NOT_RELIABLE);
		assertThat(slowestUpdate).isLessThan(TimeUnit.MILLISECONDS.toNanos(500));
		assertThat(healthy.closed.getCount()).isEqualTo(1);
		assertThat(push.clientCount()).isEqualTo(1);
	}
}
