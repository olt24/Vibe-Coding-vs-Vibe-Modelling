/* (c) https://github.com/MontiCore/monticore */

package dtps;

import java.util.concurrent.Executor;
import java.util.concurrent.Executors;
import java.util.concurrent.RejectedExecutionException;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Makes all changes to domain objects outside commands, one task at a time and in the order
 * they were submitted. Every task holds {@link #LOCK}; a command's {@code doAction} that
 * changes the domain must hold it too.
 */
@jsweet.lang.Erased
public final class DomainWriter implements AutoCloseable {

  public static final Object LOCK = new Object();

  private static final Logger LOG = Logger.getLogger(DomainWriter.class.getName());
  private static final long CLOSE_TIMEOUT_MS = 2000;

  private final Executor executor;
  /** Null when another executor was given. */
  private final ScheduledExecutorService scheduler;

  /** A writer with its own thread {@code domain-writer}. */
  public DomainWriter() {
    scheduler = Executors.newSingleThreadScheduledExecutor(task -> {
      Thread thread = new Thread(task, "domain-writer");
      thread.setDaemon(true);
      return thread;
    });
    executor = scheduler;
  }

  /**
   * A writer on a given executor, which must run one task at a time in order. Tests pass
   * {@code Runnable::run}, because MontiGem's managers are static and depend on the context
   * that the test has activated.
   */
  public DomainWriter(Executor executor) {
    this.executor = executor;
    this.scheduler = null;
  }

  /** Queues a task. After {@link #close()} tasks are dropped. */
  public void submit(Runnable task) {
    try {
      executor.execute(guarded(task));
    } catch (RejectedExecutionException e) {
      LOG.fine("Dropped a domain write after closing");
    }
  }

  /** Runs a task repeatedly on the writer's own thread, first after one period. */
  public void schedule(Runnable task, long periodMs) {
    if (scheduler == null) {
      throw new IllegalStateException("a writer on a given executor cannot schedule");
    }
    scheduler.scheduleAtFixedRate(guarded(task), periodMs, periodMs, TimeUnit.MILLISECONDS);
  }

  /** A failing task is logged; it must stop neither later tasks nor its own repetition. */
  private static Runnable guarded(Runnable task) {
    return () -> {
      synchronized (LOCK) {
        try {
          task.run();
        } catch (Throwable e) {
          LOG.log(Level.SEVERE, "A domain write failed", e);
        }
      }
    };
  }

  @Override
  public void close() {
    if (scheduler != null) {
      scheduler.shutdownNow();
      try {
        scheduler.awaitTermination(CLOSE_TIMEOUT_MS, TimeUnit.MILLISECONDS);
      } catch (InterruptedException e) {
        Thread.currentThread().interrupt();
      }
    }
  }
}
