package com.SE.Vibe.Coding_Base.live;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.net.Socket;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.TimeUnit;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.context.SpringBootTest.WebEnvironment;
import org.springframework.boot.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;

/**
 * PER-2 on the server side: while 500 messages a second arrive, each of 5 real WebSocket clients
 * learns of at least 95 % of the twin changes within a second of the message's arrival. The time the
 * browser needs to draw them is measured by the browser tests.
 */
@Timeout(90)
@DirtiesContext(classMode = DirtiesContext.ClassMode.AFTER_EACH_TEST_METHOD)
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT, properties = "ftdt.test.context=push-latency")
class PushLatencyTest {

	private static final int CLIENTS = 5;
	private static final double REQUIRED_SHARE = 0.95;

	@LocalServerPort
	private int port;

	@Autowired
	private MessageProcessor processor;

	@Autowired
	private LivePush push;

	private final List<TimingClient> clients = new ArrayList<>();

	@AfterEach
	void closeClients() throws Exception {
		for (TimingClient client : clients) {
			client.close();
		}
	}

	@Test
	void everyOneOfFiveClientsGetsAtLeast95PercentOfTheChangesWithinASecond() throws Exception {
		NumberedLoad load = new NumberedLoad(10);
		connectClients(load);
		long begin = System.nanoTime();

		load.feed(processor);
		long end = System.nanoTime();

		assertTheLoadWasFedAtItsRate(load, 10);
		// Waited for before judging: the last changes are still on their way when the feeding ends.
		assertEveryClientHasTheLatestValues(load);
		assertEveryClientIsOnTime("PUSH_LATENCY", load, begin, end, 3 * load.lastNumber());
	}

	@Test
	void aStalledClientDelaysNeitherTheOtherFiveNorIngestion() throws Exception {
		NumberedLoad load = new NumberedLoad(12);
		try (Socket deaf = DeafClient.connect(port)) {
			connectClients(load);
			assertEquals(CLIENTS + 1, push.clientCount());
			// In normal traffic the buffers on the way to the deaf client could take longer to fill than
			// the test lasts. Frequent activity samples fill them soon.
			Flood flood = new Flood();
			flood.start();
			long begin = System.nanoTime();
			try {
				load.feed(processor);
			}
			finally {
				flood.interrupt();
				flood.join(5_000);
			}
			long end = System.nanoTime();

			// The proof that a send really was blocked: the backend gives a blocked one up after 5 s.
			assertTrue(flood.disconnectedAt != 0, "the stalled client was never disconnected during the load");
			long blockedFrom = flood.disconnectedAt - TimeUnit.MILLISECONDS.toNanos(LivePush.SEND_TIME_LIMIT_MILLIS);
			assertTrue(blockedFrom - begin > 0, "blocked before the load began");
			System.out.printf("STALLED_CLIENT disconnected %.1f s into the load%n",
					(flood.disconnectedAt - begin) / 1e9);

			assertTheLoadWasFedAtItsRate(load, 12);
			assertEveryClientHasTheLatestValues(load);
			// The changes of the five seconds in which the send was blocked, then all of them.
			assertEveryClientIsOnTime("STALLED_WHILE_BLOCKED", load, blockedFrom, flood.disconnectedAt, 1_000);
			assertEveryClientIsOnTime("STALLED_WHOLE_LOAD", load, begin, end, 3 * load.lastNumber());
			assertEquals(CLIENTS, push.clientCount(), "only the stalled client was disconnected");
		}
	}

	private void connectClients(NumberedLoad load) throws Exception {
		for (int i = 0; i < CLIENTS; i++) {
			clients.add(TimingClient.connect(port, load));
		}
	}

	private void assertTheLoadWasFedAtItsRate(NumberedLoad load, int seconds) {
		double slowest = load.processingMillis(1);
		double p99 = load.processingMillis(0.99);
		System.out.printf("INGESTION %d messages in %.3f s, processing 99th percentile %.3f ms, maximum %.1f ms%n",
				NumberedLoad.RATE * seconds, load.tookSeconds(), p99, slowest);
		assertTrue(load.tookSeconds() < seconds + 0.5, "feeding took " + load.tookSeconds() + " s");
		// Processing that waited for a client would take as long as that client's send.
		assertTrue(p99 < 50, "99th percentile of processing: " + p99 + " ms");
		assertTrue(slowest < 1_000, "slowest processing: " + slowest + " ms");
	}

	private void assertEveryClientIsOnTime(String label, NumberedLoad load, long from, long to, int atLeast) {
		for (int i = 0; i < clients.size(); i++) {
			List<Long> delays = clients.get(i).delays(load, from, to);
			assertTrue(delays.size() >= atLeast, "only " + delays.size() + " changes to judge");
			String figures = TimingClient.summary(delays);
			System.out.println(label + " client " + (i + 1) + ": " + figures);
			assertTrue(NumberedLoad.shareWithinASecond(delays) >= REQUIRED_SHARE,
					label + " client " + (i + 1) + ": " + figures);
		}
	}

	private void assertEveryClientHasTheLatestValues(NumberedLoad load) throws InterruptedException {
		for (TimingClient client : clients) {
			assertTrue(client.awaitLatestValues(load.lastNumber(), Duration.ofSeconds(5)),
					"a client lacks the latest values");
		}
	}

	/** Takes activity samples very often until the backend has disconnected one client. */
	private final class Flood extends Thread {

		volatile long disconnectedAt;

		@Override
		public void run() {
			try {
				while (push.clientCount() > CLIENTS) {
					push.sampleActivity();
					Thread.sleep(1);
				}
				disconnectedAt = System.nanoTime();
			}
			catch (InterruptedException e) {
				// The load is over.
			}
		}
	}
}
