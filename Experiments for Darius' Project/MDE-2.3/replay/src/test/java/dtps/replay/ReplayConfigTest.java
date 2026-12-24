package dtps.replay;

import org.junit.jupiter.api.Test;

import java.net.URI;
import java.nio.file.Path;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class ReplayConfigTest {

  @Test
  void defaultsFitTheComposeSetup() {
    ReplayConfig config = ReplayConfig.from(Map.of());

    assertEquals(URI.create("tcp://broker:1883"), config.broker());
    assertEquals(Path.of("/data/simple_process.csv"), config.file());
    assertTrue(config.loop());
  }

  @Test
  void readsTheEnvironment() {
    ReplayConfig config = ReplayConfig.from(
        Map.of("MQTT_URL", "tcp://localhost", "REPLAY_FILE", "m1.csv", "REPLAY_LOOP", "false"));

    assertEquals(URI.create("tcp://localhost:1883"), config.broker());
    assertEquals(Path.of("m1.csv"), config.file());
    assertFalse(config.loop());
  }

  @Test
  void rejectsInvalidSettings() {
    assertThrows(IllegalArgumentException.class, () -> ReplayConfig.from(Map.of("MQTT_URL", "broker:1883")));
    assertThrows(IllegalArgumentException.class, () -> ReplayConfig.from(Map.of("REPLAY_LOOP", "no")));
  }
}
