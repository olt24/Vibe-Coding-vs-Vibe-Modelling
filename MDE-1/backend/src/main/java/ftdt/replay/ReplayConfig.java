/* (c) https://github.com/MontiCore/monticore */

package ftdt.replay;

import java.util.function.Function;

/**
 * Settings of the replay source, read from environment variables: {@code MQTT_BROKER_URL},
 * {@code REPLAY_FILE}, {@code REPLAY_ENABLED} and {@code REPLAY_REPETITIONS}. An unset or empty
 * variable means the default. Invalid values are reported, never replaced by a silent default.
 */
@jsweet.lang.Erased
public final class ReplayConfig {

  public static final String DEFAULT_BROKER_URL = "tcp://localhost:1883";
  public static final String DEFAULT_FILE = "material/simple_process.csv";
  public static final long DEFAULT_REPETITIONS = 1_000_000L;

  private final String brokerUrl;
  private final String file;
  private final boolean enabled;
  private final long repetitions;

  private ReplayConfig(String brokerUrl, String file, boolean enabled, long repetitions) {
    this.brokerUrl = brokerUrl;
    this.file = file;
    this.enabled = enabled;
    this.repetitions = repetitions;
  }

  /** Reads the settings through the given lookup (the real environment or a test map). */
  public static ReplayConfig from(Function<String, String> environment) {
    String brokerUrl = valueOrDefault(environment, "MQTT_BROKER_URL", DEFAULT_BROKER_URL);
    String file = valueOrDefault(environment, "REPLAY_FILE", DEFAULT_FILE);
    boolean enabled = parseEnabled(valueOrDefault(environment, "REPLAY_ENABLED", "true"));
    long repetitions = parseRepetitions(
        valueOrDefault(environment, "REPLAY_REPETITIONS", Long.toString(DEFAULT_REPETITIONS)));
    return new ReplayConfig(brokerUrl, file, enabled, repetitions);
  }

  private static String valueOrDefault(Function<String, String> environment, String name,
      String defaultValue) {
    String value = environment.apply(name);
    if (value == null || value.trim().isEmpty()) {
      return defaultValue;
    }
    return value.trim();
  }

  private static boolean parseEnabled(String value) {
    if ("true".equalsIgnoreCase(value)) {
      return true;
    }
    if ("false".equalsIgnoreCase(value)) {
      return false;
    }
    throw new IllegalArgumentException(
        "REPLAY_ENABLED must be true or false but is '" + value + "'");
  }

  private static long parseRepetitions(String value) {
    long repetitions;
    try {
      repetitions = Long.parseLong(value);
    } catch (NumberFormatException e) {
      throw new IllegalArgumentException(
          "REPLAY_REPETITIONS must be a whole number but is '" + value + "'");
    }
    if (repetitions < 1) {
      throw new IllegalArgumentException(
          "REPLAY_REPETITIONS must be at least 1 but is '" + value + "'");
    }
    return repetitions;
  }

  public String getBrokerUrl() {
    return brokerUrl;
  }

  public String getFile() {
    return file;
  }

  public boolean isEnabled() {
    return enabled;
  }

  public long getRepetitions() {
    return repetitions;
  }

  @Override
  public String toString() {
    return "brokerUrl=" + brokerUrl + ", file=" + file + ", enabled=" + enabled
        + ", repetitions=" + repetitions;
  }
}
