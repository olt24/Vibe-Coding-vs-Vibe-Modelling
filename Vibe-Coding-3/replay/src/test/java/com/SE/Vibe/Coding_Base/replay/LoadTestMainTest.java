package com.SE.Vibe.Coding_Base.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Duration;
import java.util.List;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.TimeUnit;

import com.SE.Vibe.Coding_Base.ingestion.FakeBroker;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

/** The load generator's settings, and a run against the stand-in broker. */
class LoadTestMainTest {

	private final List<String> log = new CopyOnWriteArrayList<>();
	private final List<String> errors = new CopyOnWriteArrayList<>();

	@Test
	void settingsHaveTheDefaultsOfAFullLoadTest() {
		LoadSettings settings = LoadSettings.from();

		assertEquals(new LoadSettings("tcp://localhost:1883", 500, 600, Path.of("material/simple_process.csv")),
				settings);
		assertEquals(300_000, settings.messages());
	}

	@Test
	void eachSettingCanBeGiven() {
		LoadSettings settings = LoadSettings.from("brokerUrl=tcp://broker:11883", "rate= 20 ", "seconds=3",
				"file=other.csv");

		assertEquals(new LoadSettings("tcp://broker:11883", 20, 3, Path.of("other.csv")), settings);
		assertEquals(60, settings.messages());
	}

	@ParameterizedTest
	@CsvSource({
			"rate=0, rate", "rate=-5, rate", "rate=2.5, rate", "rate=fast, rate", "rate=, rate",
			"seconds=0, seconds", "seconds=1e3, seconds", "seconds=99999999999, seconds",
			"brokerUrl=localhost:1883, brokerUrl", "brokerUrl=http://localhost, brokerUrl",
			"file=no/such/file.csv, file", "speed=2, speed", "rate, rate" })
	void anUnusableSettingEndsWithAnErrorThatNamesIt(String argument, String name) {
		int code = assertTimeoutPreemptively(Duration.ofSeconds(20),
				() -> LoadTestMain.run(new String[] { argument }, log::add, errors::add));

		assertEquals(LoadTestMain.BAD_SETTINGS, code);
		assertTrue(errors.size() == 1 && errors.get(0).contains(name), errors.toString());
		assertEquals(List.of(), log, "nothing was published or announced");
	}

	@Test
	void publishesRateTimesSecondsMessagesWithQos1AndNotRetained(@TempDir Path directory) throws IOException {
		// The recorded retain flag is set and the recorded QoS is 0: neither is used.
		Path file = Files.writeString(directory.resolve("two.csv"),
				"PLC/a,\"{\"\"value\"\": 1}\",0,True,1.0,0.01\nPLC/ignored,not JSON,0,True,9.0,8.0\n");
		try (FakeBroker broker = new FakeBroker()) {
			int code = assertTimeoutPreemptively(Duration.ofSeconds(20), () -> LoadTestMain.run(
					arguments(broker, 300, 1, file), log::add, errors::add));

			assertEquals(LoadTestMain.OK, code, errors.toString());
			assertEquals(300, broker.published().size());
			for (int i = 0; i < 300; i++) {
				FakeBroker.Published message = broker.published().get(i);
				assertEquals(i % 2 == 0 ? "PLC/a" : "PLC/ignored", message.topic(), "message " + i);
				assertEquals(1, message.qos());
				assertFalse(message.retained());
			}
			assertTrue(log.get(0).contains("never the line's"), log.toString());
			String last = log.get(log.size() - 1);
			assertTrue(last.startsWith("Published 300 of 300 messages in ") && last.endsWith("acknowledged 300"),
					last);
		}
	}

	@Test
	void aRunThatLosesItsBrokerFailsAndDoesNotSendAnythingAgain(@TempDir Path directory) throws Exception {
		Path file = Files.writeString(directory.resolve("one.csv"), "PLC/a,x,0,False,1.0,0.01\n");
		try (FakeBroker broker = new FakeBroker()) {
			String[] arguments = arguments(broker, 100, 60, file);
			CompletableFuture<Integer> run = CompletableFuture.supplyAsync(() -> {
				try {
					return LoadTestMain.run(arguments, log::add, errors::add);
				}
				catch (InterruptedException ex) {
					throw new IllegalStateException(ex);
				}
			});
			// Takes the first CONNECT, so that a further one would stand out below.
			broker.awaitConnect();
			FakeBroker.await("some messages", () -> broker.published().size() >= 20);
			broker.stop();
			broker.start();

			assertEquals(LoadTestMain.FAILED, run.get(20, TimeUnit.SECONDS));
			assertTrue(errors.get(0).contains("the connection was lost"), errors.toString());
			assertTrue(broker.noConnectWithin(Duration.ofSeconds(3)), "it connected again");
			// With no second connection, all the broker has came over the first one. It may still have been
			// reading messages when it stopped, so they cannot be counted at that moment; but it can never
			// have more than the generator says it published.
			String report = log.stream().filter(line -> line.startsWith("Published ")).findFirst().orElseThrow();
			int published = Integer.parseInt(report.split(" ")[1]);
			assertTrue(published < 100 * 60, "the run was not cut short: " + report);
			assertTrue(broker.published().size() <= published,
					"the broker has " + broker.published().size() + " messages; " + report);
		}
	}

	private static String[] arguments(FakeBroker broker, int rate, int seconds, Path file) {
		return new String[] { "brokerUrl=" + broker.url(), "rate=" + rate, "seconds=" + seconds, "file=" + file };
	}
}
