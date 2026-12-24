package com.SE.Vibe.Coding_Base.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.file.Path;
import java.util.Map;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

class ReplaySettingsTest {

	@Test
	void hasDefaultsForUnsetAndEmptyVariables() {
		ReplaySettings expected = new ReplaySettings("tcp://localhost:1883",
				Path.of("material/simple_process.csv"), 1_000_000);

		assertEquals(expected, ReplaySettings.fromEnvironment(Map.of()));
		assertEquals(expected, ReplaySettings.fromEnvironment(
				Map.of("REPLAY_BROKER_URL", "", "REPLAY_FILE", " ", "REPLAY_REPETITIONS", "")));
	}

	@Test
	void readsEveryVariable() {
		ReplaySettings settings = ReplaySettings.fromEnvironment(Map.of("REPLAY_BROKER_URL", "tcp://mosquitto:1883",
				"REPLAY_FILE", "/recording/simple_process.csv", "REPLAY_REPETITIONS", "1"));

		assertEquals(new ReplaySettings("tcp://mosquitto:1883", Path.of("/recording/simple_process.csv"), 1),
				settings);
	}

	@ParameterizedTest
	@ValueSource(strings = { "0", "-1", "1.5", "many", "99999999999999999999" })
	void rejectsRepetitionsThatAreNoPositiveWholeNumber(String repetitions) {
		IllegalArgumentException failure = assertThrows(IllegalArgumentException.class,
				() -> ReplaySettings.fromEnvironment(Map.of("REPLAY_REPETITIONS", repetitions)));

		assertTrue(failure.getMessage().contains("REPLAY_REPETITIONS"), failure.getMessage());
	}

	@ParameterizedTest
	@ValueSource(strings = { "localhost:1883", "tcp://my_broker:1883", "tcp://u:secretvalue@ho st:1883" })
	void rejectsAnUnusableBrokerAddressWithoutRepeatingIt(String url) {
		IllegalArgumentException failure = assertThrows(IllegalArgumentException.class,
				() -> ReplaySettings.fromEnvironment(Map.of("REPLAY_BROKER_URL", url)));

		assertTrue(failure.getMessage().contains("REPLAY_BROKER_URL"), failure.getMessage());
		assertFalse(failure.getMessage().contains("secretvalue"), failure.getMessage());
	}
}
