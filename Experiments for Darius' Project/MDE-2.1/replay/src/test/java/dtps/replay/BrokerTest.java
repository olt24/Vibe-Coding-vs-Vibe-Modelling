package dtps.replay;

import com.hivemq.client.mqtt.MqttGlobalPublishFilter;
import com.hivemq.client.mqtt.mqtt5.Mqtt5BlockingClient;
import com.hivemq.client.mqtt.mqtt5.Mqtt5Client;
import com.hivemq.client.mqtt.mqtt5.message.publish.Mqtt5Publish;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.TimeUnit;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

/**
 * Runs against the broker of {@code docker compose up -d broker} and is skipped without it.
 * It uses topics of its own, so a running replay does not disturb it.
 */
class BrokerTest {

  private static final String HOST = "127.0.0.1";
  private static final int PORT = 1883;
  private static final int MESSAGES = 300;

  @BeforeAll
  static void brokerMustBeReachable() {
    boolean reachable;
    try (var socket = new Socket()) {
      socket.connect(new InetSocketAddress(HOST, PORT), 1000);
      reachable = true;
    } catch (IOException e) {
      reachable = false;
    }
    assumeTrue(reachable, "no broker at " + HOST + ":" + PORT);
  }

  @Test
  void aSubscriberReceivesTopicsPayloadsQosAndRetainFlagsAsRecorded() throws Exception {
    String prefix = "dtps-test/" + UUID.randomUUID() + "/";
    Recording recording = RecordingParser.parse(Path.of(System.getProperty("dtps.recording")));
    List<RecordedMessage> sent = recording.messages().subList(0, MESSAGES).stream()
        .map(m -> new RecordedMessage(prefix + m.topic(), m.payload(), m.qos(), m.retain(), m.offsetNanos()))
        .toList();
    assertEquals(false, sent.stream().allMatch(RecordedMessage::retain), "sample needs both retain flags");
    assertEquals(true, sent.stream().anyMatch(RecordedMessage::retain), "sample needs both retain flags");

    // MQTT 5 "retain as published": otherwise live messages always arrive with retain unset
    Mqtt5BlockingClient subscriber = Mqtt5Client.builder().serverHost(HOST).serverPort(PORT).buildBlocking();
    subscriber.connect();
    try (var publishes = subscriber.publishes(MqttGlobalPublishFilter.ALL)) {
      subscriber.subscribeWith().topicFilter(prefix + "#").retainAsPublished(true).send();

      long published = new Replayer(new Recording(sent, 0), new HiveMqPublisher(HOST, PORT), Clock.system(),
          line -> { }).run(false);
      assertEquals(MESSAGES, published);

      for (RecordedMessage expected : sent) {
        Mqtt5Publish received = publishes.receive(5, TimeUnit.SECONDS)
            .orElseThrow(() -> new AssertionError("missing message on " + expected.topic()));
        assertEquals(expected.topic(), received.getTopic().toString());
        assertEquals(new String(expected.payload(), StandardCharsets.UTF_8),
            new String(received.getPayloadAsBytes(), StandardCharsets.UTF_8));
        assertEquals(expected.qos(), received.getQos().getCode());
        assertEquals(expected.retain(), received.isRetain(), expected.topic());
      }
    } finally {
      // an empty retained message removes what the broker retained
      for (String topic : new ArrayList<>(sent.stream().filter(RecordedMessage::retain)
          .map(RecordedMessage::topic).toList())) {
        subscriber.publishWith().topic(topic).retain(true).send();
      }
      subscriber.disconnect();
    }
  }
}
