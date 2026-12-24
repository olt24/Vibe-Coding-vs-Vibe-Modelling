package ftdt.replay;

import org.junit.jupiter.api.Test;

import java.nio.file.Path;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ReplayConfigTest {

  @Test
  void hasTheDefaults() {
    ReplayConfig config = ReplayConfig.from(Map.of("REPLAY_FILE", ""));

    assertTrue(config.enabled());
    assertEquals(Path.of("material/simple_process.csv"), config.file());
    assertEquals("tcp://localhost:1883", config.brokerUrl());
    assertEquals(1_000_000, config.repetitions());
  }

  @Test
  void readsTheEnvironment() {
    ReplayConfig config = ReplayConfig.from(Map.of("REPLAY_FILE", "x.csv",
        "MQTT_BROKER_URL", "tcp://broker:1884", "REPLAY_REPETITIONS", "2", "REPLAY_ENABLED", "TRUE"));

    assertEquals(Path.of("x.csv"), config.file());
    assertEquals("tcp://broker:1884", config.brokerUrl());
    assertEquals(2, config.repetitions());
  }

  @Test
  void rejectsInvalidValues() {
    for (String repetitions : new String[] {"0", "-1", "many", "1.5"}) {
      assertThrows(IllegalArgumentException.class,
          () -> ReplayConfig.from(Map.of("REPLAY_REPETITIONS", repetitions)), repetitions);
    }
    assertThrows(IllegalArgumentException.class, () -> ReplayConfig.from(Map.of("REPLAY_ENABLED", "no")));
  }

  @Test
  void aDisabledReplayExitsSuccessfullyWithoutReadingAnything() {
    Map<String, String> environment = Map.of("REPLAY_ENABLED", "false", "REPLAY_FILE", "missing.csv",
        "REPLAY_REPETITIONS", "nonsense");

    assertFalse(ReplayConfig.from(environment).enabled());
    assertEquals(0, ReplayMain.run(environment));
  }

  @Test
  void anUnusableSettingEndsWithAnError() {
    assertEquals(1, ReplayMain.run(Map.of("REPLAY_FILE", "missing.csv")));
    assertEquals(1, ReplayMain.run(Map.of("REPLAY_ENABLED", "maybe")));
    assertEquals(1, ReplayMain.run(Map.of(
        "REPLAY_FILE", RecordingReaderTest.RECORDING.toString(), "MQTT_BROKER_URL", "nonsense")));
  }
}
