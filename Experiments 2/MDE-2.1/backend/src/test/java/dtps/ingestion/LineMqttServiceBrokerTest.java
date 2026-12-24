/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

import com.hivemq.client.mqtt.datatypes.MqttQos;
import com.hivemq.client.mqtt.mqtt5.Mqtt5BlockingClient;
import com.hivemq.client.mqtt.mqtt5.Mqtt5Client;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;
import java.util.function.BooleanSupplier;
import java.util.logging.Level;
import java.util.logging.Logger;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Runs against the broker of {@code docker compose up -d broker} and is skipped without it.
 * It uses a topic prefix of its own, so a running replay does not disturb it.
 */
class LineMqttServiceBrokerTest {

  private static final String BROKER_HOST = BrokerAvailability.HOST;
  private static final int BROKER_PORT = BrokerAvailability.PORT;
  private static final int PUBLISH = 3;
  private static final int CONNECT = 1;
  private static final int SUBSCRIBE = 8;

  private final String prefix = "dtps-test-" + UUID.randomUUID();
  private final String machine = prefix + "/Island 1/ConveyorBelt/ConveyorBelt01";
  private final BlockingQueue<SignalEvent> events = new LinkedBlockingQueue<>();
  private final Logger log = Logger.getLogger(LineMqttService.class.getName());

  private Level level;
  private BrokerRelay relay;
  private LineMqttService service;
  private Mqtt5BlockingClient line;

  @BeforeAll
  static void brokerMustBeReachable() {
    BrokerAvailability.assumeReachable();
  }

  @BeforeEach
  void connect() throws Exception {
    level = log.getLevel();
    log.setLevel(Level.OFF); // dropped messages and cut connections are intended
    relay = new BrokerRelay(BROKER_HOST, BROKER_PORT);
    service = new LineMqttService(
        new MqttSettings(relay.host(), relay.port(), prefix + "-dtps", prefix + "/#", 300, 3),
        Set.of(machine), events::add);
    service.start();
    waitFor("the first subscription", () -> service.subscriptionCount() == 1);

    // stands in for the line; it connects to the broker directly
    line = Mqtt5Client.builder().identifier(prefix + "-line")
        .serverHost(BROKER_HOST).serverPort(BROKER_PORT).buildBlocking();
    line.connect();
  }

  @AfterEach
  void disconnect() throws IOException {
    if (line != null) {
      line.disconnect();
    }
    if (service != null) {
      service.stop();
    }
    if (relay != null) {
      relay.close();
    }
    log.setLevel(level);
  }

  private void publish(String topic, byte[] payload) {
    line.publishWith().topic(topic).payload(payload).qos(MqttQos.AT_LEAST_ONCE).send();
  }

  private void publish(String signal, String payload) {
    publish(machine + "/measurements/input/" + signal, payload.getBytes(StandardCharsets.UTF_8));
  }

  private SignalEvent nextEvent() throws InterruptedException {
    SignalEvent event = events.poll(5, TimeUnit.SECONDS);
    assertNotNull(event, "no further event arrived");
    return event;
  }

  private static void waitFor(String what, BooleanSupplier condition) throws InterruptedException {
    long end = System.currentTimeMillis() + 10_000;
    while (!condition.getAsBoolean()) {
      assertTrue(System.currentTimeMillis() < end, "timed out waiting for " + what);
      Thread.sleep(20);
    }
  }

  private static byte[] flagOfSize(int size) {
    String head = "{\"value\": true, \"pad\": \"";
    byte[] payload = new byte[size];
    Arrays.fill(payload, (byte) 'x');
    System.arraycopy(head.getBytes(StandardCharsets.UTF_8), 0, payload, 0, head.length());
    payload[size - 2] = '"';
    payload[size - 1] = '}';
    return payload;
  }

  @Test
  void acceptsValidMessagesInOrderAndDropsInvalidAndOversizedOnes() throws InterruptedException {
    String isExecuting = machine + "/measurements/state/isExecuting";

    publish("conveyorActForward", "{\"value\": true}");
    publish("conveyorActForward", "not json");
    publish(prefix + "/Island 1/PunchingMachine/PunchingMachine01/measurements/input/x",
        "{\"value\": true}".getBytes(StandardCharsets.UTF_8));
    publish(prefix + "/Island 1/events/x/y/z", "{\"value\": true}".getBytes(StandardCharsets.UTF_8));
    publish(isExecuting, flagOfSize(102_401));
    publish("vacuumSensRotEncoderCounter", "{\"value\": \"12\"}");
    publish(isExecuting, "not json".getBytes(StandardCharsets.UTF_8));
    publish(machine + "/events/emitted/machine_feedback",
        "{\"value\": \"{\\\"jsonType\\\": \\\"a\\\", \\\"status\\\": \\\"STOPPED\\\", \\\"info\\\": \\\"i\\\"}\"}"
            .getBytes(StandardCharsets.UTF_8));
    publish(isExecuting, flagOfSize(102_400));
    publish("vacuumSensRotEncoderCounter", "{\"value\": 12}");

    List<String> received = new ArrayList<>();
    for (int i = 0; i < 5; i++) {
      SignalEvent event = nextEvent();
      assertEquals(machine, event.machineTopic());
      received.add(event.signal() + " " + event.value());
    }
    assertEquals(List.of(
        "conveyorActForward Flag[value=true]",
        "isExecuting Unreadable[]",
        "machine_feedback Feedback[jsonType=a, status=STOPPED, info=i]",
        "isExecuting Flag[value=true]",
        "vacuumSensRotEncoderCounter IntegerValue[value=12]"), received);
    assertNull(events.poll(500, TimeUnit.MILLISECONDS), "a dropped message produced an event");
  }

  @Test
  void aCutConnectionIsRestoredWithOneSubscriptionAndAFreshNumberOfRetries() throws InterruptedException {
    publish("conveyorSensFeed", "{\"value\": -1}");
    assertEquals(new SignalValue.IntegerValue(-1), nextEvent().value());

    for (int round = 1; round <= 2; round++) {
      relay.cut();
      waitFor("two refused retries", () -> relay.refused.get() >= 2);
      relay.restore();
      int expected = round + 1;
      waitFor("the renewed subscription", () -> service.subscriptionCount() == expected);

      for (int i = 0; i < 20; i++) {
        publish("conveyorSensFeed", "{\"value\": " + (100 * round + i) + "}");
      }
      for (int i = 0; i < 20; i++) {
        assertEquals(new SignalValue.IntegerValue(100 * round + i), nextEvent().value());
      }
      assertNull(events.poll(700, TimeUnit.MILLISECONDS), "a message arrived twice");
    }

    // the broker stays away: after two successful reconnects all 3 retries are available again
    relay.cut();
    waitFor("the retries", () -> relay.refused.get() >= 3);
    Thread.sleep(1500);
    assertEquals(3, relay.refused.get());
  }

  @Test
  void sendsNoPublishPacketToTheBroker() throws InterruptedException {
    publish("conveyorActForward", "{\"value\": true}");
    nextEvent();
    publish("conveyorActForward", "not json");
    publish("isExecuting", "not json");
    nextEvent();
    Thread.sleep(300);

    assertTrue(relay.clientPacketTypes.containsAll(List.of(CONNECT, SUBSCRIBE)),
        relay.clientPacketTypes.toString());
    assertFalse(relay.clientPacketTypes.contains(PUBLISH), relay.clientPacketTypes.toString());
  }
}
