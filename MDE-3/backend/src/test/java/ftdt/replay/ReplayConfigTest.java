package ftdt.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;
import org.junit.jupiter.api.Test;

class ReplayConfigTest {

  @Test
  void defaults() {
    ReplayConfig c = ReplayConfig.from(Collections.emptyMap());
    assertEquals("tcp://localhost:1883", c.brokerUrl());
    assertEquals("material/simple_process.csv", c.file());
    assertTrue(c.enabled());
    assertEquals(1_000_000L, c.repetitions());
  }

  @Test
  void overrides() {
    Map<String, String> env = new HashMap<>();
    env.put("MQTT_BROKER_URL", "tcp://broker:1883");
    env.put("REPLAY_FILE", "/data/m1.csv");
    env.put("REPLAY_REPETITIONS", "3");
    ReplayConfig c = ReplayConfig.from(env);
    assertEquals("tcp://broker:1883", c.brokerUrl());
    assertEquals("/data/m1.csv", c.file());
    assertEquals(3L, c.repetitions());
  }

  @Test
  void blankValuesFallBackToDefaults() {
    Map<String, String> env = new HashMap<>();
    env.put("MQTT_BROKER_URL", "  ");
    env.put("REPLAY_REPETITIONS", "");
    ReplayConfig c = ReplayConfig.from(env);
    assertEquals("tcp://localhost:1883", c.brokerUrl());
    assertEquals(1_000_000L, c.repetitions());
  }

  @Test
  void disabledInAnyCase() {
    for (String v : new String[] {"false", "FALSE", "False", " false "}) {
      Map<String, String> env = new HashMap<>();
      env.put("REPLAY_ENABLED", v);
      assertFalse(ReplayConfig.from(env).enabled(), v);
    }
    Map<String, String> env = new HashMap<>();
    env.put("REPLAY_ENABLED", "true");
    assertTrue(ReplayConfig.from(env).enabled());
  }

  @Test
  void invalidRepetitionsAreRejected() {
    for (String v : new String[] {"abc", "0", "-5", "1.5"}) {
      Map<String, String> env = new HashMap<>();
      env.put("REPLAY_REPETITIONS", v);
      assertThrows(IllegalArgumentException.class, () -> ReplayConfig.from(env), v);
    }
  }
}
