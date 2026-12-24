/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.MachineState;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;

/** Tests of the subscriber that need no broker and no Docker. */
class MqttSubscriberTest {

  private static final String TOPIC =
      "PLC/Island 1/HighBay/HighBay01/measurements/input/isExecuting";

  /** Collects what the subscriber hands over. */
  static final class Collector implements MqttSubscriber.MessageHandler {
    final List<String> topics = new ArrayList<>();
    final List<String> payloads = new ArrayList<>();
    final List<LocalDateTime> arrivals = new ArrayList<>();

    @Override
    public void handle(String topic, String payload, LocalDateTime arrival) {
      topics.add(topic);
      payloads.add(payload);
      arrivals.add(arrival);
    }
  }

  private MqttSubscriber started;

  @AfterEach
  void stopSubscriber() {
    if (started != null) {
      started.stop();
    }
  }

  @Test
  void utf8PayloadReachesTheHandlerWithTheArrivalTime() {
    Collector collector = new Collector();
    MqttSubscriber subscriber = new MqttSubscriber(new MessageIngest(), "tcp://localhost:1", collector);
    LocalDateTime before = LocalDateTime.now();

    subscriber.handleMessage(TOPIC, "{\"value\": \"grüße ✓\"}".getBytes(StandardCharsets.UTF_8));

    assertEquals(List.of(TOPIC), collector.topics);
    assertEquals("{\"value\": \"grüße ✓\"}", collector.payloads.get(0));
    assertFalse(collector.arrivals.get(0).isBefore(before));
    assertFalse(collector.arrivals.get(0).isAfter(LocalDateTime.now()));
  }

  @Test
  void invalidUtf8DoesNotThrowAndStillReachesTheHandler() {
    Collector collector = new Collector();
    MqttSubscriber subscriber = new MqttSubscriber(new MessageIngest(), "tcp://localhost:1", collector);

    assertDoesNotThrow(() -> subscriber.handleMessage(TOPIC, new byte[] {'{', (byte) 0xFF, (byte) 0xFE, '}'}));

    assertEquals(1, collector.payloads.size());
    assertTrue(collector.payloads.get(0).contains("�"), collector.payloads.get(0));
  }

  @Test
  void emptyPayloadIsPassedOn() {
    Collector collector = new Collector();
    MqttSubscriber subscriber = new MqttSubscriber(new MessageIngest(), "tcp://localhost:1", collector);

    subscriber.handleMessage(TOPIC, new byte[0]);

    assertEquals(List.of(""), collector.payloads);
  }

  @Test
  void messagesAreHandedOverInArrivalOrder() {
    Collector collector = new Collector();
    MqttSubscriber subscriber = new MqttSubscriber(new MessageIngest(), "tcp://localhost:1", collector);

    for (int i = 0; i < 100; i++) {
      subscriber.handleMessage("t/" + i, ("{\"value\": " + i + "}").getBytes(StandardCharsets.UTF_8));
    }

    for (int i = 0; i < 100; i++) {
      assertEquals("t/" + i, collector.topics.get(i));
    }
  }

  @Test
  void aFailingHandlerIsSwallowedLoggedAndCounted() {
    MessageIngest ingest = new MessageIngest();
    MqttSubscriber subscriber = new MqttSubscriber(ingest, "tcp://localhost:1", (t, p, a) -> {
      throw new IllegalStateException("boom");
    });

    assertDoesNotThrow(() -> subscriber.handleMessage(TOPIC, "{}".getBytes(StandardCharsets.UTF_8)));
    assertDoesNotThrow(() -> subscriber.handleMessage(TOPIC, "{}".getBytes(StandardCharsets.UTF_8)));

    assertTrue(subscriber.statsLine().contains("errors=2"), subscriber.statsLine());
    assertTrue(subscriber.statsLine().contains("total=2"), subscriber.statsLine());
  }

  @Test
  void defaultHandlerFeedsTheSharedProcessor() {
    MessageIngest ingest = new MessageIngest();
    MqttSubscriber subscriber = new MqttSubscriber(ingest, "tcp://localhost:1");

    subscriber.handleMessage(TOPIC, "{\"value\": true}".getBytes(StandardCharsets.UTF_8));

    assertEquals(MachineState.RUNNING, ingest.getState().get("HighBay01").getState());
    assertEquals(1, ingest.getProcessor().getProcessed());
  }

  @Test
  void statsLineShowsAllCountsAndTheConnectionState() {
    MessageIngest ingest = new MessageIngest();
    MqttSubscriber subscriber = new MqttSubscriber(ingest, "tcp://localhost:1");
    subscriber.handleMessage(TOPIC, "{\"value\": true}".getBytes(StandardCharsets.UTF_8));
    subscriber.handleMessage("short/topic", "{\"value\": true}".getBytes(StandardCharsets.UTF_8));
    subscriber.handleMessage(TOPIC, "{\"value\": \"bad\"}".getBytes(StandardCharsets.UTF_8));

    assertEquals("MQTT messages: processed=1 ignored=1 errors=1 total=3 connected=false",
        subscriber.statsLine());
  }

  @Test
  void aFailingStatisticsLineIsLoggedAndTheNextCallStillWorks() {
    int[] calls = new int[1];
    MqttSubscriber subscriber = new MqttSubscriber(new MessageIngest(), "tcp://localhost:1") {
      @Override
      String statsLine() {
        calls[0]++;
        if (calls[0] == 1) {
          throw new IllegalStateException("no line");
        }
        return super.statsLine();
      }
    };

    assertDoesNotThrow(subscriber::logStatistics);
    assertDoesNotThrow(subscriber::logStatistics);

    assertEquals(2, calls[0]);
  }

  @Test
  void startReturnsAtOnceWithoutABrokerAndStopEndsTheThread() throws Exception {
    MqttSubscriber subscriber = new MqttSubscriber(new MessageIngest(), "tcp://localhost:1");
    started = subscriber;

    long begin = System.nanoTime();
    subscriber.start();
    Duration took = Duration.ofNanos(System.nanoTime() - begin);

    assertTrue(took.toMillis() < 1_000, "start took " + took);
    assertFalse(subscriber.isConnected());
    Thread thread = subscriber.getConnectThread();
    assertNotNull(thread);
    assertTrue(thread.isDaemon());
    assertTrue(thread.isAlive());

    subscriber.stop();
    thread.join(5_000);

    assertFalse(thread.isAlive());
    assertNull(subscriber.getConnectThread());
    assertFalse(subscriber.isConnected());
  }

  @Test
  void startingTwiceKeepsOneThread() {
    MqttSubscriber subscriber = new MqttSubscriber(new MessageIngest(), "tcp://localhost:1");
    started = subscriber;

    subscriber.start();
    Thread first = subscriber.getConnectThread();
    subscriber.start();

    assertSame(first, subscriber.getConnectThread());
  }

  @Test
  void invalidBrokerAddressDoesNotStartAThreadAndDoesNotThrow() {
    MqttSubscriber subscriber = new MqttSubscriber(new MessageIngest(), "http://example.org");

    assertDoesNotThrow(subscriber::start);

    assertNull(subscriber.getConnectThread());
    assertFalse(subscriber.isConnected());
  }

  @Test
  void stopWithoutStartIsHarmless() {
    MqttSubscriber subscriber = new MqttSubscriber(new MessageIngest(), "tcp://localhost:1");

    assertDoesNotThrow(subscriber::stop);
  }
}
