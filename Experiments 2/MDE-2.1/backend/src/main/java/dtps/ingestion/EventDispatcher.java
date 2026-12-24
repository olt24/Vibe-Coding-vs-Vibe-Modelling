/* (c) https://github.com/MontiCore/monticore */

package dtps.ingestion;

import java.util.concurrent.BlockingQueue;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.function.Consumer;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Hands events, in the order they are offered, to one consumer on one thread. The queue has
 * no limit: a slow consumer neither loses events nor holds up the thread that offers them.
 */
@jsweet.lang.Erased
public final class EventDispatcher implements AutoCloseable {

  private static final Logger LOG = Logger.getLogger(EventDispatcher.class.getName());
  private static final long CLOSE_TIMEOUT_MS = 2000;

  private final BlockingQueue<SignalEvent> queue = new LinkedBlockingQueue<>();
  private final Consumer<SignalEvent> consumer;
  private final Thread thread;
  private volatile boolean closed;

  public EventDispatcher(Consumer<SignalEvent> consumer) {
    this.consumer = consumer;
    thread = new Thread(this::run, "line-ingestion");
    thread.setDaemon(true);
    thread.start();
  }

  public void offer(SignalEvent event) {
    queue.add(event);
  }

  /** Events waiting for the consumer, not counting the one being consumed. */
  public int queueLength() {
    return queue.size();
  }

  /** Stops the consumer thread; events still waiting are dropped. */
  @Override
  public void close() {
    closed = true;
    thread.interrupt();
    try {
      thread.join(CLOSE_TIMEOUT_MS);
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
    }
  }

  private void run() {
    while (!closed) {
      SignalEvent event;
      try {
        event = queue.take();
      } catch (InterruptedException e) {
        continue; // only close() ends the loop
      }
      try {
        consumer.accept(event);
      } catch (Throwable e) {
        // one event must never stop the processing of later ones (REL-1)
        LOG.log(Level.SEVERE, "Could not process an event of signal " + LogText.of(event.signal()), e);
      }
    }
  }
}
