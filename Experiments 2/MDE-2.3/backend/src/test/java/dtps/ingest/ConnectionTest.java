package dtps.ingest;

import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.io.InputStream;
import java.net.ServerSocket;
import java.net.URI;
import java.util.Map;
import java.util.OptionalInt;
import java.util.Properties;
import java.util.Set;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.TimeoutException;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class ConnectionTest {

  private static final MqttSettings DEFAULTS =
      new MqttSettings(URI.create("tcp://127.0.0.1:1883"), "digitaltwin-monitoring", "PLC/#", 5000, 5);

  @Test
  void defaultsAndShippedPropertiesAreTheStatedOnes() throws IOException {
    assertEquals(DEFAULTS, MqttSettings.from(key -> null));
    Properties shipped = new Properties();
    try (InputStream stream = ConnectionTest.class.getResourceAsStream("/application.properties")) {
      shipped.load(stream);
    }
    assertEquals(DEFAULTS, MqttSettings.from(shipped::getProperty));
  }

  @Test
  void everySettingCanBeOverridden() {
    Map<String, String> own = Map.of("dtps.mqtt.url", "tcp://line", "dtps.mqtt.client-id", "twin",
        "dtps.mqtt.topic-filter", "A/#", "dtps.mqtt.reconnect-interval-ms", "10",
        "dtps.mqtt.reconnect-max-attempts", "0");

    assertEquals(new MqttSettings(URI.create("tcp://line:1883"), "twin", "A/#", 10, 0), MqttSettings.from(own::get));
  }

  @Test
  void rejectsInvalidSettings() {
    for (Map<String, String> invalid : java.util.List.of(
        Map.of("dtps.mqtt.url", "127.0.0.1:1883"),
        Map.of("dtps.mqtt.client-id", " "),
        Map.of("dtps.mqtt.reconnect-interval-ms", "0"),
        Map.of("dtps.mqtt.reconnect-interval-ms", "soon"),
        Map.of("dtps.mqtt.reconnect-max-attempts", "-1"))) {
      assertThrows(IllegalArgumentException.class, () -> MqttSettings.from(invalid::get), invalid.toString());
    }
  }

  @Test
  void attemptsAreLimitedAndStartAgainAfterAConnection() {
    ReconnectPolicy policy = new ReconnectPolicy(2);

    assertEquals(OptionalInt.of(1), policy.nextAttempt());
    assertEquals(OptionalInt.of(2), policy.nextAttempt());
    assertEquals(OptionalInt.empty(), policy.nextAttempt());
    policy.connected();
    assertEquals(OptionalInt.of(1), policy.nextAttempt());
  }

  @Test
  void givesUpWithoutABrokerAfterTheConfiguredAttempts()
      throws IOException, InterruptedException, ExecutionException, TimeoutException {
    int closedPort;
    try (ServerSocket socket = new ServerSocket(0)) {
      closedPort = socket.getLocalPort();
    }
    LineMqttService service = new LineMqttService(
        new MqttSettings(URI.create("tcp://127.0.0.1:" + closedPort), "dtps-test", "PLC/#", 50, 2),
        new IngestionPipeline(Set.of(), event -> { }));

    service.start();
    try {
      service.givenUp().get(60, TimeUnit.SECONDS);
    } finally {
      service.stop();
    }
  }
}
