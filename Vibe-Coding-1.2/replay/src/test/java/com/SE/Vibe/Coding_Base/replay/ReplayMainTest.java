package com.SE.Vibe.Coding_Base.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Duration;
import java.util.List;
import java.util.Map;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.junit.jupiter.api.io.TempDir;

@Timeout(60)
class ReplayMainTest {

	@TempDir
	Path directory;

	@Test
	void replaysTheConfiguredNumberOfPassesInRealTimeAndExitsWithCode0() throws Exception {
		// Two messages 0.3 s apart, and 0.2 s before the file is repeated.
		Path file = Files.write(directory.resolve("short.csv"), List.of(
				"PLC/a,\"{\"\"value\"\": 1}\",0,True,1000.0,0.2",
				"PLC/b,\"{\"\"value\"\": 2}\",0,False,1000.3,0.3"));
		try (RecordingBroker broker = new RecordingBroker()) {
			long begin = System.nanoTime();

			int exitCode = ReplayMain.run(Map.of("REPLAY_BROKER_URL", broker.url(),
					"REPLAY_FILE", file.toString(), "REPLAY_REPETITIONS", "3"));

			Duration took = Duration.ofNanos(System.nanoTime() - begin);
			assertEquals(0, exitCode);
			assertEquals(List.of("PLC/a {\"value\": 1}", "PLC/b {\"value\": 2}", "PLC/a {\"value\": 1}",
					"PLC/b {\"value\": 2}", "PLC/a {\"value\": 1}", "PLC/b {\"value\": 2}"),
					broker.publications().stream()
							.map(p -> p.topic() + " " + new String(p.payload(), StandardCharsets.UTF_8)).toList());
			// The last message is due after two periods of 0.5 s and 0.3 s more.
			assertTrue(took.compareTo(Duration.ofMillis(1_300)) >= 0, "took " + took);
			assertTrue(took.compareTo(Duration.ofSeconds(10)) < 0, "took " + took);
		}
	}

	@Test
	void exitsNonZeroForAnInvalidSetting() {
		assertEquals(2, ReplayMain.run(Map.of("REPLAY_REPETITIONS", "0")));
	}

	@Test
	void exitsNonZeroForAMissingRecording() {
		assertEquals(2, ReplayMain.run(Map.of("REPLAY_FILE", directory.resolve("missing.csv").toString())));
	}

	@Test
	void exitsNonZeroForABadLineWithoutPublishingAnything() throws IOException {
		Path file = Files.write(directory.resolve("bad.csv"),
				List.of("PLC/a,\"{}\",0,True,1000.0,0.2", "not a recording line"));
		try (RecordingBroker broker = new RecordingBroker()) {
			assertEquals(2, ReplayMain.run(
					Map.of("REPLAY_BROKER_URL", broker.url(), "REPLAY_FILE", file.toString())));

			assertEquals(0, broker.connects());
			assertEquals(0, broker.publicationCount());
		}
	}
}
