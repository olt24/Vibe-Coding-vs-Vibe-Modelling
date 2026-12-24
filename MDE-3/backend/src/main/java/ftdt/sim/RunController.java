package ftdt.sim;

import java.time.LocalDateTime;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Starts, paces, stops and ends the single simulation run (SRS SIM-3 to SIM-6). Plain Java: the
 * clock and the status sink are injected, a ticker calls {@link #tick()} every 50 ms. All public
 * methods are synchronized, so commands and the ticker never interleave. Live twins are never
 * touched (ING-9).
 */
@jsweet.lang.Erased
public final class RunController {

  private static final Logger LOG = Logger.getLogger(RunController.class.getName());

  /** Minimum real time between two status updates while a run is active. */
  static final long PROGRESS_MILLIS = 250L;

  private static RunController instance;

  private final Clock clock;
  private final RunStatusSink sink;
  private final RunPersistence persistence;
  private final PackageMirror mirror;
  private final TwinMirror twinMirror;
  private final RunStatus status = new RunStatus();

  // the active run, if any
  private SimulationEngine engine;
  private RunParameters parameters;
  private long runId;
  private long startRealMs;
  private long totalMs;
  private long lastProgressRealMs;
  private int loggedEvents;

  public RunController(Clock clock, RunStatusSink sink) {
    this(clock, sink, RunPersistence.STORE);
  }

  public RunController(Clock clock, RunStatusSink sink, RunPersistence persistence) {
    this(clock, sink, persistence, NO_MIRROR);
  }

  public RunController(Clock clock, RunStatusSink sink, RunPersistence persistence,
      PackageMirror mirror) {
    this(clock, sink, persistence, mirror, NO_TWIN_MIRROR);
  }

  public RunController(Clock clock, RunStatusSink sink, RunPersistence persistence,
      PackageMirror mirror, TwinMirror twinMirror) {
    this.clock = clock;
    this.sink = sink;
    this.persistence = persistence;
    this.mirror = mirror;
    this.twinMirror = twinMirror;
  }

  /** The twin mirror of controllers that do not mirror simulated twins. */
  private static final TwinMirror NO_TWIN_MIRROR = new TwinMirror() {
    @Override
    public void reset() {
    }

    @Override
    public void sync(TwinSource source, long nowRealMs) {
    }
  };

  /** The mirror of controllers that do not track packages. */
  private static final PackageMirror NO_MIRROR = new PackageMirror() {
    @Override
    public void clear() {
    }

    @Override
    public void sync(SimulationEngine engine) {
    }
  };

  /** The controller used by the commands and the ticker. */
  public static synchronized RunController instance() {
    if (instance == null) {
      instance = new RunController(Clock.SYSTEM, new ServiceStatusSink(), RunPersistence.STORE,
          new SimPackageMirror(), new SimulatedTwinMirror());
    }
    return instance;
  }

  public synchronized boolean isActive() {
    return engine != null;
  }

  /** A copy of the current status. */
  public synchronized RunStatus status() {
    return status.copy();
  }

  // ------------------------------------------------------------------ start

  /**
   * @return true if the run was started; false if it was rejected (the reason is the status
   *     message and nothing else changed)
   */
  public synchronized boolean start(RunParameters p) {
    if (engine != null) {
      reject("A run is already active.");
      return false;
    }
    String problem = RunRequest.validate(p);
    if (problem != null) {
      reject(problem);
      return false;
    }
    long now = clock.nowMs();
    long id;
    try {
      id = persistence.create(p, LocalDateTime.now());
    } catch (RuntimeException ex) {
      LOG.log(Level.SEVERE, "Storing the new run failed", ex);
      reject("The run could not be stored; no run was started.");
      return false;
    }
    totalMs = p.totalMinutes() * 60_000L;
    engine = new SimulationEngine(totalMs, p.packageGenerationInterval(),
        p.machinePowerMultipliers(), SharedRandom.fromEnvironment());
    parameters = p;
    runId = id;
    startRealMs = now;
    lastProgressRealMs = now;
    loggedEvents = 0;

    status.runActive = true;
    status.activeRunId = id;
    status.statusMessage = "";
    status.totalSimSeconds = totalMs / 1000;
    LOG.info("Run " + id + " started: " + p.totalMinutes() + " min, speed " + p.speedMultiplier()
        + ", interval g " + p.packageGenerationInterval() + " min, multipliers "
        + p.machinePowerMultipliers());
    mirrorClear();
    twinReset();
    mirrorSync();
    twinSync();
    refreshStatistics();
    sink.publish(status.copy());
    return true;
  }

  private void reject(String reason) {
    LOG.info("Run start rejected: " + reason);
    status.statusMessage = reason;
    sink.publish(status.copy());
  }

  // ------------------------------------------------------------------ pacing

  /** Simulated time (ms) the run should have reached at the given real time. */
  static long pacedTargetMs(long elapsedRealMs, int speed, long totalMs) {
    return Math.min(Math.max(elapsedRealMs, 0) * speed, totalMs);
  }

  /** Advances the active run to the paced time, reports progress and ends it at T. */
  public synchronized void tick() {
    if (engine == null) {
      return;
    }
    long now = clock.nowMs();
    long target = pacedTargetMs(now - startRealMs, parameters.speedMultiplier(), totalMs);
    engine.advanceTo(target);
    logNewOverheatingEvents();
    if (target >= totalMs) {
      end("completed", now);
      return;
    }
    if (now - lastProgressRealMs >= PROGRESS_MILLIS) {
      lastProgressRealMs = now;
      mirrorSync();
      twinSync();
      refreshStatistics();
      sink.publish(status.copy());
    }
  }

  // ------------------------------------------------------------------ stop and end

  /** Ends the active run at the simulated time reached; does nothing if no run is active. */
  public synchronized void stop() {
    if (engine == null) {
      return;
    }
    long now = clock.nowMs();
    engine.advanceTo(pacedTargetMs(now - startRealMs, parameters.speedMultiplier(), totalMs));
    logNewOverheatingEvents();
    end("stopped", now);
  }

  private void end(String reason, long nowReal) {
    long id = runId;
    SimulationEngine e = engine;
    e.finish();
    long realDuration = nowReal - startRealMs;
    try {
      persistence.finish(id, RunResults.of(e).toStoredValues(), LocalDateTime.now(), realDuration);
    } catch (RuntimeException ex) {
      LOG.log(Level.SEVERE, "Storing the results of run " + id + " failed", ex);
    }
    mirrorSync();
    twinSync();
    refreshStatistics();
    status.runActive = false;
    status.activeRunId = 0;
    status.lastEndedRunId = id;
    engine = null;
    parameters = null;
    LOG.info("Run " + id + " ended (" + reason + "): " + e.generatedPackages()
        + " packages generated, " + e.completedPackages() + " completed");
    sink.publish(status.copy());
  }

  /**
   * Called at backend start-up: shows no active run even if one was active when the backend last
   * stopped. Stored runs are not touched (SIM-9).
   */
  public synchronized void reset() {
    engine = null;
    parameters = null;
    status.runActive = false;
    status.activeRunId = 0;
    status.statusMessage = "";
    mirrorClear();
    twinReset();
    sink.invalidate();
    sink.publish(status.copy());
    LOG.info("Run control reset: no active run");
  }

  // ------------------------------------------------------------------ helpers

  /** Mirrors the packages of the engine; a failure is logged and never stops the run. */
  private void mirrorSync() {
    if (engine == null) {
      return;
    }
    try {
      mirror.sync(engine);
    } catch (RuntimeException ex) {
      LOG.log(Level.WARNING, "Mirroring the packages of run " + runId + " failed", ex);
    }
  }

  /** Brings the simulated twins and their samples up to date; a failure is logged only. */
  private void twinSync() {
    if (engine == null) {
      return;
    }
    try {
      twinMirror.sync(engine, clock.nowMs());
    } catch (RuntimeException ex) {
      LOG.log(Level.WARNING, "Mirroring the simulated twins of run " + runId + " failed", ex);
    }
  }

  private void twinReset() {
    try {
      twinMirror.reset();
    } catch (RuntimeException ex) {
      LOG.log(Level.WARNING, "Resetting the simulated twins failed", ex);
    }
  }

  private void mirrorClear() {
    try {
      mirror.clear();
    } catch (RuntimeException ex) {
      LOG.log(Level.WARNING, "Removing the mirrored packages failed", ex);
    }
  }

  private void logNewOverheatingEvents() {
    java.util.List<OverheatingEvent> events = engine.overheatingEvents();
    while (loggedEvents < events.size()) {
      OverheatingEvent ev = events.get(loggedEvents++);
      LOG.info("Run " + runId + " overheating: " + ev.machineName() + " at simulated "
          + ev.timeMs() + " ms");
    }
  }

  private void refreshStatistics() {
    long creationMs = engine.creationIntervalMs();
    status.elapsedSimSeconds = engine.now() / 1000;
    status.expectedPackages = (int) ((totalMs + creationMs - 1) / creationMs);
    status.generatedPackages = engine.generatedPackages();
    status.completedPackages = engine.completedPackages();
    status.overheatingEvents = engine.overheatingEvents().size();
    status.packagesRed = engine.packagesOfColour(PackageColour.RED);
    status.packagesBlue = engine.packagesOfColour(PackageColour.BLUE);
    status.packagesWhite = engine.packagesOfColour(PackageColour.WHITE);
    status.averageLeadTimeSeconds = engine.averageLeadTimeSeconds();
    status.realThroughput = engine.now() > 0
        ? engine.generatedPackages() / (engine.now() / 3_600_000.0) : 0;
  }
}
