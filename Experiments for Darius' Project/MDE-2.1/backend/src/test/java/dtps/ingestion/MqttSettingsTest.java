/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import java.io.IOException;
import java.io.InputStream;
import java.util.Properties;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class MqttSettingsTest {

  @Test
  void theDeliveredPropertiesAreTheStatedDefaults() throws IOException {
    Properties properties = new Properties();
    try (InputStream in = getClass().getResourceAsStream("/application.properties")) {
      properties.load(in);
    }

    MqttSettings settings = MqttSettings.parse(
        properties.getProperty("dtps.mqtt.url"),
        properties.getProperty("dtps.mqtt.client-id"),
        properties.getProperty("dtps.mqtt.topic-filter"),
        properties.getProperty("dtps.mqtt.reconnect-interval-ms"),
        properties.getProperty("dtps.mqtt.reconnect-max-attempts"));

    assertEquals(new MqttSettings("127.0.0.1", 1883, "digitaltwin-monitoring", "PLC/#", 5000, 5), settings);
    assertEquals("tcp://127.0.0.1:1883", settings.url());
  }

  @Test
  void takesOtherValuesAndUsesPort1883ByDefault() {
    MqttSettings settings = MqttSettings.parse("tcp://line-broker", "other", "PLC/Island 2/#", " 250 ", "0");

    assertEquals(new MqttSettings("line-broker", 1883, "other", "PLC/Island 2/#", 250, 0), settings);
  }

  @ParameterizedTest
  @CsvSource(delimiter = '|', value = {
      "url                    | 127.0.0.1:1883          | id | PLC/#  | 5000 | 5",
      "url                    | ssl://broker:8883       | id | PLC/#  | 5000 | 5",
      "url                    | tcp://                  | id | PLC/#  | 5000 | 5",
      "url                    | tcp://broker:70000      | id | PLC/#  | 5000 | 5",
      "url                    | tcp://broker:0          | id | PLC/#  | 5000 | 5",
      "url                    | tcp://a:secret@broker   | id | PLC/#  | 5000 | 5",
      "url                    | tcp://broker/path       | id | PLC/#  | 5000 | 5",
      "url                    | tcp://bro ker           | id | PLC/#  | 5000 | 5",
      "client-id              | tcp://broker            | '' | PLC/#  | 5000 | 5",
      "topic-filter           | tcp://broker            | id | ''     | 5000 | 5",
      "topic-filter           | tcp://broker            | id | PLC/#/x | 5000 | 5",
      "reconnect-interval-ms  | tcp://broker            | id | PLC/#  | 0    | 5",
      "reconnect-interval-ms  | tcp://broker            | id | PLC/#  | -1   | 5",
      "reconnect-interval-ms  | tcp://broker            | id | PLC/#  | 5s   | 5",
      "reconnect-max-attempts | tcp://broker            | id | PLC/#  | 5000 | -1",
      "reconnect-max-attempts | tcp://broker            | id | PLC/#  | 5000 | many",
  })
  void namesTheInvalidSetting(String name, String url, String id, String filter, String interval, String attempts) {
    var error = assertThrows(IllegalArgumentException.class,
        () -> MqttSettings.parse(url, id, filter, interval, attempts));

    assertTrue(error.getMessage().startsWith("dtps.mqtt." + name + " "), error.getMessage());
    assertTrue(!error.getMessage().contains("secret"), error.getMessage());
  }
}
