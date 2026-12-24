package dtps.ingest;

import java.net.URI;
import java.util.function.Function;

/** The connection settings of {@code application.properties}. */
public record MqttSettings(URI url, String clientId, String topicFilter, long reconnectIntervalMs,
                           int reconnectMaxAttempts) {

  private static final int DEFAULT_PORT = 1883;

  /** @param property looks a property up and returns null if it is not set */
  public static MqttSettings from(Function<String, String> property) {
    URI url = URI.create(value(property, "dtps.mqtt.url", "tcp://127.0.0.1:1883"));
    require("tcp".equals(url.getScheme()) && url.getHost() != null,
        "dtps.mqtt.url must look like tcp://host:port, but is '" + url + "'");
    if (url.getPort() == -1) {
      url = URI.create("tcp://" + url.getHost() + ":" + DEFAULT_PORT);
    }
    long interval = number(property, "dtps.mqtt.reconnect-interval-ms", "5000");
    require(interval > 0, "dtps.mqtt.reconnect-interval-ms must be positive");
    long attempts = number(property, "dtps.mqtt.reconnect-max-attempts", "5");
    require(attempts >= 0 && attempts <= Integer.MAX_VALUE, "dtps.mqtt.reconnect-max-attempts must be at least 0");
    return new MqttSettings(url,
        value(property, "dtps.mqtt.client-id", "digitaltwin-monitoring"),
        value(property, "dtps.mqtt.topic-filter", "PLC/#"),
        interval, (int) attempts);
  }

  private static String value(Function<String, String> property, String key, String fallback) {
    String value = property.apply(key);
    if (value == null) {
      return fallback;
    }
    require(!value.isBlank(), key + " must not be empty");
    return value.trim();
  }

  private static long number(Function<String, String> property, String key, String fallback) {
    String value = value(property, key, fallback);
    try {
      return Long.parseLong(value);
    } catch (NumberFormatException e) {
      throw new IllegalArgumentException(key + " must be a whole number, but is '" + value + "'");
    }
  }

  private static void require(boolean condition, String message) {
    if (!condition) {
      throw new IllegalArgumentException(message);
    }
  }
}
