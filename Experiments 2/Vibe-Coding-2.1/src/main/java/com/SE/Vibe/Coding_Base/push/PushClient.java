package com.SE.Vibe.Coding_Base.push;

import java.io.IOException;
import java.util.concurrent.ArrayBlockingQueue;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.atomic.AtomicBoolean;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;

/**
 * One connected client with its own queue and sending thread, so a client that reads slowly delays nobody
 * else. A client that falls too far behind is closed; it reconnects and loads the current values.
 */
final class PushClient {

	static final int QUEUE_CAPACITY = 1_000;

	private static final Logger LOG = LoggerFactory.getLogger(PushClient.class);

	private final WebSocketSession session;
	private final Runnable onClose;
	private final BlockingQueue<String> queue = new ArrayBlockingQueue<>(QUEUE_CAPACITY);
	private final AtomicBoolean closed = new AtomicBoolean();
	private final Thread sender;

	PushClient(WebSocketSession session, Runnable onClose) {
		this.session = session;
		this.onClose = onClose;
		sender = Thread.ofVirtual().name("push-" + session.getId()).start(this::drain);
	}

	/** Queues a message; never blocks. */
	void send(String message) {
		if (!closed.get() && !queue.offer(message)) {
			LOG.warn("Closing a WebSocket client that does not keep up");
			close(CloseStatus.SESSION_NOT_RELIABLE);
		}
	}

	/** Ends the sending thread of a connection that is already gone. */
	void stop() {
		if (closed.compareAndSet(false, true)) {
			sender.interrupt();
		}
	}

	void close(CloseStatus status) {
		if (closed.compareAndSet(false, true)) {
			onClose.run();
			sender.interrupt();
			// Closing may wait for a stalled connection, so the caller does not do it.
			Thread.ofVirtual().start(() -> {
				try {
					session.close(status);
				} catch (IOException | RuntimeException problem) {
					LOG.debug("Closing a WebSocket session failed", problem);
				}
			});
		}
	}

	private void drain() {
		try {
			while (!closed.get()) {
				session.sendMessage(new TextMessage(queue.take()));
			}
		} catch (InterruptedException stopped) {
			Thread.currentThread().interrupt();
		} catch (IOException | RuntimeException problem) {
			LOG.debug("Sending to a WebSocket client failed", problem);
			close(CloseStatus.SESSION_NOT_RELIABLE);
		}
	}
}
