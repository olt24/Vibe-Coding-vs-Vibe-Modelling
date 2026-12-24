package ftdt.service;

import ftdt.MachineState;
import ftdt.ingest.MessageProcessor;
import ftdt.ingest.TwinState;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

import static ftdt.service.Mosquitto.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

/** The subscriber against a real broker. Needs Docker. */
@Tag("slow")
class MqttSubscriberBrokerTest {

  private static final String BELT =
      "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/output/isExecuting";
  private static final String BAY =
      "PLC/Island 1/HighBay/HighBay01/measurements/output/isExecuting";
  private static final byte[] TRUE = "{\"value\": true}".getBytes(StandardCharsets.UTF_8);
  private static final byte[] FALSE = "{\"value\": false}".getBytes(StandardCharsets.UTF_8);

  @Test
  void connectsLateReceivesSurvivesARestartAndNeverPublishes() throws Exception {
    TwinState state = new TwinState();
    try (Mosquitto broker = new Mosquitto()) {
      MqttSubscriber subscriber = new MqttSubscriber(new MessageProcessor(state), broker.url());
      try {
        // the broker is not running yet: starting returns at once
        subscriber.start();
        Thread.sleep(1000);
        assertFalse(subscriber.isListening());

        broker.start();
        MqttClient observer = broker.client("test-observer");
        List<String> onTheBroker = new CopyOnWriteArrayList<>();
        observer.subscribe("#", 1, (topic, message) -> onTheBroker.add(topic));
        // retained before the subscriber is connected, so delivered on subscribing
        observer.publish(BAY, TRUE, 1, true);
        await(Duration.ofSeconds(20), "the late connection", subscriber::isListening);
        await(Duration.ofSeconds(5), "the retained message",
            () -> state.values("HighBay01").getState() == MachineState.RUNNING);

        observer.publish(BELT, TRUE, 1, false);
        await(Duration.ofSeconds(5), "a message",
            () -> state.values("ConveyorBelt01").getState() == MachineState.RUNNING);
        await(Duration.ofSeconds(5), "the observer", () -> onTheBroker.size() == 2);
        Thread.sleep(500);
        // everything on the broker came from the test: the subscriber sent nothing
        assertEquals(List.of(BAY, BELT), onTheBroker);
        observer.disconnectForcibly();

        broker.interrupt();
        await(Duration.ofSeconds(10), "the lost connection", () -> !subscriber.isListening());
        // long enough for the delay between reconnection attempts to reach its maximum
        Thread.sleep(20_000);
        broker.resume();
        await(Duration.ofSeconds(6), "the renewed subscription within 5 s", subscriber::isListening);
        MqttClient publisher = broker.client("test-publisher");
        publisher.publish(BELT, FALSE, 1, false);
        await(Duration.ofSeconds(5), "a message after the restart",
            () -> state.values("ConveyorBelt01").getState() == MachineState.IDLE);
        publisher.disconnect();
      } finally {
        subscriber.stop();
      }
    }
  }
}
