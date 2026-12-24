package ftdt.replay;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.HashMap;
import java.util.Map;
import org.junit.jupiter.api.Test;

/** Paths of the program that need no broker. */
class ReplayMainTest {

  @Test
  void disabledExitsWithZeroWithoutConnecting() {
    Map<String, String> env = new HashMap<>();
    env.put("REPLAY_ENABLED", "false");
    // the broker address is unreachable on purpose: no connection may be attempted
    env.put("MQTT_BROKER_URL", "tcp://203.0.113.1:1883");
    assertEquals(0, ReplayMain.execute(env));
  }

  @Test
  void invalidRepetitionsExitWithTwo() {
    Map<String, String> env = new HashMap<>();
    env.put("REPLAY_REPETITIONS", "abc");
    assertEquals(2, ReplayMain.execute(env));
  }

  @Test
  void missingRecordingExitsWithThree() {
    Map<String, String> env = new HashMap<>();
    env.put("REPLAY_FILE", "does/not/exist.csv");
    assertEquals(3, ReplayMain.execute(env));
  }
}
