/* (c) https://github.com/MontiCore/monticore */

package dtps.mqtt;

import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.function.Consumer;
import java.util.logging.Level;
import java.util.logging.Logger;

/** Hands events in submission order to one consumer thread through an unbounded queue. */
@jsweet.lang.Erased
public final class EventDispatcher implements AutoCloseable {

  private static final Logger LOG = Logger.getLogger(EventDispatcher.class.getName());

  private final BlockingQueue<SignalEvent> queue = new LinkedBlockingQueue<>();
  private final Consumer<SignalEvent> consumer;
  private final Thread thread;
  private volatile boolean closed;

  public EventDispatcher(Consumer<SignalEvent> consumer) {
    this.consumer = consumer;
    this.thread = new Thread(this::run, "dtps-ingestion");
    this.thread.setDaemon(true);
    this.thread.start();
  }

  public void submit(SignalEvent event) {
    queue.add(event);
  }

  /** Number of events waiting for the consumer. */
  public int queueLength() {
    return queue.size();
  }

  private void run() {
    while (!closed) {
      SignalEvent event;
      try {
        event = queue.take();
      } catch (InterruptedException e) {
        continue; // closed, or a stray interrupt left by the consumer
      }
      try {
        consumer.accept(event);
      } catch (Throwable t) {
        // one event must never end the processing of later ones
        LOG.log(Level.SEVERE, "Processing failed for " + event.signal() + " of " + event.machineTopic(), t);
      }
    }
  }

  @Override
  public void close() {
    closed = true;
    thread.interrupt();
  }
}
