package dtps.replay;

import com.hivemq.client.mqtt.datatypes.MqttQos;
import com.hivemq.client.mqtt.mqtt3.Mqtt3BlockingClient;
import com.hivemq.client.mqtt.mqtt3.Mqtt3Client;

import java.util.UUID;

/**
 * Publishes over MQTT 3.1.1. The client's automatic reconnect is deliberately not used: it
 * would queue messages while disconnected and send them as a burst.
 */
final class HiveMqPublisher implements Publisher {

  private final Mqtt3BlockingClient client;

  HiveMqPublisher(String host, int port) {
    client = Mqtt3Client.builder()
        .identifier("dtps-replay-" + UUID.randomUUID())
        .serverHost(host)
        .serverPort(port)
        .buildBlocking();
  }

  @Override
  public void connect() throws PublisherException {
    // after a failed publish the client may not have noticed yet that the connection is gone
    if (client.getState().isConnected()) {
      disconnect();
    }
    try {
      client.connectWith().cleanSession(true).send();
    } catch (RuntimeException e) {
      throw new PublisherException(reason(e), e);
    }
  }

  @Override
  public void publish(RecordedMessage message) throws PublisherException {
    try {
      client.publishWith()
          .topic(message.topic())
          .payload(message.payload())
          .qos(MqttQos.fromCode(message.qos()))
          .retain(message.retain())
          .send();
    } catch (RuntimeException e) {
      throw new PublisherException(reason(e), e);
    }
  }

  @Override
  public void disconnect() {
    try {
      client.disconnect();
    } catch (RuntimeException e) {
      // the connection is already gone
    }
  }

  private static String reason(Throwable error) {
    Throwable cause = error;
    while (cause.getCause() != null && cause.getCause() != cause) {
      cause = cause.getCause();
    }
    return cause.getClass().getSimpleName() + (cause.getMessage() == null ? "" : ": " + cause.getMessage());
  }
}
