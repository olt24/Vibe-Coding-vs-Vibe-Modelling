package ftdt.replay;

import java.nio.file.Path;
import java.util.Map;

/** The settings of the replay source, read from environment variables. */
public record ReplayConfig(boolean enabled, Path file, String brokerUrl, int repetitions) {

  static final String DEFAULT_FILE = "material/simple_process.csv";
  static final String DEFAULT_BROKER_URL = "tcp://localhost:1883";
  static final int DEFAULT_REPETITIONS = 1_000_000;

  /**
   * Reads {@code REPLAY_ENABLED}, {@code REPLAY_FILE}, {@code MQTT_BROKER_URL} and
   * {@code REPLAY_REPETITIONS}; an unset or empty variable means the default.
   *
   * @throws IllegalArgumentException if a value is invalid
   */
  public static ReplayConfig from(Map<String, String> environment) {
    String enabled = value(environment, "REPLAY_ENABLED", "true");
    if (!enabled.equalsIgnoreCase("true") && !enabled.equalsIgnoreCase("false")) {
      throw new IllegalArgumentException("REPLAY_ENABLED must be true or false, not " + enabled);
    }
    Path file = Path.of(value(environment, "REPLAY_FILE", DEFAULT_FILE));
    String brokerUrl = value(environment, "MQTT_BROKER_URL", DEFAULT_BROKER_URL);
    if (!Boolean.parseBoolean(enabled)) {
      return new ReplayConfig(false, file, brokerUrl, 0);
    }
    return new ReplayConfig(true, file, brokerUrl, repetitions(environment));
  }

  private static int repetitions(Map<String, String> environment) {
    String text = value(environment, "REPLAY_REPETITIONS", Integer.toString(DEFAULT_REPETITIONS));
    try {
      int repetitions = Integer.parseInt(text);
      if (repetitions > 0) {
        return repetitions;
      }
    } catch (NumberFormatException e) {
      // reported below
    }
    throw new IllegalArgumentException("REPLAY_REPETITIONS must be a positive integer, not " + text);
  }

  private static String value(Map<String, String> environment, String name, String fallback) {
    String value = environment.get(name);
    return value == null || value.isBlank() ? fallback : value.trim();
  }
}
