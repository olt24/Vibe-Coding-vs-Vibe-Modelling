package dtps.ingest;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.Set;
import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.function.Consumer;

/**
 * Turns raw messages into signal events. Messages wait in an unbounded queue and one thread handles
 * them one after the other, in the order of their arrival.
 */
public final class IngestionPipeline {

  private record RawMessage(String topic, byte[] payload, long arrivalNanos) {
  }

  private static final Logger LOG = LoggerFactory.getLogger(IngestionPipeline.class);

  private final Set<String> machineTopics;
  private final Consumer<SignalEvent> handler;
  private final BlockingQueue<RawMessage> queue = new LinkedBlockingQueue<>();
  private Thread consumer;

  /** @param machineTopics topics of the registered machines */
  public IngestionPipeline(Set<String> machineTopics, Consumer<SignalEvent> handler) {
    this.machineTopics = Set.copyOf(machineTopics);
    this.handler = handler;
  }

  public synchronized void start() {
    if (consumer != null) {
      return;
    }
    consumer = new Thread(this::consume, "line-ingestion");
    consumer.setDaemon(true);
    consumer.start();
  }

  public synchronized void stop() {
    if (consumer == null) {
      return;
    }
    consumer.interrupt();
    try {
      consumer.join(1000);
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
    }
    consumer = null;
  }

  /** Takes over a message that has just arrived. Returns at once. */
  public void enqueue(String topic, byte[] payload) {
    queue.add(new RawMessage(topic, payload, System.nanoTime()));
  }

  public int queueLength() {
    return queue.size();
  }

  private void consume() {
    while (!Thread.currentThread().isInterrupted()) {
      RawMessage message;
      try {
        message = queue.take();
      } catch (InterruptedException e) {
        return;
      }
      try {
        handle(message.topic(), message.payload(), message.arrivalNanos());
      } catch (Throwable e) {
        // no message may stop the processing of later ones
        LOG.error("Could not process the message on '{}'", message.topic(), e);
      }
    }
  }

  /** Handles one message on the calling thread. The consumer thread calls this for each queued message. */
  public void handle(String topic, byte[] payload, long arrivalNanos) {
    TopicParser.MachineSignal signal = TopicParser.parse(topic).orElse(null);
    if (signal == null) {
      LOG.debug("Ignored topic '{}'", topic);
      return;
    }
    if (!machineTopics.contains(signal.machineTopic())) {
      LOG.debug("Ignored message of the unregistered machine '{}'", signal.machineTopic());
      return;
    }
    PayloadReader.Reading reading = PayloadReader.read(signal.signal(), payload);
    if (reading.problem() != null) {
      LOG.warn("Invalid payload on '{}': {}{}", topic, reading.problem(),
          reading.value() == null ? " - message dropped" : " - execution state unreadable");
    }
    if (reading.value() != null) {
      handler.accept(new SignalEvent(signal.machineTopic(), signal.signal(), reading.value(), arrivalNanos));
    }
  }
}
