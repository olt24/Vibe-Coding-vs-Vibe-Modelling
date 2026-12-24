package ftdt.replay;

import java.util.Map;

/** Settings of the replay source, read from the environment (SEC-3: no fixed broker address). */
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

  /** Reads {@code MQTT_BROKER_URL}, {@code REPLAY_FILE}, {@code REPLAY_ENABLED} and
   * {@code REPLAY_REPETITIONS} from the given variables.
   *
   * @throws IllegalArgumentException if the repetition count is not a positive integer
   */
  public static ReplayConfig from(Map<String, String> env) {
    String url = value(env, "MQTT_BROKER_URL", DEFAULT_BROKER_URL);
    String file = value(env, "REPLAY_FILE", DEFAULT_FILE);
    boolean enabled = !"false".equalsIgnoreCase(value(env, "REPLAY_ENABLED", "true"));
    long repetitions = DEFAULT_REPETITIONS;
    String raw = env.get("REPLAY_REPETITIONS");
    if (raw != null && !raw.trim().isEmpty()) {
      try {
        repetitions = Long.parseLong(raw.trim());
      } catch (NumberFormatException e) {
        throw new IllegalArgumentException(
            "REPLAY_REPETITIONS must be a positive integer, got: " + raw, e);
      }
      if (repetitions < 1) {
        throw new IllegalArgumentException(
            "REPLAY_REPETITIONS must be a positive integer, got: " + raw);
      }
    }
    return new ReplayConfig(url, file, enabled, repetitions);
  }

  private static String value(Map<String, String> env, String name, String fallback) {
    String v = env.get(name);
    return v == null || v.trim().isEmpty() ? fallback : v.trim();
  }

  public String brokerUrl() {
    return brokerUrl;
  }

  public String file() {
    return file;
  }

  public boolean enabled() {
    return enabled;
  }

  public long repetitions() {
    return repetitions;
  }
}
