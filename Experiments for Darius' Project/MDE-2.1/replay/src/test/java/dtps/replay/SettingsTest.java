package dtps.replay;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;

import java.nio.file.Path;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SettingsTest {

  @Test
  void defaultsToTheComposeBrokerTheMountedRecordingAndAnEndlessReplay() {
    var expected = new Settings("broker", 1883, Path.of("/data/simple_process.csv"), true);

    assertEquals(expected, Settings.from(Map.of()));
    assertEquals(expected, Settings.from(Map.of("MQTT_URL", "", "REPLAY_FILE", " ", "REPLAY_LOOP", "")));
  }

  @Test
  void takesAllThreeValuesFromTheEnvironment() {
    var settings = Settings.from(Map.of(
        "MQTT_URL", "tcp://127.0.0.1:2000", "REPLAY_FILE", "other.csv", "REPLAY_LOOP", "false"));

    assertEquals(new Settings("127.0.0.1", 2000, Path.of("other.csv"), false), settings);
  }

  @Test
  void usesPort1883WhenTheUrlNamesNone() {
    assertEquals(1883, Settings.from(Map.of("MQTT_URL", "tcp://somewhere")).port());
  }

  @ParameterizedTest
  @ValueSource(strings = {"broker:1883", "ssl://broker:8883", "tcp://", "tcp://broker:70000",
      "tcp://user:secret@broker:1883", "tcp://broker:1883/path", "tcp://bro ker"})
  void rejectsAnInvalidUrl(String url) {
    var error = assertThrows(IllegalArgumentException.class, () -> Settings.from(Map.of("MQTT_URL", url)));

    assertTrue(error.getMessage().startsWith("MQTT_URL"), error.getMessage());
  }

  @ParameterizedTest
  @ValueSource(strings = {"no", "0", "once"})
  void rejectsAnInvalidLoopSetting(String loop) {
    var error = assertThrows(IllegalArgumentException.class, () -> Settings.from(Map.of("REPLAY_LOOP", loop)));

    assertTrue(error.getMessage().startsWith("REPLAY_LOOP"), error.getMessage());
  }
}
