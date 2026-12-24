/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.HashMap;
import java.util.Map;
import org.junit.jupiter.api.Test;

class ReplayConfigTest {

  private static ReplayConfig config(String... keysAndValues) {
    Map<String, String> env = new HashMap<>();
    for (int i = 0; i < keysAndValues.length; i += 2) {
      env.put(keysAndValues[i], keysAndValues[i + 1]);
    }
    return ReplayConfig.from(env::get);
  }

  @Test
  void defaultsApplyWhenNothingIsSet() {
    ReplayConfig c = config();

    assertEquals("tcp://localhost:1883", c.getBrokerUrl());
    assertEquals("material/simple_process.csv", c.getFile());
    assertTrue(c.isEnabled());
    assertEquals(1_000_000L, c.getRepetitions());
  }

  @Test
  void emptyValuesCountAsUnset() {
    ReplayConfig c = config("MQTT_BROKER_URL", "", "REPLAY_FILE", "  ", "REPLAY_ENABLED", "",
        "REPLAY_REPETITIONS", "");

    assertEquals(ReplayConfig.DEFAULT_BROKER_URL, c.getBrokerUrl());
    assertEquals(ReplayConfig.DEFAULT_FILE, c.getFile());
    assertTrue(c.isEnabled());
    assertEquals(ReplayConfig.DEFAULT_REPETITIONS, c.getRepetitions());
  }

  @Test
  void eachVariableOverridesItsDefault() {
    assertEquals("tcp://mosquitto:1883",
        config("MQTT_BROKER_URL", "tcp://mosquitto:1883").getBrokerUrl());
    assertEquals("/data/m1.csv", config("REPLAY_FILE", "/data/m1.csv").getFile());
    assertEquals(3, config("REPLAY_REPETITIONS", "3").getRepetitions());
    assertFalse(config("REPLAY_ENABLED", "false").isEnabled());
  }

  @Test
  void enabledSwitchIsCaseInsensitive() {
    assertFalse(config("REPLAY_ENABLED", "FALSE").isEnabled());
    assertFalse(config("REPLAY_ENABLED", "False").isEnabled());
    assertFalse(config("REPLAY_ENABLED", " fAlSe ").isEnabled());
    assertTrue(config("REPLAY_ENABLED", "TRUE").isEnabled());
  }

  @Test
  void invalidEnabledValueIsReported() {
    IllegalArgumentException e = assertThrows(IllegalArgumentException.class,
        () -> config("REPLAY_ENABLED", "banana"));

    assertTrue(e.getMessage().contains("REPLAY_ENABLED"), e.getMessage());
  }

  @Test
  void invalidRepetitionsAreReported() {
    for (String bad : new String[] {"many", "1.5", "0", "-2"}) {
      IllegalArgumentException e = assertThrows(IllegalArgumentException.class,
          () -> config("REPLAY_REPETITIONS", bad), bad);
      assertTrue(e.getMessage().contains("REPLAY_REPETITIONS"), e.getMessage());
    }
  }

  @Test
  void toStringListsTheSettingsForTheStartLog() {
    String text = config("REPLAY_REPETITIONS", "7").toString();

    assertTrue(text.contains("tcp://localhost:1883"), text);
    assertTrue(text.contains("repetitions=7"), text);
  }
}
