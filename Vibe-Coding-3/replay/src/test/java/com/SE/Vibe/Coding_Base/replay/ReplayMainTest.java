package com.SE.Vibe.Coding_Base.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTimeoutPreemptively;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import com.SE.Vibe.Coding_Base.ingestion.FakeBroker;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

class ReplayMainTest {

	private final List<String> log = new ArrayList<>();
	private final List<String> errors = new ArrayList<>();

	@Test
	void settingsHaveDefaults() {
		Settings settings = Settings.from(Map.of("REPLAY_FILE", "", "PATH", "x"));

		assertEquals("tcp://localhost:1883", settings.brokerUrl());
		assertEquals(Path.of("material/simple_process.csv"), settings.file());
		assertEquals(1_000_000, settings.repetitions());
	}

	@Test
	void settingsComeFromTheEnvironment() {
		Settings settings = Settings.from(Map.of("REPLAY_BROKER_URL", "tcp://mosquitto:1883",
				"REPLAY_FILE", "/replay/m.csv", "REPLAY_REPETITIONS", " 3 "));

		assertEquals(new Settings("tcp://mosquitto:1883", Path.of("/replay/m.csv"), 3), settings);
	}

	@ParameterizedTest
	@CsvSource({
			"REPLAY_REPETITIONS, 0", "REPLAY_REPETITIONS, -1", "REPLAY_REPETITIONS, 1.5",
			"REPLAY_REPETITIONS, many", "REPLAY_REPETITIONS, 99999999999", "REPLAY_BROKER_URL, localhost:1883",
			"REPLAY_BROKER_URL, http://localhost", "REPLAY_FILE, no/such/file.csv" })
	void anUnusableSettingEndsWithAnErrorThatNamesIt(String variable, String value) {
		int code = assertTimeoutPreemptively(Duration.ofSeconds(20),
				() -> ReplayMain.run(Map.of(variable, value), log::add, errors::add));

		assertEquals(ReplayMain.BAD_SETTINGS, code);
		assertTrue(errors.size() == 1 && errors.get(0).contains(variable), errors.toString());
	}

	@Test
	void aMalformedRecordingEndsWithTheLineNumber(@TempDir Path directory) throws IOException, InterruptedException {
		Path file = Files.writeString(directory.resolve("bad.csv"), "a,b,0,False,1.0,0.1\nbroken\n");

		int code = ReplayMain.run(Map.of("REPLAY_FILE", file.toString()), log::add, errors::add);

		assertEquals(ReplayMain.BAD_SETTINGS, code);
		assertTrue(errors.get(0).contains("line 2 "), errors.toString());
	}

	@Test
	void publishesTheConfiguredRepetitionsAndReturnsZero(@TempDir Path directory) throws IOException {
		Path file = Files.writeString(directory.resolve("two.csv"),
				"PLC/a,\"{\"\"value\"\": 1}\",0,True,1.0,0.01\nPLC/b,x,0,False,1.02,0.02\n");
		try (FakeBroker broker = new FakeBroker()) {
			int code = assertTimeoutPreemptively(Duration.ofSeconds(20), () -> ReplayMain.run(
					Map.of("REPLAY_BROKER_URL", broker.url(), "REPLAY_FILE", file.toString(),
							"REPLAY_REPETITIONS", "3"),
					log::add, errors::add));

			assertEquals(ReplayMain.OK, code);
			assertEquals(List.of(), errors);
			assertEquals(List.of("PLC/a", "PLC/b", "PLC/a", "PLC/b", "PLC/a", "PLC/b"),
					broker.published().stream().map(FakeBroker.Published::topic).toList());
			assertEquals("{\"value\": 1}",
					new String(broker.published().get(0).payload(), StandardCharsets.UTF_8));
		}
	}
}
