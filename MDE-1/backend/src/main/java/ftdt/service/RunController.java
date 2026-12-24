/* (c) https://github.com/MontiCore/monticore */

package ftdt.service;

import ftdt.sim.OverheatingEvent;
import ftdt.sim.RunClock;
import ftdt.sim.RunLimits;
import ftdt.sim.RunParameters;
import ftdt.sim.RunResults;
import ftdt.sim.RunSession;
import ftdt.sim.RunStore;
import ftdt.sim.SharedRandom;
import ftdt.sim.SystemRunClock;
import java.time.LocalDateTime;
import java.util.List;
import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;
import java.util.function.Supplier;
import java.util.logging.Level;
import java.util.logging.Logger;
import jakarta.annotation.PreDestroy;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

/**
 * Starts, paces, stops and stores simulation runs (SRS SIM-1, SIM-3 to SIM-6, SIM-9, MAI-1).
 *
 * <p>A start is validated and rejected without any change if it is invalid or a run is already
 * active; an accepted run is stored at once with its parameters. A daemon thread advances the
 * run every 50 ms of real time and publishes progress about every 250 ms; the run ends when
 * the simulated time reaches T or when it is stopped, and its results are stored with it. One
 * lock guards everything. The controller only uses {@link RunStore} and the status sink, never
 * the live twins (ING-9). A run left running by a crash is not handled here.
 */
@Component
@jsweet.lang.Erased
public class RunController {

  static final long TICK_MILLIS = 50L;
  static final long PUSH_MILLIS = 250L;

  private static final Logger LOG = Logger.getLogger(RunController.class.getName());

  private static volatile RunController instance;

  private final Object lock = new Object();
  private final RunClock clock;
  private final boolean schedule;
  private final RunStatusSink sink;
  private final Supplier<SharedRandom> randoms;

  private RunSession session;
  private long runId;
  private long lastPushMillis;
  private ScheduledExecutorService executor;

  /** The bean used by the application: real clock, own thread, the service singleton. */
  @Autowired
  public RunController() {
    this(new SystemRunClock(), true, new SingletonRunStatusSink(), SharedRandom::fromConfiguration);
    instance = this;
  }

  RunController(RunClock clock, boolean schedule, RunStatusSink sink,
      Supplier<SharedRandom> randoms) {
    this.clock = clock;
    this.schedule = schedule;
    this.sink = sink;
    this.randoms = randoms;
  }

  /** The controller of the application, for the commands; null if none was created. */
  public static RunController getInstance() {
    return instance;
  }

  public boolean isActive() {
    synchronized (lock) {
      return session != null;
    }
  }

  // --- start ----------------------------------------------------------------------------------

  /**
   * Starts a run.
   *
   * @return null if the run was started, otherwise the reason it was rejected (which is also
   *     written to the status message); a rejection changes nothing else
   */
  public String start(int days, int hours, int minutes, int speedMultiplier,
      double packageGenerationInterval, List<Double> machinePowerMultipliers) {
    synchronized (lock) {
      if (session != null) {
        return reject("A run is already active");
      }
      String problem = RunLimits.validate(days, hours, minutes, speedMultiplier,
          packageGenerationInterval, machinePowerMultipliers);
      if (problem != null) {
        return reject(problem);
      }
      RunParameters parameters = new RunParameters(days, hours, minutes, speedMultiplier,
          packageGenerationInterval, machinePowerMultipliers);
      long id;
      try {
        id = RunStore.createRun(parameters, LocalDateTime.now());
      } catch (RuntimeException e) {
        LOG.log(Level.SEVERE, "The run could not be stored; it is not started", e);
        return reject("The run could not be stored: " + e.getMessage());
      }
      runId = id;
      session = new RunSession(parameters, clock, randoms.get());
      sink.clearPackages();
      sink.resetTwins();
      sink.runStarted(runId, session.getTotalMinutes() * 60L);
      pushProgress();
      LOG.info("Run " + runId + " started: " + describe(parameters));
      if (schedule) {
        executor = Executors.newSingleThreadScheduledExecutor(task -> {
          Thread thread = new Thread(task, "ftdt-run");
          thread.setDaemon(true);
          return thread;
        });
        executor.scheduleAtFixedRate(this::scheduledTick, TICK_MILLIS, TICK_MILLIS,
            TimeUnit.MILLISECONDS);
      }
      return null;
    }
  }

  private String reject(String reason) {
    LOG.info("Run request rejected: " + reason);
    sink.setStatusMessage(reason);
    return reason;
  }

  private static String describe(RunParameters p) {
    return "days=" + p.getSimulationDays() + " hours=" + p.getSimulationHours() + " minutes="
        + p.getSimulationMinutes() + " speedMultiplier=" + p.getSpeedMultiplier()
        + " packageGenerationInterval=" + p.getPackageGenerationInterval()
        + " machinePowerMultipliers=" + p.getMachinePowerMultipliers();
  }

  // --- running --------------------------------------------------------------------------------

  /** The body of the runner thread: nothing may escape, one failure must not stop the schedule. */
  private void scheduledTick() {
    try {
      tick();
    } catch (RuntimeException e) {
      LOG.log(Level.SEVERE, "Advancing the run failed; the run is ended", e);
      try {
        synchronized (lock) {
          if (session != null) {
            end("failed");
          }
        }
      } catch (RuntimeException second) {
        LOG.log(Level.SEVERE, "Ending the failed run failed as well", second);
      }
    }
  }

  /** Advances the active run to the simulated time of now; ends it when T is reached. */
  void tick() {
    synchronized (lock) {
      if (session == null) {
        return;
      }
      boolean reachedEnd = session.tick();
      logOverheating();
      if (reachedEnd) {
        end("completed");
      } else if (clock.nowMillis() - lastPushMillis >= PUSH_MILLIS) {
        pushProgress();
      }
    }
  }

  private void logOverheating() {
    for (OverheatingEvent event : session.newOverheatingEvents()) {
      LOG.info("Run " + runId + ": " + event.getMachineName() + " overheated at simulated "
          + event.getTimeMs() / 1000.0 + " s");
    }
  }

  private void pushProgress() {
    sink.progress(session.progress());
    sink.packages(session.packageSnapshots());
    sink.twins(session.twinSnapshots());
    lastPushMillis = clock.nowMillis();
  }

  // --- stop and end ---------------------------------------------------------------------------

  /**
   * Stops the active run at once: it ends at the simulated time reached now and its results are
   * stored for that time, with T unchanged.
   *
   * @return true if a run was stopped, false if none was active
   */
  public boolean stop() {
    synchronized (lock) {
      if (session == null) {
        sink.setStatusMessage("No run is active");
        return false;
      }
      end("stopped");
      return true;
    }
  }

  /** Ends the active run for the given reason; the caller holds the lock. */
  private void end(String reason) {
    RunSession ended = session;
    long id = runId;
    if ("stopped".equals(reason)) {
      ended.stopNow();
    } else {
      ended.finish();
    }
    logOverheating();
    RunResults results = ended.results();
    try {
      RunStore.finishRun(id, results.toOutcome(), LocalDateTime.now(), ended.getRealDurationMs());
    } catch (RuntimeException e) {
      LOG.log(Level.WARNING, "The results of run " + id + " could not be stored", e);
    }
    session = null;
    if (executor != null) {
      executor.shutdown();
      executor = null;
    }
    LOG.info("Run " + id + " ended (" + reason + "), generated " + results.getGeneratedPackages()
        + " packages");
    try {
      sink.progress(ended.progress());
      sink.packages(ended.packageSnapshots());
      sink.twins(ended.twinSnapshots());
    } finally {
      sink.runEnded(id);
    }
  }

  /** On shutdown a running run is stopped and stored, and the runner thread is ended. */
  @PreDestroy
  public void shutdown() {
    synchronized (lock) {
      if (session != null) {
        try {
          end("stopped");
        } catch (RuntimeException e) {
          LOG.log(Level.WARNING, "Stopping the run at shutdown failed", e);
        }
      }
      if (executor != null) {
        executor.shutdownNow();
        executor = null;
      }
      if (instance == this) {
        instance = null;
      }
    }
  }
}
