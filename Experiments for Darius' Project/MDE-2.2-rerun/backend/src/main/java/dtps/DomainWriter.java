/* (c) https://github.com/MontiCore/monticore */

package dtps;

import java.time.Duration;
import java.util.List;
import java.util.Queue;
import java.util.concurrent.ConcurrentLinkedQueue;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.locks.ReentrantLock;
import java.util.function.Supplier;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * The one way to change domain objects outside a command: tasks run one at a time on a single
 * thread. Command implementations that change domain objects run inside {@link #locked}, which
 * holds the same lock.
 */
@jsweet.lang.Erased
public final class DomainWriter implements AutoCloseable {

  private static final Logger LOG = Logger.getLogger(DomainWriter.class.getName());
  private static final ReentrantLock LOCK = new ReentrantLock();

  /** Null in the immediate and the manual variant. */
  private final ScheduledExecutorService executor;
  /** In the manual variant the waiting and the periodic tasks, otherwise null. */
  private Queue<Runnable> waiting;
  private List<Runnable> periodic;

  private DomainWriter(ScheduledExecutorService executor) {
    this.executor = executor;
  }

  public static DomainWriter threaded() {
    return new DomainWriter(Executors.newSingleThreadScheduledExecutor(task -> {
      Thread thread = new Thread(task, "dtps-domain-writer");
      thread.setDaemon(true);
      return thread;
    }));
  }

  /** Runs tasks at once on the calling thread and starts no periodic task; for tests. */
  public static DomainWriter immediate() {
    return new DomainWriter(null);
  }

  /**
   * Runs nothing by itself: {@link #runPending()} runs the submitted and the periodic tasks on the
   * calling thread. For tests that submit tasks from other threads, as the mock domain belongs to
   * the thread of the test.
   */
  public static DomainWriter manual() {
    DomainWriter writer = new DomainWriter(null);
    writer.waiting = new ConcurrentLinkedQueue<>();
    writer.periodic = new CopyOnWriteArrayList<>();
    return writer;
  }

  /** In the manual variant: runs the waiting tasks, then each periodic task once. */
  public void runPending() {
    for (Runnable task = waiting.poll(); task != null; task = waiting.poll()) {
      guarded(task);
    }
    periodic.forEach(DomainWriter::guarded);
  }

  /** Runs a task after all tasks submitted before it. */
  public void execute(Runnable task) {
    if (waiting != null) {
      waiting.add(task);
    } else if (executor == null) {
      guarded(task);
    } else {
      executor.execute(() -> guarded(task));
    }
  }

  /** Runs a task again and again with the given pause between two runs. */
  public void every(Duration pause, Runnable task) {
    if (periodic != null) {
      periodic.add(task);
    } else if (executor != null) {
      executor.scheduleWithFixedDelay(() -> guarded(task), pause.toNanos(), pause.toNanos(), TimeUnit.NANOSECONDS);
    }
  }

  /** Runs an action on the calling thread while no writer task runs. */
  public static <T> T locked(Supplier<T> action) {
    LOCK.lock();
    try {
      return action.get();
    } finally {
      LOCK.unlock();
    }
  }

  private static void guarded(Runnable task) {
    LOCK.lock();
    try {
      task.run();
    } catch (Throwable t) {
      // a failed write must not end the periodic tasks
      LOG.log(Level.SEVERE, "Writing domain objects failed", t);
    } finally {
      LOCK.unlock();
    }
  }

  @Override
  public void close() {
    if (executor != null) {
      executor.shutdownNow();
    }
  }
}
