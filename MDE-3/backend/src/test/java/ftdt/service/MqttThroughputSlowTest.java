package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assumptions.assumeTrue;

import ftdt.ingest.MessageProcessor;
import ftdt.replay.PahoSink;
import ftdt.replay.ReplayClock;
import ftdt.replay.ReplayMessage;
import ftdt.replay.ReplayRunner;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Tag;
import org.junit.jupiter.api.Test;

/**
 * PER-1: 300,000 messages at 500 per second for 10 minutes are all processed. Slow: runs only
 * with {@code -PincludeSlow=true}. One machine alternates {@code isExecuting} true and false, so
 * the number of {@code state} transitions equals the number of messages only if every message
 * was applied, none was lost and the order was kept.
 */
@Tag("slow")
class MqttThroughputSlowTest {

  private static final int MESSAGES = 300_000;
  private static final double RATE_PER_SECOND = 500.0;
  private static final String TOPIC =
      "PLC/Island 1/HighBay/HighBay01/measurements/internal/isExecuting";

  @Test
  void processesTenMinutesAtFiveHundredMessagesPerSecond() throws Exception {
    assumeTrue(MosquittoBroker.dockerAvailable(), "Docker is not available");
    List<ReplayMessage> messages = new ArrayList<>(MESSAGES);
    for (int i = 0; i < MESSAGES; i++) {
      String value = i % 2 == 0 ? "true" : "false";
      messages.add(new ReplayMessage(TOPIC, "{\"value\": " + value + "}", false,
          1.0 / RATE_PER_SECOND));
    }

    try (MosquittoBroker broker = new MosquittoBroker()) {
      broker.start();
      MessageProcessor processor = new MessageProcessor();
      MqttSubscriber subscriber = new MqttSubscriber(processor, broker.url());
      subscriber.start();
      try (PahoSink sink = new PahoSink(broker.url())) {
        MosquittoBroker.await("subscriber connected", 30_000, subscriber::isConnected);
        Thread.sleep(500);
        sink.connectWithRetry();

        long start = System.nanoTime();
        new ReplayRunner(messages, sink, ReplayClock.SYSTEM, 1, pass -> { }).run();
        double seconds = (System.nanoTime() - start) / 1e9;
        System.out.println("Sent " + MESSAGES + " messages in " + seconds + " s");

        MosquittoBroker.await("all messages processed", 120_000,
            () -> subscriber.stats().total() >= MESSAGES);
        System.out.println(subscriber.stats().line());
      } finally {
        subscriber.stop();
      }

      assertEquals(MESSAGES, subscriber.stats().processed());
      assertEquals(0, subscriber.stats().ignored());
      assertEquals(MESSAGES, processor.state().stateTransitions("HighBay01"));
    }
  }
}
