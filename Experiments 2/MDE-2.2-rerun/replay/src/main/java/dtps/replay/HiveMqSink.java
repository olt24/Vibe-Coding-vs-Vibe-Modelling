package dtps.replay;

import com.hivemq.client.mqtt.datatypes.MqttQos;
import com.hivemq.client.mqtt.mqtt3.Mqtt3BlockingClient;
import com.hivemq.client.mqtt.mqtt3.Mqtt3Client;

import java.util.UUID;
import java.util.function.Consumer;

/**
 * Publishes to an MQTT broker. The client does not reconnect or buffer by itself: a failed
 * publish is reported to the caller, which retries after {@link #recover()}.
 */
public final class HiveMqSink implements MessageSink, AutoCloseable {

  private static final long RETRY_MILLIS = 1000;

  private final Mqtt3BlockingClient client;
  private final String address;
  private final Consumer<String> log;

  public HiveMqSink(String host, int port, Consumer<String> log) {
    this.client = Mqtt3Client.builder()
        .identifier("dtps-replay-" + UUID.randomUUID())
        .serverHost(host)
        .serverPort(port)
        .buildBlocking();
    this.address = host + ":" + port;
    this.log = log;
  }

  /** Connects, retrying every second until the broker is reachable. */
  public void connect() throws InterruptedException {
    boolean reported = false;
    while (true) {
      try {
        client.connectWith().cleanSession(true).keepAlive(30).send();
        log.accept("Connected to " + address);
        return;
      } catch (RuntimeException e) {
        if (!reported) {
          log.accept("Broker " + address + " not reachable, retrying: " + e.getMessage());
          reported = true;
        }
        Thread.sleep(RETRY_MILLIS);
      }
    }
  }

  @Override
  public void publish(Message message) {
    client.publishWith()
        .topic(message.topic())
        .payload(message.payload())
        .qos(MqttQos.fromCode(message.qos()))
        .retain(message.retain())
        .send();
  }

  @Override
  public void recover() throws InterruptedException {
    if (client.getState().isConnected()) {
      Thread.sleep(RETRY_MILLIS);
    } else {
      connect();
    }
  }

  @Override
  public void close() {
    if (client.getState().isConnected()) {
      client.disconnect();
    }
  }
}
