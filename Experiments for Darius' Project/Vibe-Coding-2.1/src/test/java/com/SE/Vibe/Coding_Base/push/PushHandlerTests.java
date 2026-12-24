package com.SE.Vibe.Coding_Base.push;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.lang.reflect.Proxy;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;

import com.fasterxml.jackson.databind.ObjectMapper;

class PushHandlerTests {

	private final PushHandler handler = new PushHandler(new ObjectMapper());
	private final CountDownLatch release = new CountDownLatch(1);

	@AfterEach
	void releaseStalledSessions() {
		release.countDown();
	}

	/** A session that records what is sent, or that never finishes sending. */
	private final class FakeSession {

		final List<String> sent = new CopyOnWriteArrayList<>();
		final CountDownLatch closed = new CountDownLatch(1);
		final WebSocketSession session;

		FakeSession(String id, boolean stalled) {
			session = (WebSocketSession) Proxy.newProxyInstance(getClass().getClassLoader(),
					new Class<?>[] { WebSocketSession.class }, (proxy, method, arguments) -> {
						switch (method.getName()) {
							case "getId":
								return id;
							case "isOpen":
								return true;
							case "sendMessage":
								if (stalled) {
									release.await();
								}
								sent.add(((TextMessage) arguments[0]).getPayload());
								return null;
							case "close":
								closed.countDown();
								return null;
							default:
								return null;
						}
					});
		}
	}

	private static void await(List<String> sent, int count) throws InterruptedException {
		for (int i = 0; i < 200 && sent.size() < count; i++) {
			Thread.sleep(10);
		}
	}

	@Test
	void sendsTypeAndData() throws InterruptedException {
		FakeSession client = new FakeSession("a", false);
		handler.afterConnectionEstablished(client.session);

		handler.broadcast("stats", Map.of("healthScore", -1));

		await(client.sent, 1);
		assertEquals(List.of("{\"type\":\"stats\",\"data\":{\"healthScore\":-1}}"), client.sent);
	}

	@Test
	void neverWaitsForAStalledClientAndClosesItWhenItFallsTooFarBehind() throws InterruptedException {
		FakeSession stalled = new FakeSession("stalled", true);
		FakeSession reading = new FakeSession("reading", false);
		handler.afterConnectionEstablished(stalled.session);
		handler.afterConnectionEstablished(reading.session);
		int messages = PushClient.QUEUE_CAPACITY + 10;

		long start = System.nanoTime();
		for (int i = 0; i < messages; i++) {
			handler.broadcast("n", i);
			// The reading client keeps up; only the stalled one fills its queue.
			await(reading.sent, i + 1);
		}

		assertTrue(System.nanoTime() - start < TimeUnit.SECONDS.toNanos(30));
		assertEquals(messages, reading.sent.size());
		assertTrue(stalled.closed.await(2, TimeUnit.SECONDS));
		assertEquals(1, reading.closed.getCount());
	}
}
