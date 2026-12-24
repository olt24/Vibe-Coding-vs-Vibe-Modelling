package dtps.replay;

import java.net.URI;
import java.net.URISyntaxException;
import java.nio.file.Path;
import java.util.Map;

/** The settings taken from the environment. A blank variable counts as unset. */
record Settings(String host, int port, Path file, boolean loop) {

  static final String DEFAULT_URL = "tcp://broker:1883";
  /** Where docker-compose.yml mounts the recording. */
  static final String DEFAULT_FILE = "/data/simple_process.csv";
  private static final int DEFAULT_PORT = 1883;

  static Settings from(Map<String, String> environment) {
    URI url = url(value(environment, "MQTT_URL", DEFAULT_URL));
    return new Settings(
        url.getHost(),
        url.getPort() < 0 ? DEFAULT_PORT : url.getPort(),
        Path.of(value(environment, "REPLAY_FILE", DEFAULT_FILE)),
        loop(value(environment, "REPLAY_LOOP", "true")));
  }

  private static String value(Map<String, String> environment, String name, String fallback) {
    String value = environment.get(name);
    return value == null || value.isBlank() ? fallback : value.trim();
  }

  private static URI url(String text) {
    String problem = "MQTT_URL must have the form tcp://host:port but is '" + text + "'";
    try {
      URI url = new URI(text);
      if (!"tcp".equals(url.getScheme()) || url.getHost() == null || url.getPort() > 65_535
          || url.getRawUserInfo() != null || !(url.getRawPath().isEmpty() || "/".equals(url.getRawPath()))) {
        throw new IllegalArgumentException(problem);
      }
      return url;
    } catch (URISyntaxException e) {
      throw new IllegalArgumentException(problem, e);
    }
  }

  private static boolean loop(String text) {
    if (text.equalsIgnoreCase("true")) {
      return true;
    }
    if (text.equalsIgnoreCase("false")) {
      return false;
    }
    throw new IllegalArgumentException("REPLAY_LOOP must be true or false but is '" + text + "'");
  }
}
