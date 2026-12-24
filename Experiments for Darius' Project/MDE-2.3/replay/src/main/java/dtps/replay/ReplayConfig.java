package dtps.replay;

import java.net.URI;
import java.nio.file.Path;
import java.util.Map;

/** Settings of the replay source, read from environment variables. */
public record ReplayConfig(URI broker, Path file, boolean loop) {

  static final String DEFAULT_URL = "tcp://broker:1883";
  static final String DEFAULT_FILE = "/data/simple_process.csv";

  private static final int DEFAULT_PORT = 1883;

  public static ReplayConfig from(Map<String, String> environment) {
    URI broker = URI.create(environment.getOrDefault("MQTT_URL", DEFAULT_URL));
    if (!"tcp".equals(broker.getScheme()) || broker.getHost() == null) {
      throw new IllegalArgumentException("MQTT_URL must look like tcp://host:port, but is '" + broker + "'");
    }
    if (broker.getPort() == -1) {
      broker = URI.create("tcp://" + broker.getHost() + ":" + DEFAULT_PORT);
    }
    String loop = environment.getOrDefault("REPLAY_LOOP", "true");
    if (!loop.equalsIgnoreCase("true") && !loop.equalsIgnoreCase("false")) {
      throw new IllegalArgumentException("REPLAY_LOOP must be true or false, but is '" + loop + "'");
    }
    return new ReplayConfig(broker, Path.of(environment.getOrDefault("REPLAY_FILE", DEFAULT_FILE)),
        Boolean.parseBoolean(loop));
  }
}
