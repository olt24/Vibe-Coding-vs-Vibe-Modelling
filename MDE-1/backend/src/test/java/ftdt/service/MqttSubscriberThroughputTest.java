/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import java.nio.charset.StandardCharsets;
import java.util.UUID;
import java.util.concurrent.TimeUnit;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.MqttMessage;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.Timeout;
import org.testcontainers.containers.GenericContainer;
import org.testcontainers.utility.DockerImageName;

/**
 * SRS PER-1: at least 500 messages per second for 10 minutes without losing one. 300,000 valid
 * messages are published at 500 per second against absolute time and every one must be
 * processed. For a quick check of the test itself, set FTDT_PER1_MESSAGES and FTDT_PER1_RATE.
 */
@Tag("slow")
class MqttSubscriberThroughputTest {

  private static final String[] TOPICS = {
      "PLC/Island 1/SortingLine/SortingLine01/measurements/input/isExecuting",
      "PLC/Island 1/VacuumGripper/VacuumGripper02/measurements/input/isExecuting",
      "PLC/Island 1/ConveyorBelt/ConveyorBelt01/measurements/input/isExecuting",
      "PLC/Island 1/VacuumGripper/VacuumGripper01/measurements/input/isExecuting",
      "PLC/Island 1/MultiProcessing/MultiProcessing01/measurements/input/isExecuting",
      "PLC/Island 1/HighBay/HighBay01/measurements/input/isExecuting"
  };

  private static int intFromEnvironment(String name, int defaultValue) {
    String value = System.getenv(name);
    return value == null || value.trim().isEmpty() ? defaultValue : Integer.parseInt(value.trim());
  }

  @Test
  @Timeout(value = 25, unit = TimeUnit.MINUTES)
  void sustainedLoadIsProcessedWithoutLoss() throws Exception {
    int messages = intFromEnvironment("FTDT_PER1_MESSAGES", 300_000);
    int rate = intFromEnvironment("FTDT_PER1_RATE", 500);
    long gapNanos = 1_000_000_000L / rate;

    try (GenericContainer<?> broker = new GenericContainer<>(DockerImageName.parse("eclipse-mosquitto:2"))
        .withExposedPorts(1883)
        .withCommand("mosquitto", "-c", "/mosquitto-no-auth.conf")) {
      broker.start();
      String url = "tcp://" + broker.getHost() + ":" + broker.getMappedPort(1883);

      MessageIngest ingest = new MessageIngest();
      MqttSubscriber subscriber = new MqttSubscriber(ingest, url);
      MqttClient publisher = new MqttClient(url, "per1-" + UUID.randomUUID(), new MemoryPersistence());
      try {
        subscriber.start();
        long connectDeadline = System.currentTimeMillis() + 30_000;
        while (!subscriber.isConnected()) {
          assertTrue(System.currentTimeMillis() < connectDeadline, "subscriber did not connect");
          Thread.sleep(100);
        }
        Thread.sleep(1_000); // let the subscription settle before the load starts

        MqttConnectOptions options = new MqttConnectOptions();
        options.setCleanSession(true);
        publisher.connect(options);

        long start = System.nanoTime();
        long nextReport = start + 60_000_000_000L;
        for (int i = 0; i < messages; i++) {
          long due = start + (long) i * gapNanos;
          long wait = due - System.nanoTime();
          if (wait > 1_000_000L) {
            Thread.sleep(wait / 1_000_000L, (int) (wait % 1_000_000L));
          }
          MqttMessage message = new MqttMessage(
              ("{\"value\": " + (i % 2 == 0) + "}").getBytes(StandardCharsets.UTF_8));
          message.setQos(1);
          publisher.publish(TOPICS[i % TOPICS.length], message);
          if (System.nanoTime() > nextReport) {
            nextReport += 60_000_000_000L;
            System.out.println("PER1 " + i + " published, processed "
                + ingest.getProcessor().getProcessed());
          }
        }
        long publishNanos = System.nanoTime() - start;

        long drainDeadline = System.currentTimeMillis() + 60_000;
        while (ingest.getProcessor().getProcessed() < messages
            && System.currentTimeMillis() < drainDeadline) {
          Thread.sleep(100);
        }

        double expectedSeconds = (double) messages / rate;
        System.out.println("PER1 done: " + messages + " messages in " + publishNanos / 1e9
            + " s (expected " + expectedSeconds + " s); " + subscriber.statsLine());

        assertTrue(publishNanos / 1e9 <= expectedSeconds * 1.25,
            "the publisher could not keep up the rate: " + publishNanos / 1e9 + " s");
        assertEquals(messages, ingest.getProcessor().getProcessed());
        assertEquals(0, ingest.getProcessor().getIgnored());
        assertEquals(0, ingest.getProcessor().getErrors());
      } finally {
        try {
          publisher.disconnect();
        } catch (Exception ignored) {
          // best effort during cleanup
        }
        publisher.close();
        subscriber.stop();
      }
    }
  }
}
