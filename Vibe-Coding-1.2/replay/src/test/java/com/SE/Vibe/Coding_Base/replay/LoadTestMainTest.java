package com.SE.Vibe.Coding_Base.replay;

import static com.SE.Vibe.Coding_Base.replay.RecordingBroker.await;
import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.PrintStream;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.time.Duration;
import java.util.List;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.TimeUnit;

import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;

/** The load test program against the recording broker, in real time. */
@Timeout(60)
class LoadTestMainTest {

	private static final String M1 = System.getProperty("ftdt.recording");

	private final ByteArrayOutputStream printed = new ByteArrayOutputStream();
	private final RecordingBroker broker = new RecordingBroker();

	@AfterEach
	void stopBroker() {
		broker.close();
	}

	@Test
	void publishesTheLoadAtItsRateAndReportsEveryAcknowledgement() throws Exception {
		long begin = System.nanoTime();

		int exitCode = run(broker.url(), "500", "2", M1);

		double took = (System.nanoTime() - begin) / 1e9;
		assertEquals(0, exitCode, printed());
		assertTrue(took >= 1.99, "took only " + took + " s");
		assertTrue(printed().startsWith("Published 1000 messages, acknowledged 1000, in 2.0 s"), printed());
		List<RecordingBroker.Publication> publications = broker.publications();
		assertEquals(1000, publications.size());
		Recording m1 = Recording.read(Path.of(M1));
		for (int i = 0; i < publications.size(); i++) {
			assertEquals(m1.messages().get(i).topic(), publications.get(i).topic());
			assertArrayEquals(m1.messages().get(i).payload(), publications.get(i).payload());
			assertEquals(1, publications.get(i).qos());
			assertFalse(publications.get(i).retain());
		}
	}

	@Test
	void finishesOnlyOnceTheBrokerHasAcknowledged() throws Exception {
		broker.holdAcknowledgements();
		CompletableFuture<Integer> load = CompletableFuture.supplyAsync(() -> run(broker.url(), "100", "1", M1));
		await("all 100 arrived", Duration.ofSeconds(20), () -> broker.publicationCount() == 100);
		broker.acknowledge(99);
		Thread.sleep(500);
		assertFalse(load.isDone());
		assertEquals("", printed(), "nothing is reported before the end");

		broker.acknowledge(1);

		assertEquals(0, load.get(10, TimeUnit.SECONDS).intValue(), printed());
		assertTrue(printed().startsWith("Published 100 messages, acknowledged 100,"), printed());
	}

	@Test
	void failsWhenTheRateWasNotKept() throws Exception {
		broker.holdAcknowledgements();
		CompletableFuture<Integer> load = CompletableFuture.supplyAsync(() -> run(broker.url(), "100", "1", M1));
		await("all 100 arrived", Duration.ofSeconds(20), () -> broker.publicationCount() == 100);
		// A broker that acknowledges seconds late.
		Thread.sleep(2_000);
		broker.acknowledgeEverythingFromNowOn();

		assertEquals(1, load.get(10, TimeUnit.SECONDS).intValue());
		assertTrue(printed().startsWith("Published 100 messages, acknowledged 100,"), printed());
	}

	@Test
	void countsEveryMessageOnceAlsoAcrossALostConnection() {
		broker.cutAfter(300);

		int exitCode = run(broker.url(), "1000", "1", M1);

		assertEquals(2, broker.connects());
		// The reconnection takes a second, so the rate may or may not count as kept.
		assertTrue(exitCode == 0 || exitCode == 1);
		assertTrue(printed().startsWith("Published 1000 messages, acknowledged 1000,"), printed());
	}

	@Test
	void rejectsUnusableSettingsWithoutPublishing() throws IOException {
		for (String[] bad : new String[][] {
				{ broker.url(), "0", "1", M1 }, { broker.url(), "-5", "1", M1 }, { broker.url(), "2.5", "1", M1 },
				{ broker.url(), "100001", "1", M1 }, { broker.url(), "5", "0", M1 }, { broker.url(), "5", "soon", M1 },
				{ "localhost:1883", "5", "1", M1 }, { broker.url(), "5", "1", "no-such-file.csv" },
				{ broker.url(), "5", "1" } }) {
			assertEquals(2, run(bad), String.join(" ", bad));
		}
		assertEquals(0, broker.connects());
		assertEquals("", printed());
	}

	private int run(String... args) {
		return LoadTestMain.run(args, new PrintStream(printed, true, StandardCharsets.UTF_8));
	}

	private String printed() {
		return printed.toString(StandardCharsets.UTF_8);
	}
}
