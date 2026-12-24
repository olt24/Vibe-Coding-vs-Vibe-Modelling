package dtps.replay;

import java.net.URI;
import java.nio.file.Path;
import java.util.Map;

/** Settings read from the environment variables MQTT_URL, REPLAY_FILE and REPLAY_LOOP. */
public record ReplayConfig(String host, int port, Path file, boolean loop) {

  static final String DEFAULT_URL = "tcp://broker:1883";
  static final String DEFAULT_FILE = "/data/simple_process.csv";

  public static ReplayConfig from(Map<String, String> environment) {
    URI url = URI.create(environment.getOrDefault("MQTT_URL", DEFAULT_URL));
    if (!"tcp".equals(url.getScheme()) || url.getHost() == null) {
      throw new IllegalArgumentException("MQTT_URL must look like tcp://host:port but is " + url);
    }
    String loop = environment.getOrDefault("REPLAY_LOOP", "true");
    if (!loop.equalsIgnoreCase("true") && !loop.equalsIgnoreCase("false")) {
      throw new IllegalArgumentException("REPLAY_LOOP must be true or false but is " + loop);
    }
    return new ReplayConfig(
        url.getHost(),
        url.getPort() < 0 ? 1883 : url.getPort(),
        Path.of(environment.getOrDefault("REPLAY_FILE", DEFAULT_FILE)),
        Boolean.parseBoolean(loop));
  }
}
