package ftdt.service;

import ftdt.ingest.MachineCatalog;
import ftdt.ingest.MessageProcessor;
import ftdt.ingest.TwinState;
import ftdt.replay.RecordedMessage;
import ftdt.replay.RecordingReader;
import ftdt.replay.ReplayClock;
import org.eclipse.paho.client.mqttv3.MqttAsyncClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttException;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.Path;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

import static ftdt.service.Mosquitto.await;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** PER-1: 500 messages per second for 10 minutes without losing one. Needs Docker. */
@Tag("slow")
class MqttIngestionLoadTest {

  private static final int MESSAGES = 300_000;
  private static final int PER_SECOND = 500;

  /** Recorded messages that processing accepts in any order. */
  private static List<RecordedMessage> acceptedTraffic() throws IOException {
    List<RecordedMessage> traffic = new ArrayList<>();
    for (RecordedMessage message : RecordingReader.read(Path.of("..", "material", "simple_process.csv"))) {
      String[] segments = message.topic().split("/");
      if (segments.length >= 7 && !segments[6].endsWith("Ejector")
          && MachineCatalog.typeOf(segments[3])
              .map(type -> MachineCatalog.signalsOf(type).contains(segments[6]))
              .orElse(false)) {
        traffic.add(message);
      }
    }
    return traffic;
  }

  @Test
  void processesEveryMessageAt500PerSecondFor10Minutes() throws Exception {
    List<RecordedMessage> traffic = acceptedTraffic();
    assertTrue(traffic.size() > 100, "usable messages: " + traffic.size());
    try (Mosquitto broker = new Mosquitto()) {
      broker.start();
      MqttSubscriber subscriber =
          new MqttSubscriber(new MessageProcessor(new TwinState()), broker.url());
      try {
        subscriber.start();
        await(Duration.ofSeconds(20), "the subscription", subscriber::isListening);

        double seconds = publish(broker.url(), traffic);

        await(Duration.ofSeconds(30), "the last messages", () -> subscriber.counts().total() >= MESSAGES);
        Thread.sleep(1000);
        System.out.println("Published " + MESSAGES + " messages in " + seconds + " s; " + subscriber.counts());
        assertEquals(new MqttSubscriber.Counts(MESSAGES, 0), subscriber.counts());
        assertTrue(seconds >= 599 && seconds < 605, "publishing took " + seconds + " s");
      } finally {
        subscriber.stop();
      }
    }
  }

  /** Publishes at a steady rate and returns the seconds until the broker acknowledged everything. */
  private static double publish(String url, List<RecordedMessage> traffic)
      throws MqttException, InterruptedException {
    MqttAsyncClient publisher = new MqttAsyncClient(url, "test-load", new MemoryPersistence());
    MqttConnectOptions options = new MqttConnectOptions();
    options.setMaxInflight(1000);
    publisher.connect(options).waitForCompletion();
    ReplayClock clock = ReplayClock.system();
    long start = clock.nanoTime();
    for (int i = 0; i < MESSAGES; i++) {
      clock.sleepUntil(start + i * 1_000_000_000L / PER_SECOND);
      RecordedMessage message = traffic.get(i % traffic.size());
      publisher.publish(message.topic(), message.payload().getBytes(StandardCharsets.UTF_8), 1, false);
      if (i % 30_000 == 0) {
        System.out.println("published " + i);
      }
    }
    while (publisher.getPendingDeliveryTokens().length > 0) {
      Thread.sleep(10);
    }
    double seconds = (clock.nanoTime() - start) / 1e9;
    publisher.disconnect().waitForCompletion();
    publisher.close();
    return seconds;
  }
}
