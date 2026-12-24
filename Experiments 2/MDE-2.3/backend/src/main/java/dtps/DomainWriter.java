package dtps;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.concurrent.Executor;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

/**
 * The one thread on which the backend changes domain objects outside commands. Every task holds
 * {@link #LOCK}; commands that change domain objects take the same lock.
 */
public final class DomainWriter implements Executor, AutoCloseable {

  public static final Object LOCK = new Object();

  private static final Logger LOG = LoggerFactory.getLogger(DomainWriter.class);

  private final ScheduledExecutorService thread = Executors.newSingleThreadScheduledExecutor(task -> {
    Thread worker = new Thread(task, "domain-writer");
    worker.setDaemon(true);
    return worker;
  });

  @Override
  public void execute(Runnable task) {
    thread.execute(guarded(task));
  }

  /** Runs the task again and again, with the given pause after each run. */
  public void repeat(long pauseMillis, Runnable task) {
    thread.scheduleWithFixedDelay(guarded(task), pauseMillis, pauseMillis, TimeUnit.MILLISECONDS);
  }

  @Override
  public void close() {
    thread.shutdown();
    try {
      if (!thread.awaitTermination(2, TimeUnit.SECONDS)) {
        thread.shutdownNow();
      }
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
    }
  }

  private static Runnable guarded(Runnable task) {
    return () -> {
      synchronized (LOCK) {
        try {
          task.run();
        } catch (Throwable e) {
          // an escaping failure would end a repeated task for good
          LOG.error("Changing domain data failed", e);
        }
      }
    };
  }
}
