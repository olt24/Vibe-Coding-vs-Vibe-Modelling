package com.SE.Vibe.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

import java.nio.file.Path;
import java.util.Map;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

class ReplayConfigTests {

	@Test
	void hasDefaults() {
		assertEquals(new ReplayConfig("tcp://broker:1883", Path.of("/data/simple_process.csv"), 0),
				ReplayConfig.from(Map.of()));
	}

	@Test
	void readsTheEnvironment() {
		ReplayConfig config = ReplayConfig.from(
				Map.of("BROKER_URL", "tcp://localhost:1884", "REPLAY_FILE", "other.csv", "REPLAY_PASSES", "1"));

		assertEquals(new ReplayConfig("tcp://localhost:1884", Path.of("other.csv"), 1), config);
	}

	@ParameterizedTest
	@ValueSource(strings = { "-1", "once", "1.5" })
	void rejectsAnInvalidNumberOfPasses(String passes) {
		assertThrows(IllegalArgumentException.class, () -> ReplayConfig.from(Map.of("REPLAY_PASSES", passes)));
	}
}
