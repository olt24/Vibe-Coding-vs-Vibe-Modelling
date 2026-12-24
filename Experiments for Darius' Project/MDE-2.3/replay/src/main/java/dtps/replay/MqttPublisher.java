package dtps.replay;

import com.hivemq.client.mqtt.MqttClient;
import com.hivemq.client.mqtt.datatypes.MqttQos;
import com.hivemq.client.mqtt.mqtt3.Mqtt3BlockingClient;

import java.net.URI;
import java.util.UUID;

/** Publishes over MQTT 3.1.1 without credentials. */
public final class MqttPublisher implements Publisher {

  private final Mqtt3BlockingClient client;

  public MqttPublisher(URI broker) {
    this.client = MqttClient.builder()
        .useMqttVersion3()
        .identifier("dtps-replay-" + UUID.randomUUID())
        .serverHost(broker.getHost())
        .serverPort(broker.getPort())
        .buildBlocking();
  }

  @Override
  public void connect() {
    client.connect();
  }

  @Override
  public void publish(RecordedMessage message) {
    client.publishWith()
        .topic(message.topic())
        .payload(message.payload())
        .qos(MqttQos.fromCode(message.qos()))
        .retain(message.retain())
        .send();
  }

  @Override
  public void disconnect() {
    if (!client.getState().isConnected()) {
      return;
    }
    try {
      client.disconnect();
    } catch (RuntimeException ignored) {
      // the connection is gone anyway
    }
  }
}
