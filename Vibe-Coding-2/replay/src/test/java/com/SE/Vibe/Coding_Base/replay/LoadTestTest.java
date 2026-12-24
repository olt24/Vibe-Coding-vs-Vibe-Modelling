package com.SE.Vibe.Coding_Base.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.PrintStream;
import java.net.InetAddress;
import java.net.ServerSocket;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

/** The load generator with a simulated clock. Loading a broker is checked with a real one. */
class LoadTestTest {

	private static final long SECOND = 1_000_000_000L;

	/** Time passes only while the generator sleeps or its target takes long. */
	private static final class SimulatedTime implements Ticker {

		/** An arbitrary start, as System.nanoTime has. */
		private long now = 5 * SECOND;

		@Override
		public long nanoTime() {
			return now;
		}

		@Override
		public void sleepUntil(long deadline) {
			now = Math.max(now, deadline);
		}
	}

	private final SimulatedTime time = new SimulatedTime();
	private final long start = time.now;

	/** Records what it is given and when. */
	private class FakeTarget implements LoadGenerator.Target {

		final List<byte[]> payloads = new ArrayList<>();
		final List<String> topics = new ArrayList<>();
		final List<Long> times = new ArrayList<>();
		long publicationNanos;
		long lastAcknowledgementNanos;
		long lost = 0;
		int breaksAfter = Integer.MAX_VALUE;

		@Override
		public void publish(String topic, byte[] payload) throws ReplayException {
			if (payloads.size() == breaksAfter) {
				throw new ReplayException("The connection to the broker was lost");
			}
			topics.add(topic);
			payloads.add(payload);
			times.add(time.now - start);
			time.now += publicationNanos;
		}

		@Override
		public void finish() {
			time.now += lastAcknowledgementNanos;
		}

		@Override
		public long acknowledged() {
			return payloads.size() - lost;
		}
	}

	private final FakeTarget target = new FakeTarget();

	private LoadGenerator.Report run(Recording recording, int rate, int seconds, List<Long> progress)
			throws InterruptedException {
		return new LoadGenerator(time, target).run(recording, rate, seconds, progress::add);
	}

	@Test
	void publishesTheDefaultLoadEvenlyFromOneStartAndReportsProgressEveryMinute() throws Exception {
		List<Long> progress = new ArrayList<>();

		LoadGenerator.Report report = run(recordingM1(), 500, 600, progress);

		assertTrue(report.succeeded(), report.failure());
		assertEquals(300_000, report.wanted());
		assertEquals(300_000, report.published());
		assertEquals(300_000, report.acknowledged());
		for (int i = 0; i < 300_000; i++) {
			assertEquals(i * (SECOND / 500), target.times.get(i), "message " + i);
		}
		assertEquals(10, progress.size());
		assertEquals(30_000, progress.get(0));
		assertEquals(300_000, progress.get(9));
	}

	@Test
	void publishesEveryLineOfM1InFileOrderAndStartsAgainAfterTheLast() throws Exception {
		Recording recording = recordingM1();

		run(recording, 500, 70, new ArrayList<>());

		assertEquals(35_000, target.payloads.size());
		for (int i = 0; i < 35_000; i++) {
			Recording.Message line = recording.messages().get(i % 31_911);
			assertEquals(line.topic(), target.topics.get(i), "message " + i);
			assertSame(line.payload(), target.payloads.get(i), "message " + i);
		}
		// Among them lines that FT-DT ignores, such as those of a machine it does not know.
		assertTrue(target.topics.stream().anyMatch(topic -> topic.contains("/PunchingMachine01/")));
	}

	@Test
	void keepsAnUnevenRateExactOverTime() throws Exception {
		run(recordingM1(), 3, 100, new ArrayList<>());

		assertEquals(300, target.times.size());
		assertEquals(SECOND / 3, target.times.get(1));
		assertEquals(99 * SECOND, target.times.get(297));
	}

	@Test
	void makesUpForASlowPublication() throws Exception {
		target.publicationNanos = SECOND / 1000;

		LoadGenerator.Report report = run(recordingM1(), 500, 10, new ArrayList<>());

		assertTrue(report.succeeded(), report.failure());
		assertEquals(4_999 * (SECOND / 500), target.times.get(4_999));
	}

	@Test
	void failsWhenTheRateIsNotHeld() throws Exception {
		// 3 ms for each message, so 5,000 take 15 s.
		target.publicationNanos = 3 * SECOND / 1000;

		LoadGenerator.Report report = run(recordingM1(), 500, 10, new ArrayList<>());

		assertFalse(report.succeeded());
		assertEquals("the rate was not held: the load took 15.0 s instead of 10 s", report.failure());
		assertEquals(5_000, report.published());
		assertEquals(5_000, report.acknowledged());
	}

	@ParameterizedTest
	@CsvSource({ "1900, true", "2100, false" })
	void allowsTheLastAcknowledgementsTwoSeconds(long millisAfterTheDuration, boolean succeeds) throws Exception {
		// The last message goes out 2 ms before the 10 s end.
		target.lastAcknowledgementNanos = (millisAfterTheDuration + 2) * SECOND / 1000;

		assertEquals(succeeds, run(recordingM1(), 500, 10, new ArrayList<>()).succeeded());
	}

	@Test
	void failsWithTheCountsSoFarWhenTheConnectionIsLost() throws Exception {
		target.breaksAfter = 1_234;
		target.lost = 4;

		LoadGenerator.Report report = run(recordingM1(), 500, 10, new ArrayList<>());

		assertEquals("The connection to the broker was lost", report.failure());
		assertEquals(1_234, report.published());
		assertEquals(1_230, report.acknowledged());
		assertTrue(LoadTestMain.describe(report).startsWith("Load test failed: The connection to the broker was lost. "
				+ "Published 1234 of 5000 messages, acknowledged 1230, in "));
	}

	@Test
	void failsWhenAcknowledgementsAreMissing() throws Exception {
		target.lost = 1;

		LoadGenerator.Report report = run(recordingM1(), 500, 10, new ArrayList<>());

		assertEquals("the broker acknowledged only 4999 of 5000 messages", report.failure());
	}

	@Test
	void reportsWhatWasPublishedAndAcknowledged() {
		assertEquals("Published 300000 of 300000 messages, acknowledged 300000, in 600.0 s (500.0 per second)",
				LoadTestMain.describe(new LoadGenerator.Report(300_000, 300_000, 300_000, 600 * SECOND, null)));
	}

	@Test
	void hasTheDefaultsOfThePlan() {
		LoadTestMain.Load defaults = new LoadTestMain.Load("tcp://localhost:1883", 500, 600,
				Path.of("material/simple_process.csv"));

		assertEquals(defaults, LoadTestMain.Load.from());
		assertEquals(defaults, LoadTestMain.Load.from("", " ", "", ""));
		assertEquals(new LoadTestMain.Load("tcp://other:1", 100, 5, Path.of("m.csv")),
				LoadTestMain.Load.from("tcp://other:1", "100", "5", "m.csv"));
	}

	@ParameterizedTest
	@CsvSource({ "0, 5, rate", "many, 5, rate", "500, -1, seconds", "500, 1.5, seconds" })
	void namesAnUnusableSetting(String rate, String seconds, String named) throws Exception {
		Result result = main("tcp://localhost:1883", rate, seconds, RecordingTest.M1.toString());

		assertEquals(2, result.exitCode());
		assertTrue(result.output().startsWith("Cannot start: " + named + " must be"), result.output());
	}

	@Test
	void failsAtOnceWithoutABrokerAndWithoutShowingCredentials() throws Exception {
		int closedPort;
		try (ServerSocket socket = new ServerSocket(0, 1, InetAddress.getLoopbackAddress())) {
			closedPort = socket.getLocalPort();
		}

		Result result = assertTimeoutPreemptively(Duration.ofSeconds(20),
				() -> main("tcp://user:secret@127.0.0.1:" + closedPort, "500", "5", RecordingTest.M1.toString()));

		assertEquals(1, result.exitCode());
		assertFalse(result.output().contains("secret"), result.output());
		assertTrue(result.output().contains("cannot connect to the broker"), result.output());
		assertTrue(result.output().contains("Published 0, acknowledged 0"), result.output());
	}

	private record Result(int exitCode, String output) {
	}

	private static Result main(String... arguments) throws InterruptedException {
		ByteArrayOutputStream bytes = new ByteArrayOutputStream();
		int exitCode = LoadTestMain.run(new PrintStream(bytes, true, StandardCharsets.UTF_8), arguments);
		String output = bytes.toString(StandardCharsets.UTF_8);
		assertFalse(output.contains("Exception"), output);
		return new Result(exitCode, output);
	}

	private static Recording recordingM1() throws IOException {
		return Recording.read(RecordingTest.M1);
	}
}
