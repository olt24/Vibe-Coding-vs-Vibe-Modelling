package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

import ftdt.ingest.MessageProcessor;
import ftdt.replay.PahoSink;
import ftdt.replay.ReplayMessage;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

/** Subscriber against a real Mosquitto broker in Docker; skipped when Docker is not available. */
class MqttSubscriberBrokerTest {

  private static final String EXEC = "PLC/Island 1/HighBay/HighBay01/measurements/internal/isExecuting";

  private MosquittoBroker broker;
  private MqttSubscriber subscriber;
  private PahoSink publisher;
  private MessageProcessor processor;

  @BeforeEach
  void setUp() {
    assumeTrue(MosquittoBroker.dockerAvailable(), "Docker is not available");
    broker = new MosquittoBroker();
    processor = new MessageProcessor();
  }

  @AfterEach
  void tearDown() {
    if (subscriber != null) {
      subscriber.stop();
    }
    if (publisher != null) {
      publisher.close();
    }
    if (broker != null) {
      broker.close();
    }
  }

  private static ReplayMessage msg(String topic, String payload, boolean retain) {
    return new ReplayMessage(topic, payload, retain, 0);
  }

  private static ReplayMessage exec(boolean value) {
    return msg(EXEC, "{\"value\": " + value + ", \"timestamp\": \"2025-05-12T11:59:13Z\"}", false);
  }

  private void startSubscriberAndPublisher() throws Exception {
    broker.start();
    subscriber = new MqttSubscriber(processor, broker.url());
    subscriber.start();
    MosquittoBroker.await("subscriber connected", 30_000, subscriber::isConnected);
    // give the asynchronous subscription time to reach the broker
    Thread.sleep(500);
    publisher = new PahoSink(broker.url());
    publisher.connectWithRetry();
  }

  @Test
  void receivesMessagesInOrder() throws Exception {
    startSubscriberAndPublisher();
    for (int i = 0; i < 200; i++) {
      publisher.publish(exec(i % 2 == 0));
    }
    MosquittoBroker.await("200 messages", 30_000, () -> subscriber.stats().total() >= 200);
    assertEquals(200, subscriber.stats().processed());
    assertEquals(0, subscriber.stats().ignored());
    // alternating values: 200 transitions only if the order was kept and nothing was lost
    assertEquals(200, processor.state().stateTransitions("HighBay01"));
  }

  @Test
  void badMessageBetweenValidOnesDoesNotMatter() throws Exception {
    startSubscriberAndPublisher();
    publisher.publish(exec(true));
    publisher.publish(msg("PLC/Island 1/short", "{{ not json", false));
    publisher.publish(exec(false));
    MosquittoBroker.await("3 messages", 30_000, () -> subscriber.stats().total() >= 3);
    assertEquals(2, subscriber.stats().processed());
    assertEquals(1, subscriber.stats().ignored());
    assertEquals(2, processor.state().stateTransitions("HighBay01"));
  }

  @Test
  void reconnectsAfterBrokerRestart() throws Exception {
    startSubscriberAndPublisher();
    publisher.publish(exec(true));
    MosquittoBroker.await("first message", 30_000, () -> subscriber.stats().total() >= 1);

    publisher.close();
    publisher = null;
    broker.pause();
    MosquittoBroker.await("connection loss noticed", 30_000, () -> !subscriber.isConnected());
    broker.resume();
    MosquittoBroker.await("reconnected", 60_000, subscriber::isConnected);
    Thread.sleep(500);

    publisher = new PahoSink(broker.url());
    publisher.connectWithRetry();
    publisher.publish(exec(false));
    MosquittoBroker.await("message after restart", 30_000, () -> subscriber.stats().total() >= 2);
    assertEquals(2, subscriber.stats().processed());
  }

  @Test
  void startsWithoutBrokerAndConnectsWhenItAppears() throws Exception {
    subscriber = new MqttSubscriber(processor, broker.url());
    subscriber.start(); // the broker is not running: start returns at once, the thread retries
    Thread.sleep(1500);
    assertFalse(subscriber.isConnected());

    broker.start();
    MosquittoBroker.await("connected once the broker is up", 60_000, subscriber::isConnected);
    Thread.sleep(500);
    publisher = new PahoSink(broker.url());
    publisher.connectWithRetry();
    publisher.publish(exec(true));
    MosquittoBroker.await("message", 30_000, () -> subscriber.stats().total() >= 1);
    assertEquals(1, subscriber.stats().processed());
  }

  @Test
  void retainFlagIsKeptByTheReplayPublisher() throws Exception {
    broker.start();
    publisher = new PahoSink(broker.url());
    publisher.connectWithRetry();
    publisher.publish(msg("PLC/test/retained", "{\"value\": 1}", true));
    publisher.publish(msg("PLC/test/plain", "{\"value\": 2}", false));

    final List<String> retainedTopics = new CopyOnWriteArrayList<>();
    final List<String> liveTopics = new CopyOnWriteArrayList<>();
    MqttClient late = new MqttClient(broker.url(), "retain-check", new MemoryPersistence());
    try {
      late.connect();
      late.subscribe("PLC/test/#", 1, (topic, message) -> {
        if (message.isRetained()) {
          retainedTopics.add(topic);
        } else {
          liveTopics.add(topic);
        }
      });
      Thread.sleep(1500);
    } finally {
      late.disconnect();
      late.close();
    }
    assertTrue(retainedTopics.contains("PLC/test/retained"), retainedTopics.toString());
    assertFalse(retainedTopics.contains("PLC/test/plain"));
    assertFalse(liveTopics.contains("PLC/test/plain"), "a non-retained message is not stored");
  }
}
