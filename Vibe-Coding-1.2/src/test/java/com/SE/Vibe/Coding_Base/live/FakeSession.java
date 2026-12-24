package com.SE.Vibe.Coding_Base.live;

import java.io.IOException;
import java.lang.reflect.Proxy;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;

import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;

/** A client connection that records what it is sent, and can block or fail like a bad connection. */
final class FakeSession {

	final List<String> sent = new CopyOnWriteArrayList<>();
	final List<String> sendingThreads = new CopyOnWriteArrayList<>();
	final List<CloseStatus> closes = new CopyOnWriteArrayList<>();
	/** Counted down as soon as a send has started. */
	final CountDownLatch sendStarted = new CountDownLatch(1);
	/** While set to a latch that is not yet open, every send blocks. */
	volatile CountDownLatch block;
	volatile boolean failSends;
	/** The most sends that were ever in progress at the same time. */
	volatile int mostConcurrentSends;
	private int concurrentSends;

	final WebSocketSession session;

	FakeSession(String id) {
		session = (WebSocketSession) Proxy.newProxyInstance(WebSocketSession.class.getClassLoader(),
				new Class<?>[] { WebSocketSession.class }, (proxy, method, arguments) -> switch (method.getName()) {
					case "getId" -> id;
					case "isOpen" -> closes.isEmpty();
					case "sendMessage" -> {
						send(((TextMessage) arguments[0]).getPayload());
						yield null;
					}
					case "close" -> {
						closes.add(arguments == null ? CloseStatus.NORMAL : (CloseStatus) arguments[0]);
						yield null;
					}
					case "hashCode" -> System.identityHashCode(proxy);
					case "equals" -> proxy == arguments[0];
					case "toString" -> "FakeSession " + id;
					default -> null;
				});
	}

	private void send(String payload) throws IOException, InterruptedException {
		synchronized (this) {
			mostConcurrentSends = Math.max(mostConcurrentSends, ++concurrentSends);
		}
		try {
			sendStarted.countDown();
			CountDownLatch gate = block;
			if (gate != null) {
				gate.await();
			}
			if (failSends) {
				throw new IOException("simulated broken connection");
			}
			sendingThreads.add(Thread.currentThread().getName());
			sent.add(payload);
		}
		finally {
			synchronized (this) {
				concurrentSends--;
			}
		}
	}

	long count(String type) {
		return sent.stream().filter(message -> message.startsWith("{\"type\":\"" + type + "\"")).count();
	}
}
