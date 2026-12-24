package dtps.replay;

import com.hivemq.client.mqtt.MqttGlobalPublishFilter;
import com.hivemq.client.mqtt.mqtt3.Mqtt3BlockingClient;
import com.hivemq.client.mqtt.mqtt3.Mqtt3Client;
import com.hivemq.client.mqtt.mqtt3.message.publish.Mqtt3Publish;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

import static org.junit.jupiter.api.Assertions.assertArrayEquals;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

/** Needs the broker of {@code docker compose up -d broker}; skipped without it. */
class HiveMqSinkBrokerTest {

  private static final String HOST = "127.0.0.1";
  private static final int PORT = 1883;

  @BeforeAll
  static void requireBroker() {
    boolean reachable;
    try (Socket socket = new Socket()) {
      socket.connect(new InetSocketAddress(HOST, PORT), 500);
      reachable = true;
    } catch (IOException e) {
      reachable = false;
    }
    assumeTrue(reachable, "no broker at " + HOST + ":" + PORT);
  }

  @Test
  void publishesTopicPayloadAndRetainFlagInOrder() throws Exception {
    String prefix = "test/replay " + UUID.randomUUID() + "/";
    Message retained = message(prefix + "retained", "{\"value\": 1}", true);
    Message plain = message(prefix + "plain", "{\"value\": false}", false);

    Mqtt3BlockingClient live = subscriber(prefix);
    try (HiveMqSink sink = new HiveMqSink(HOST, PORT, line -> { });
         Mqtt3BlockingClient.Mqtt3Publishes received = live.publishes(MqttGlobalPublishFilter.ALL)) {
      live.subscribeWith().topicFilter(prefix + "#").send();
      sink.connect();
      try {
        sink.publish(retained);
        sink.publish(plain);

        for (Message expected : List.of(retained, plain)) {
          Mqtt3Publish actual = received.receive(5, TimeUnit.SECONDS).orElseThrow();
          assertEquals(expected.topic(), actual.getTopic().toString());
          assertArrayEquals(expected.payload(), actual.getPayloadAsBytes());
        }

        Mqtt3BlockingClient late = subscriber(prefix);
        try (Mqtt3BlockingClient.Mqtt3Publishes stored = late.publishes(MqttGlobalPublishFilter.ALL)) {
          late.subscribeWith().topicFilter(prefix + "#").send();
          Mqtt3Publish first = stored.receive(5, TimeUnit.SECONDS).orElseThrow();
          assertEquals(retained.topic(), first.getTopic().toString());
          assertTrue(first.isRetain());
          assertTrue(stored.receive(500, TimeUnit.MILLISECONDS).isEmpty());
        } finally {
          late.disconnect();
        }
      } finally {
        sink.publish(message(retained.topic(), "", true)); // remove the retained message again
      }
    } finally {
      live.disconnect();
    }
  }

  private static Mqtt3BlockingClient subscriber(String prefix) {
    Mqtt3BlockingClient client = Mqtt3Client.builder()
        .identifier("dtps-test-" + UUID.randomUUID()).serverHost(HOST).serverPort(PORT).buildBlocking();
    client.connect();
    return client;
  }

  private static Message message(String topic, String payload, boolean retain) {
    return new Message(topic, payload.getBytes(StandardCharsets.UTF_8), 0, retain, 0, 0);
  }
}
