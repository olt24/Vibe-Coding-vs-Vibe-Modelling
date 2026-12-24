package dtps.replay;

import org.junit.jupiter.api.Test;

import java.nio.file.Path;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;

class ReplayConfigTest {

  @Test
  void defaultsToTheComposeBrokerAndEndlessReplay() {
    assertEquals(new ReplayConfig("broker", 1883, Path.of("/data/simple_process.csv"), true),
        ReplayConfig.from(Map.of()));
  }

  @Test
  void readsTheEnvironment() {
    ReplayConfig config = ReplayConfig.from(Map.of(
        "MQTT_URL", "tcp://127.0.0.1:2000", "REPLAY_FILE", "m.csv", "REPLAY_LOOP", "false"));

    assertEquals("127.0.0.1", config.host());
    assertEquals(2000, config.port());
    assertEquals(Path.of("m.csv"), config.file());
    assertFalse(config.loop());
  }

  @Test
  void rejectsInvalidValues() {
    assertThrows(IllegalArgumentException.class, () -> ReplayConfig.from(Map.of("REPLAY_LOOP", "no")));
    assertThrows(IllegalArgumentException.class, () -> ReplayConfig.from(Map.of("MQTT_URL", "broker:1883")));
  }
}
