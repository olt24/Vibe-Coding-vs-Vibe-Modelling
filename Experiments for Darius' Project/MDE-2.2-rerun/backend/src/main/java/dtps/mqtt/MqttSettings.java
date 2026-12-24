/* (c) https://github.com/MontiCore/monticore */

package dtps.mqtt;

import java.net.URI;
import java.time.Duration;

/** Connection settings, set through the properties {@code dtps.mqtt.*}. */
@jsweet.lang.Erased
public record MqttSettings(String host, int port, String clientId, String topicFilter,
                           Duration reconnectInterval, int reconnectMaxAttempts) {

  public static final String DEFAULT_URL = "tcp://127.0.0.1:1883";
  public static final String DEFAULT_CLIENT_ID = "digitaltwin-monitoring";
  public static final String DEFAULT_TOPIC_FILTER = "PLC/#";
  public static final long DEFAULT_RECONNECT_INTERVAL_MS = 5000;
  public static final int DEFAULT_RECONNECT_MAX_ATTEMPTS = 5;

  private static final int DEFAULT_PORT = 1883;

  /** @throws IllegalArgumentException naming the setting that is unusable */
  public static MqttSettings of(String url, String clientId, String topicFilter,
                                long reconnectIntervalMs, int reconnectMaxAttempts) {
    URI uri = URI.create(url.trim());
    if (!("tcp".equals(uri.getScheme()) || "mqtt".equals(uri.getScheme())) || uri.getHost() == null) {
      throw new IllegalArgumentException("dtps.mqtt.url must look like tcp://host:port but is " + url);
    }
    if (clientId.isBlank()) {
      throw new IllegalArgumentException("dtps.mqtt.client-id must not be blank");
    }
    if (topicFilter.isBlank()) {
      throw new IllegalArgumentException("dtps.mqtt.topic-filter must not be blank");
    }
    if (reconnectIntervalMs < 0) {
      throw new IllegalArgumentException("dtps.mqtt.reconnect-interval-ms must not be negative");
    }
    if (reconnectMaxAttempts < 0) {
      throw new IllegalArgumentException("dtps.mqtt.reconnect-max-attempts must not be negative");
    }
    return new MqttSettings(uri.getHost(), uri.getPort() < 0 ? DEFAULT_PORT : uri.getPort(), clientId,
        topicFilter, Duration.ofMillis(reconnectIntervalMs), reconnectMaxAttempts);
  }

  public String address() {
    return host + ":" + port;
  }
}
