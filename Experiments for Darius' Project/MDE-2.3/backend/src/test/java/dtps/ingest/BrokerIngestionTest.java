package dtps.ingest;

import com.hivemq.client.mqtt.mqtt5.Mqtt5BlockingClient;
import com.hivemq.client.mqtt.mqtt5.Mqtt5Client;
import dtps.ingest.SignalValue.BooleanValue;
import dtps.ingest.SignalValue.IntegerValue;
import dtps.ingest.SignalValue.UnreadableExecution;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.net.InetSocketAddress;
import java.net.Socket;
import java.net.URI;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

/** Needs a broker: {@code docker compose up -d broker}. Skipped without one. */
class BrokerIngestionTest {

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
  void deliversAcceptedMessagesInOrderAndKeepsDoingSoAfterLostConnections() throws InterruptedException {
    // an own first segment keeps the test apart from a running replay
    String root = "DTPS-TEST-" + UUID.randomUUID();
    String machine = root + "/Island 1/ConveyorBelt/ConveyorBelt01";
    BlockingQueue<SignalEvent> events = new LinkedBlockingQueue<>();
    LineMqttService service = new LineMqttService(
        new MqttSettings(BROKER, root, root + "/#", 500, 5),
        new IngestionPipeline(Set.of(machine), events::add));
    Mqtt5BlockingClient line = Mqtt5Client.builder()
        .serverHost(BROKER.getHost()).serverPort(BROKER.getPort()).buildBlocking();

    service.start();
    try {
      assertTrue(service.awaitSubscription(30, TimeUnit.SECONDS));
      line.connect();
      String measurements = machine + "/measurements/input/";
      send(line, measurements + "isExecuting", "{\"value\": true}");
      send(line, root + "/Island 1/events/input/isExecuting", "{\"value\": true}");
      send(line, root + "/Island 1/PunchingMachine/PunchingMachine01/measurements/input/x", "{\"value\": true}");
      send(line, measurements + "conveyorActForward", "not json");
      send(line, measurements + "isExecuting", "not json");
      send(line, measurements + "isExecuting", "{\"value\": false}" + " ".repeat(PayloadReader.MAX_PAYLOAD_BYTES));
      send(line, measurements + "vacuumSensRotEncoderCounter", "{\"value\": 7}");
      send(line, measurements + "conveyorActForward", "{\"value\": false}");

      List<String> received = new ArrayList<>();
      for (int i = 0; i < 4; i++) {
        SignalEvent event = events.poll(10, TimeUnit.SECONDS);
        assertNotNull(event, "received only " + received);
        assertEquals(machine, event.machineTopic());
        received.add(event.signal() + "=" + event.value());
      }
      assertEquals(List.of(
          "isExecuting=" + new BooleanValue(true),
          "isExecuting=" + new UnreadableExecution(),
          "vacuumSensRotEncoderCounter=" + new IntegerValue(7),
          "conveyorActForward=" + new BooleanValue(false)), received);
      assertNull(events.poll(500, TimeUnit.MILLISECONDS));

      // A second client with the same ID makes the broker drop the connection, twice in a row. After
      // each reconnect a message has to arrive exactly once.
      for (int round = 1; round <= 2; round++) {
        takeOver(root);
        assertTrue(service.awaitSubscription(30, TimeUnit.SECONDS), "no subscription after loss " + round);
        send(line, measurements + "afterLoss" + round, "{\"value\": 1}");
        SignalEvent event = events.poll(10, TimeUnit.SECONDS);
        assertNotNull(event, "nothing received after reconnect " + round);
        assertEquals("afterLoss" + round, event.signal());
        assertNull(events.poll(500, TimeUnit.MILLISECONDS), "delivered more than once");
      }
    } finally {
      if (line.getState().isConnected()) {
        line.disconnect();
      }
      service.stop();
    }
  }

  private static void takeOver(String clientId) {
    Mqtt5BlockingClient intruder = Mqtt5Client.builder().identifier(clientId)
        .serverHost(BROKER.getHost()).serverPort(BROKER.getPort()).buildBlocking();
    intruder.connect();
    intruder.disconnect();
  }

  private static void send(Mqtt5BlockingClient line, String topic, String payload) {
    line.publishWith().topic(topic).payload(payload.getBytes(StandardCharsets.UTF_8)).send();
  }
}
