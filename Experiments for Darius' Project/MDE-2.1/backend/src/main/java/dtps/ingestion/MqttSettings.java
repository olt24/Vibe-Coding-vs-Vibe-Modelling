/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

import com.hivemq.client.mqtt.datatypes.MqttClientIdentifier;
import com.hivemq.client.mqtt.datatypes.MqttTopicFilter;

import java.net.URI;
import java.net.URISyntaxException;

/** The connection settings (SRS ING-3, REL-2, MAI-1), checked. */
@jsweet.lang.Erased
public record MqttSettings(String host, int port, String clientId, String topicFilter,
                           long reconnectIntervalMs, int reconnectMaxAttempts) {

  private static final int DEFAULT_PORT = 1883;

  /**
   * Parses the property texts {@code dtps.mqtt.*}.
   *
   * @throws IllegalArgumentException naming the property that is wrong
   */
  public static MqttSettings parse(String url, String clientId, String topicFilter,
                                   String reconnectIntervalMs, String reconnectMaxAttempts) {
    URI uri = uri(url.trim());
    if (clientId.isBlank()) {
      throw invalid("client-id", "must not be blank", clientId);
    }
    try {
      MqttClientIdentifier.of(clientId);
    } catch (IllegalArgumentException e) {
      throw invalid("client-id", "is not a valid MQTT client ID", clientId);
    }
    try {
      MqttTopicFilter.of(topicFilter);
    } catch (IllegalArgumentException e) {
      throw invalid("topic-filter", "is not a valid MQTT topic filter", topicFilter);
    }
    long interval = number("reconnect-interval-ms", reconnectIntervalMs, 1, Long.MAX_VALUE / 1_000_000);
    int attempts = (int) number("reconnect-max-attempts", reconnectMaxAttempts, 0, Integer.MAX_VALUE);
    return new MqttSettings(uri.getHost(), uri.getPort() < 0 ? DEFAULT_PORT : uri.getPort(),
        clientId, topicFilter, interval, attempts);
  }

  public String url() {
    return "tcp://" + host + ":" + port;
  }

  private static URI uri(String text) {
    try {
      URI uri = new URI(text);
      if ("tcp".equals(uri.getScheme()) && uri.getHost() != null && uri.getPort() != 0 && uri.getPort() <= 65_535
          && uri.getRawUserInfo() == null && uri.getRawQuery() == null && uri.getRawFragment() == null
          && (uri.getRawPath().isEmpty() || uri.getRawPath().equals("/"))) {
        return uri;
      }
    } catch (URISyntaxException e) {
      // reported below
    }
    // the value is not repeated: a mistyped URL may hold a password
    throw new IllegalArgumentException("dtps.mqtt.url must have the form tcp://host:port");
  }

  private static long number(String name, String text, long min, long max) {
    try {
      long value = Long.parseLong(text.trim());
      if (value >= min && value <= max) {
        return value;
      }
    } catch (NumberFormatException e) {
      // reported below
    }
    throw invalid(name, "must be a whole number of " + min + " or more", text);
  }

  private static IllegalArgumentException invalid(String name, String problem, String value) {
    return new IllegalArgumentException("dtps.mqtt." + name + " " + problem + ": '" + value + "'");
  }
}
