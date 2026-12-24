package ftdt.service;

import ftdt.MachineState;
import ftdt.ingest.MessageProcessor;
import ftdt.ingest.TwinState;
import org.junit.jupiter.api.Test;

import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.logging.Handler;
import java.util.logging.LogRecord;
import java.util.logging.Logger;

import static ftdt.ingest.MessageProcessor.Result.ACCEPTED;
import static ftdt.ingest.MessageProcessor.Result.IGNORED;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The subscriber without a broker. */
class MqttSubscriberTest {

  private static final String TOPIC =
      "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/output/isExecuting";

  private static byte[] bytes(String text) {
    return text.getBytes(StandardCharsets.UTF_8);
  }

  private static List<String> logOf(Runnable action) {
    Logger logger = Logger.getLogger(MqttSubscriber.class.getName());
    List<String> messages = new ArrayList<>();
    Handler handler = new Handler() {
      @Override
      public void publish(LogRecord record) {
        messages.add(record.getMessage());
      }

      @Override
      public void flush() {
      }

      @Override
      public void close() {
      }
    };
    logger.addHandler(handler);
    try {
      action.run();
    } finally {
      logger.removeHandler(handler);
    }
    return messages;
  }

  @Test
  void passesMessagesToTheProcessorAndCountsThem() {
    TwinState state = new TwinState();
    MqttSubscriber subscriber = new MqttSubscriber(new MessageProcessor(state), "tcp://localhost:1");

    subscriber.receive(TOPIC, bytes("{\"value\": true}"));
    subscriber.receive("PLC/too/short", bytes("{\"value\": true}"));
    subscriber.receive(TOPIC, bytes("garbage"));

    assertEquals(MachineState.RUNNING, state.values("ConveyorBelt01").getState());
    assertEquals(new MqttSubscriber.Counts(1, 2), subscriber.counts());
    assertEquals(List.of("MQTT messages: processed=1 ignored=2 total=3"), logOf(subscriber::logCounts));
  }

  @Test
  void aFailingMessageDoesNotStopTheNextOne() {
    List<String> handled = new ArrayList<>();
    MqttSubscriber subscriber = new MqttSubscriber((topic, payload, arrival) -> {
      if (payload.equals("boom")) {
        throw new IllegalStateException("boom");
      }
      handled.add(payload);
      return ACCEPTED;
    }, "tcp://localhost:1");

    List<String> log = logOf(() -> {
      subscriber.receive(TOPIC, bytes("boom"));
      subscriber.receive(TOPIC, bytes("fine"));
    });

    assertEquals(List.of("fine"), handled);
    assertEquals(new MqttSubscriber.Counts(1, 1), subscriber.counts());
    assertTrue(log.get(0).contains("failed"), log.toString());
  }

  @Test
  void handsOverTheTextAndTheArrivalTime() {
    List<Object> seen = new ArrayList<>();
    MqttSubscriber subscriber = new MqttSubscriber((topic, payload, arrival) -> {
      seen.add(topic);
      seen.add(payload);
      seen.add(arrival);
      return IGNORED;
    }, "tcp://localhost:1");
    LocalDateTime before = LocalDateTime.now();

    subscriber.receive(TOPIC, bytes("{\"value\": \"ü\"}"));

    assertEquals(TOPIC, seen.get(0));
    assertEquals("{\"value\": \"ü\"}", seen.get(1));
    LocalDateTime arrival = (LocalDateTime) seen.get(2);
    assertFalse(arrival.isBefore(before));
    assertFalse(arrival.isAfter(LocalDateTime.now()));
  }

  @Test
  void anUnusableBrokerAddressIsLoggedAndDoesNotStopTheBackend() {
    MqttSubscriber subscriber = new MqttSubscriber((topic, payload, arrival) -> IGNORED, "nonsense");

    List<String> log = logOf(subscriber::start);
    subscriber.stop();

    assertFalse(subscriber.isListening());
    assertTrue(log.get(0).contains("MQTT_BROKER_URL"), log.toString());
  }
}
