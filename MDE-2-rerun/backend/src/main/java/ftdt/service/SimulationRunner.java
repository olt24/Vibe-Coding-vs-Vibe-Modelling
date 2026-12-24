package ftdt.service;

import ftdt.sim.RunController;
import jakarta.annotation.PreDestroy;
import jsweet.lang.Erased;
import org.springframework.boot.context.event.ApplicationReadyEvent;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Drives the active run every 50 ms on a thread of its own: storing the results of a long run takes a
 * while, which must not hold up the live twins.
 */
@Erased
@Component
public class SimulationRunner {

  static final long TICK_MS = 50;

  private static final Logger LOG = Logger.getLogger(SimulationRunner.class.getName());

  private ScheduledExecutorService executor;

  /** Releases a run that an earlier backend left active, then begins to tick. */
  @EventListener(ApplicationReadyEvent.class)
  public synchronized void start() {
    try {
      RunController.shared().recover();
    } catch (RuntimeException e) {
      LOG.log(Level.SEVERE, "Could not check for an interrupted run", e);
    }
    executor = Executors.newSingleThreadScheduledExecutor(task -> {
      Thread thread = new Thread(task, "simulation-runner");
      thread.setDaemon(true);
      return thread;
    });
    executor.scheduleAtFixedRate(this::tick, TICK_MS, TICK_MS, TimeUnit.MILLISECONDS);
  }

  private void tick() {
    try {
      RunController.shared().tick();
    } catch (Throwable e) {
      // an exception would silently end the schedule
      LOG.log(Level.SEVERE, "Simulating the active run failed", e);
    }
  }

  /** Stops ticking and stores the results of an active run. */
  @PreDestroy
  public synchronized void stop() {
    if (executor == null) {
      return;
    }
    executor.shutdown();
    try {
      if (!executor.awaitTermination(10, TimeUnit.SECONDS)) {
        LOG.warning("The simulation runner is still busy");
      }
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
    }
    executor = null;
    try {
      RunController.shared().shutdown();
    } catch (RuntimeException e) {
      LOG.log(Level.SEVERE, "Could not end the active run", e);
    }
  }
}
