package com.SE.Vibe.Coding_Base.live;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.Socket;
import java.time.Duration;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;

/** A real client that completes the handshake and then never reads, against the real server. */
@Timeout(60)
@DirtiesContext
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = "ftdt.test.context=stalled-socket")
class StalledSocketTest {

	@LocalServerPort
	private int port;

	@Autowired
	private LivePush push;

	@Test
	void aClientThatStopsReadingIsDisconnectedAfterTheSendTimeLimit() throws Exception {
		try (Socket stalled = DeafClient.connect(port)) {
			await(Duration.ofSeconds(5), () -> push.clientCount() == 1, "the client is registered");

			long begin = System.nanoTime();
			// Keeps something due all the time, so the buffers fill and a send blocks.
			while (push.clientCount() > 0 && System.nanoTime() - begin < Duration.ofSeconds(40).toNanos()) {
				push.sampleActivity();
				Thread.onSpinWait();
			}
			Duration took = Duration.ofNanos(System.nanoTime() - begin);

			assertEquals(0, push.clientCount(), "still connected after " + took);
			// Not before the 5 s limit; filling the buffers and Tomcat's closing add to it.
			assertTrue(took.compareTo(Duration.ofSeconds(4)) > 0, "disconnected after only " + took);
			assertTrue(took.compareTo(Duration.ofSeconds(20)) < 0, "disconnected only after " + took);
			System.out.println("STALLED_CLIENT_DISCONNECTED_AFTER_MS " + took.toMillis());
		}
	}

	private static void await(Duration timeout, java.util.function.BooleanSupplier condition, String what)
			throws InterruptedException {
		long deadline = System.nanoTime() + timeout.toNanos();
		while (!condition.getAsBoolean()) {
			assertTrue(System.nanoTime() < deadline, "timed out waiting until " + what);
			Thread.sleep(10);
		}
	}
}
