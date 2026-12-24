/* (c) https://github.com/MontiCore/monticore */

package dtps.mqtt;

import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.io.InputStream;
import java.time.Duration;
import java.util.Properties;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MqttSettingsTest {

  @Test
  void shippedPropertiesHoldTheDefaults() throws IOException {
    Properties properties = new Properties();
    try (InputStream in = getClass().getResourceAsStream("/application.properties")) {
      properties.load(in);
    }

    MqttSettings shipped = MqttSettings.of(
        properties.getProperty("dtps.mqtt.url"),
        properties.getProperty("dtps.mqtt.client-id"),
        properties.getProperty("dtps.mqtt.topic-filter"),
        Long.parseLong(properties.getProperty("dtps.mqtt.reconnect-interval-ms")),
        Integer.parseInt(properties.getProperty("dtps.mqtt.reconnect-max-attempts")));

    assertEquals(new MqttSettings("127.0.0.1", 1883, "digitaltwin-monitoring", "PLC/#",
        Duration.ofSeconds(5), 5), shipped);
    assertEquals(shipped, MqttSettings.of(MqttSettings.DEFAULT_URL, MqttSettings.DEFAULT_CLIENT_ID,
        MqttSettings.DEFAULT_TOPIC_FILTER, MqttSettings.DEFAULT_RECONNECT_INTERVAL_MS,
        MqttSettings.DEFAULT_RECONNECT_MAX_ATTEMPTS));
  }

  @Test
  void readsHostAndPortFromTheUrl() {
    assertEquals("line:2000", MqttSettings.of("tcp://line:2000", "id", "#", 0, 0).address());
    assertEquals("line:1883", MqttSettings.of("mqtt://line", "id", "#", 0, 0).address());
  }

  @Test
  void namesTheUnusableSetting() {
    assertTrue(assertThrows(IllegalArgumentException.class,
        () -> MqttSettings.of("line:1883", "id", "#", 0, 0)).getMessage().contains("dtps.mqtt.url"));
    assertThrows(IllegalArgumentException.class, () -> MqttSettings.of("tcp://line", " ", "#", 0, 0));
    assertThrows(IllegalArgumentException.class, () -> MqttSettings.of("tcp://line", "id", "", 0, 0));
    assertThrows(IllegalArgumentException.class, () -> MqttSettings.of("tcp://line", "id", "#", -1, 0));
    assertThrows(IllegalArgumentException.class, () -> MqttSettings.of("tcp://line", "id", "#", 0, -1));
  }
}
