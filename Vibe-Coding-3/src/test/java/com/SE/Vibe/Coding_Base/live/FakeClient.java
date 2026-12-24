package com.SE.Vibe.Coding_Base.live;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doAnswer;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

import java.io.IOException;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;

/** A WebSocket session that records what it is sent, and can stop accepting data or fail. */
final class FakeClient {

	private static final AtomicInteger NUMBER = new AtomicInteger();

	final WebSocketSession session = mock(WebSocketSession.class);
	final List<String> received = new CopyOnWriteArrayList<>();
	final List<CloseStatus> closed = new CopyOnWriteArrayList<>();
	/** The most sends that were ever running at the same time. */
	final AtomicInteger concurrentSends = new AtomicInteger();

	private final AtomicInteger running = new AtomicInteger();
	private volatile CountDownLatch gate = new CountDownLatch(0);
	private volatile boolean broken;

	FakeClient() {
		String id = "client-" + NUMBER.incrementAndGet();
		when(session.getId()).thenReturn(id);
		when(session.isOpen()).thenReturn(true);
		try {
			doAnswer(call -> {
				int now = running.incrementAndGet();
				concurrentSends.accumulateAndGet(now, Math::max);
				try {
					gate.await(30, TimeUnit.SECONDS);
					if (broken) {
						throw new IOException("broken connection");
					}
					received.add(((TextMessage) call.getArgument(0)).getPayload());
					return null;
				}
				finally {
					running.decrementAndGet();
				}
			}).when(session).sendMessage(any());
			doAnswer(call -> closed.add(call.getArgument(0))).when(session).close(any(CloseStatus.class));
		}
		catch (IOException ex) {
			throw new AssertionError(ex);
		}
	}

	/** From now on, sends block until {@link #resume()}. */
	void stall() {
		gate = new CountDownLatch(1);
	}

	void resume() {
		gate.countDown();
	}

	void breakConnection() {
		broken = true;
	}

	boolean isSending() {
		return running.get() > 0;
	}
}
