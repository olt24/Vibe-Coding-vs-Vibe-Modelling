package com.SE.Vibe.Coding_Base.live;

import static org.assertj.core.api.Assertions.assertThat;

import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.TimeUnit;
import java.util.function.BooleanSupplier;

import com.SE.Vibe.Coding_Base.ingestion.MessageProcessor;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.test.annotation.DirtiesContext;

/**
 * SRS PER-2 on the running application: 5 clients at 500 messages per second, of
 * which every one changes a twin, a harsher load than the recording of the line.
 */
// An application of its own: the test changes twins and counts.
@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT, properties = "ftdt.test.context=push-latency")
@DirtiesContext
class PushLatencyTest {

	private static final int CLIENTS = 5;
	private static final Duration LOAD = Duration.ofSeconds(20);

	@LocalServerPort
	private int port;

	@Autowired
	private MessageProcessor processor;

	private final List<LoadClient> clients = new ArrayList<>();

	@AfterEach
	void disconnect() {
		clients.forEach(LoadClient::abort);
	}

	@Test
	void fiveClientsReceiveAtLeast95PercentOfTheChangesWithinOneSecond() throws InterruptedException {
		for (int i = 0; i < CLIENTS; i++) {
			clients.add(LoadClient.connect(port));
		}
		// Until each has the twins and the activity it gets on connecting.
		await(() -> clients.stream().allMatch(client -> client.received() >= 2));
		LineLoad load = new LineLoad(processor, false);
		long messages = LOAD.toSeconds() * LineLoad.RATE;

		long nanos = load.sendWhile(() -> load.sent() < messages);

		assertThat(TimeUnit.NANOSECONDS.toMillis(nanos)).as("the load was sent at 500 messages per second")
				.isBetween(LOAD.toMillis() - 100, LOAD.toMillis() + 1_000);
		assertThat(processor.counts().applied()).isEqualTo(messages);
		await(() -> clients.stream().allMatch(client -> load.hasFinalValues(client.receipts())));
		for (int i = 0; i < CLIENTS; i++) {
			LineLoad.Delays delays = load.delays(clients.get(i).receipts());
			System.out.println("PER-2, client " + (i + 1) + " of " + CLIENTS + ": " + delays);

			assertThat(delays.changes()).isEqualTo((int) messages);
			assertThat(delays.shareWithin(1000)).as("client %d: share of changes within 1 s (%s)", i + 1, delays)
					.isGreaterThanOrEqualTo(0.95);
		}
		System.out.println("PER-2: the slowest process() call took " + load.slowestProcessMillis() + " ms");
	}

	private static void await(BooleanSupplier condition) throws InterruptedException {
		Instant deadline = Instant.now().plusSeconds(15);
		while (!condition.getAsBoolean()) {
			assertThat(Instant.now()).as("timed out").isBefore(deadline);
			Thread.sleep(50);
		}
	}
}
