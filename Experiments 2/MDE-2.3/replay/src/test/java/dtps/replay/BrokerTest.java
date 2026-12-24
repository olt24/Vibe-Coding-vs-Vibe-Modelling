package dtps.replay;

import com.hivemq.client.mqtt.MqttClient;
import com.hivemq.client.mqtt.MqttGlobalPublishFilter;
import com.hivemq.client.mqtt.mqtt3.Mqtt3BlockingClient;
import com.hivemq.client.mqtt.mqtt3.message.publish.Mqtt3Publish;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

/** Needs a broker: {@code docker compose up -d broker}. Skipped without one. */
class BrokerTest {

  private static final URI BROKER = URI.create("tcp://127.0.0.1:1883");

  @BeforeAll
  static void brokerIsReachable() {
    boolean reachable;
    try (Socket socket = new Socket()) {
      socket.connect(new InetSocketAddress(BROKER.getHost(), BROKER.getPort()), 1000);
      reachable = true;
    } catch (IOException e) {
      reachable = false;
    }
    assumeTrue(reachable, "no broker at " + BROKER);
  }

  @Test
  void brokerReceivesTopicPayloadAndRetainFlagUnchanged() throws InterruptedException {
    String prefix = "DTPS-TEST/" + UUID.randomUUID() + "/Island 1/";
    byte[] payload = "{\"value\": true, \"timestamp\": \"2025-05-12T11:59:13+00:00Z\"}"
        .getBytes(StandardCharsets.UTF_8);
    MqttPublisher publisher = new MqttPublisher(BROKER);
    Mqtt3BlockingClient subscriber = MqttClient.builder().useMqttVersion3()
        .serverHost(BROKER.getHost()).serverPort(BROKER.getPort()).buildBlocking();
    publisher.connect();
    try (var received = subscriber.publishes(MqttGlobalPublishFilter.ALL)) {
      publisher.publish(new RecordedMessage(prefix + "retained", payload, 0, true, 0));
      Thread.sleep(300);
      subscriber.connect();
      subscriber.subscribeWith().topicFilter(prefix + "#").send();

      Mqtt3Publish retained = received.receive(5, TimeUnit.SECONDS).orElseThrow();
      assertEquals(prefix + "retained", retained.getTopic().toString());
      assertArrayEquals(payload, retained.getPayloadAsBytes());
      assertTrue(retained.isRetain());

      publisher.publish(new RecordedMessage(prefix + "plain", payload, 0, false, 0));
      Mqtt3Publish plain = received.receive(5, TimeUnit.SECONDS).orElseThrow();
      assertEquals(prefix + "plain", plain.getTopic().toString());
      assertFalse(plain.isRetain());
    } finally {
      // an empty retained message removes the retained test message
      publisher.publish(new RecordedMessage(prefix + "retained", new byte[0], 0, true, 0));
      publisher.disconnect();
      if (subscriber.getState().isConnected()) {
        subscriber.disconnect();
      }
    }
  }
}
