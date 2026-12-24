package ftdt.sim;

import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.SimulationService;
import ftdt.ingest.MachineCatalog;
import jsweet.lang.Erased;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.function.LongSupplier;
import java.util.function.Supplier;
import java.util.logging.Level;
import java.util.logging.Logger;

/**
 * Owns the one active run: checks and starts it (SIM-3), simulates it at s times real time (SIM-5),
 * publishes its progress on the {@code SimulationService} and ends and stores it (SIM-4, SIM-6).
 * Simulated runs have their own machines, so no live twin is ever touched (ING-9).
 *
 * <p>Whoever drives it calls {@link #tick()} often. The commands and that driver share
 * {@link #shared()}; all methods are synchronized, so a command never meets a half-done tick.
 */
@Erased
public final class RunController {

  /** How often the progress of a run is published at least. */
  static final long PUBLISH_INTERVAL_MS = 250;

  static final String ALREADY_ACTIVE = "A run is already active. Stop it before starting another one.";
  static final String NOTHING_TO_STOP = "No run is active.";

  private static final long MINUTES_PER_DAY = 1440;
  private static final long MAX_DURATION_MINUTES = 365 * MINUTES_PER_DAY;
  private static final long MILLIS_PER_MINUTE = 60_000;
  private static final long NANOS_PER_MILLI = 1_000_000;

  private static final Logger LOG = Logger.getLogger(RunController.class.getName());

  private static RunController shared;

  /** The run being simulated. */
  private static final class ActiveRun {
    private final long runId;
    private final int speed;
    private final long startNanos;
    private final SimulationEngine engine;
    private final PackageMirror packages = new PackageMirror();
    private final TwinMirror twins = new TwinMirror();
    private long publishedNanos;
    private int loggedEvents;

    private ActiveRun(long runId, int speed, long startNanos, SimulationEngine engine) {
      this.runId = runId;
      this.speed = speed;
      this.startNanos = startNanos;
      this.engine = engine;
    }
  }

  private final LongSupplier nanos;
  private final Supplier<LocalDateTime> wallClock;
  private final SharedRandom random;
  private ActiveRun active;

  /**
   * @param nanos     a clock that never goes back, in nanoseconds, by which runs are paced
   * @param wallClock the date and time stored with runs
   */
  public RunController(LongSupplier nanos, Supplier<LocalDateTime> wallClock, SharedRandom random) {
    this.nanos = nanos;
    this.wallClock = wallClock;
    this.random = random;
  }

  /** The controller of the application. */
  public static synchronized RunController shared() {
    if (shared == null) {
      shared = new RunController(System::nanoTime, LocalDateTime::now, SharedRandom.shared());
    }
    return shared;
  }

  /** Replaces the controller of the application, for tests; null restores the normal one. */
  public static synchronized void use(RunController controller) {
    shared = controller;
  }

  /** Why the parameters lie outside the ranges of SRS Table 3.2, or empty if they do not. */
  public static Optional<String> rejectionOf(RunParameters p) {
    if (p.simulationDays() < 0 || p.simulationDays() > 365) {
      return Optional.of("simulationDays must be between 0 and 365, not " + p.simulationDays() + ".");
    }
    if (p.simulationHours() < 0 || p.simulationHours() > 23) {
      return Optional.of("simulationHours must be between 0 and 23, not " + p.simulationHours() + ".");
    }
    if (p.simulationMinutes() < 0 || p.simulationMinutes() > 59) {
      return Optional.of("simulationMinutes must be between 0 and 59, not " + p.simulationMinutes() + ".");
    }
    long minutes = durationMinutes(p);
    if (minutes < 1 || minutes > MAX_DURATION_MINUTES) {
      return Optional.of("The simulated duration must be between 1 min and 365 days, not " + minutes + " min.");
    }
    if (p.speedMultiplier() < 1 || p.speedMultiplier() > 500) {
      return Optional.of("speedMultiplier must be between 1 and 500, not " + p.speedMultiplier() + ".");
    }
    if (!oneDecimalWithin(p.packageGenerationInterval(), 1.0, 5.0)) {
      return Optional.of("packageGenerationInterval must be between 1.0 and 5.0 with one decimal, not "
          + p.packageGenerationInterval() + ".");
    }
    List<String> machines = MachineCatalog.machineNames();
    if (p.machinePowerMultipliers() == null || p.machinePowerMultipliers().size() != machines.size()) {
      return Optional.of("machinePowerMultipliers needs one entry per machine.");
    }
    for (int i = 0; i < machines.size(); i++) {
      Double multiplier = p.machinePowerMultipliers().get(i);
      if (multiplier == null || !oneDecimalWithin(multiplier, 0.5, 2.0)) {
        return Optional.of("The multiplier of " + machines.get(i) + " must be between 0.5 and 2.0 with one decimal, not "
            + multiplier + ".");
      }
    }
    return Optional.empty();
  }

  /** Starts a run, or says on the service why not. */
  public synchronized void start(RunParameters requested) {
    SimulationService service = FtdtManager.getSimulationService();
    if (service.isRunActive()) {
      service.setStatusMessage(ALREADY_ACTIVE);
      return;
    }
    Optional<String> rejection = rejectionOf(requested);
    if (rejection.isPresent()) {
      service.setStatusMessage(rejection.get());
      return;
    }
    RunParameters parameters = rounded(requested);
    SimulationEngine engine = new SimulationEngine(durationMinutes(parameters) * MILLIS_PER_MINUTE,
        parameters.packageGenerationInterval(), parameters.machinePowerMultipliers(), random);
    long runId = RunStore.createRun(parameters, wallClock.get()).getGemId();
    // at once, so that the next start of the backend knows the run if it dies now
    service.setActiveRunId(runId);
    active = new ActiveRun(runId, parameters.speedMultiplier(), nanos.getAsLong(), engine);
    engine.advanceTo(0);
    // the packages and activity samples of an earlier run
    forViews(runId, "tracked packages", PackageMirror::deleteAll);
    forViews(runId, "simulated samples", TwinMirror::deleteSamples);
    service.setStatusMessage("");
    service.setTotalSimSeconds(engine.duration() / 1000);
    publish(service, active);
    sample(active);
    service.setRunActive(true);
    LOG.info("Run " + runId + " started: T = " + durationMinutes(parameters) + " min, s = "
        + parameters.speedMultiplier() + ", g = " + parameters.packageGenerationInterval() + ", multipliers "
        + parameters.machinePowerMultipliers());
  }

  /** Stops the active run at the time that has passed, or says on the service that there is none. */
  public synchronized void stop() {
    SimulationService service = FtdtManager.getSimulationService();
    if (!service.isRunActive()) {
      service.setStatusMessage(NOTHING_TO_STOP);
      return;
    }
    service.setStatusMessage("");
    if (isSimulating(service)) {
      end(service, "stopped");
    } else {
      recover();
    }
  }

  /** Simulates the active run up to the present and publishes or ends it. */
  public synchronized void tick() {
    if (active == null) {
      return;
    }
    SimulationService service = FtdtManager.getSimulationService();
    if (!isSimulating(service)) {
      active = null;
      return;
    }
    advance(active);
    if (active.engine.isEnded()) {
      end(service, "completed");
      return;
    }
    sample(active);
    if (nanos.getAsLong() - active.publishedNanos >= PUBLISH_INTERVAL_MS * NANOS_PER_MILLI) {
      publish(service, active);
    }
  }

  /** Ends the active run, if there is one, because the application is shutting down. */
  public synchronized void shutdown() {
    if (active != null && isSimulating(FtdtManager.getSimulationService())) {
      end(FtdtManager.getSimulationService(), "shutdown");
    }
  }

  /** Releases a run that is announced as active but not being simulated, as after a crash. */
  public synchronized void recover() {
    SimulationService service = FtdtManager.getSimulationService();
    long runId = service.getActiveRunId();
    if ((!service.isRunActive() && runId == 0) || isSimulating(service)) {
      return;
    }
    if (runId != 0) {
      try {
        RunStore.endInterrupted(runId, wallClock.get());
        LOG.warning("Run " + runId + " ended: it was interrupted, its results are lost");
      } catch (RuntimeException e) {
        LOG.log(Level.SEVERE, "The interrupted run " + runId + " could not be marked as ended", e);
      }
    }
    active = null;
    service.setRunActive(false);
    service.setActiveRunId(0L);
  }

  private boolean isSimulating(SimulationService service) {
    return active != null && service.getActiveRunId() == active.runId;
  }

  private void advance(ActiveRun run) {
    long elapsed = (nanos.getAsLong() - run.startNanos) / NANOS_PER_MILLI;
    run.engine.advanceTo(Pacing.simulatedTime(elapsed, run.speed, run.engine.duration()));
    List<OverheatingEvent> events = run.engine.overheatingEvents();
    for (; run.loggedEvents < events.size(); run.loggedEvents++) {
      OverheatingEvent event = events.get(run.loggedEvents);
      LOG.info("Run " + run.runId + ": " + event.machine() + " overheated at " + event.time() / 1000.0
          + " s simulated");
    }
  }

  private void end(SimulationService service, String reason) {
    ActiveRun run = active;
    try {
      if (!run.engine.isEnded()) {
        advance(run);
      }
      boolean reachedEnd = run.engine.now() == run.engine.duration();
      run.engine.finish();
      long realDuration = (nanos.getAsLong() - run.startNanos) / NANOS_PER_MILLI;
      RunStore.finishRun(run.runId, RunResults.of(run.engine).totals(), wallClock.get(), realDuration);
      LOG.info("Run " + run.runId + " ended (" + (reachedEnd ? "completed" : reason) + "): "
          + run.engine.packages().size() + " packages generated");
    } catch (RuntimeException e) {
      LOG.log(Level.SEVERE, "Run " + run.runId + " ended but could not be stored", e);
    } finally {
      // whatever happened, the next run has to be possible
      active = null;
      publish(service, run);
      // a rejection of a further start no longer holds
      service.setStatusMessage("");
      service.setRunActive(false);
      service.setActiveRunId(0L);
      service.setLastEndedRunId(run.runId);
    }
  }

  private void sample(ActiveRun run) {
    long elapsed = (nanos.getAsLong() - run.startNanos) / NANOS_PER_MILLI;
    forViews(run.runId, "simulated samples", () -> run.twins.sample(run.engine, elapsed, wallClock.get()));
  }

  /** What only serves the views must not keep a run from starting, going on or ending. */
  private static void forViews(long runId, String what, Runnable change) {
    try {
      change.run();
    } catch (RuntimeException e) {
      LOG.log(Level.WARNING, "The " + what + " of run " + runId + " could not be updated", e);
    }
  }

  /** Writes the progress to the service; only changed values, so that clients hear of news only. */
  private void publish(SimulationService service, ActiveRun run) {
    forViews(run.runId, "tracked packages", () -> run.packages.update(run.engine));
    forViews(run.runId, "simulated twins", () -> run.twins.update(run.engine));
    RunResults results = RunResults.of(run.engine);
    long elapsed = run.engine.now() / 1000;
    if (service.getElapsedSimSeconds() != elapsed) {
      service.setElapsedSimSeconds(elapsed);
    }
    if (service.getExpectedPackages() != results.expectedPackages()) {
      service.setExpectedPackages(results.expectedPackages());
    }
    if (service.getGeneratedPackages() != results.generatedPackages()) {
      service.setGeneratedPackages(results.generatedPackages());
    }
    if (service.getCompletedPackages() != results.completedPackages()) {
      service.setCompletedPackages(results.completedPackages());
    }
    int events = run.engine.overheatingEvents().size();
    if (service.getOverheatingEvents() != events) {
      service.setOverheatingEvents(events);
    }
    int red = results.packagesPerColour().get(Colour.RED);
    if (service.getPackagesRed() != red) {
      service.setPackagesRed(red);
    }
    int blue = results.packagesPerColour().get(Colour.BLUE);
    if (service.getPackagesBlue() != blue) {
      service.setPackagesBlue(blue);
    }
    int white = results.packagesPerColour().get(Colour.WHITE);
    if (service.getPackagesWhite() != white) {
      service.setPackagesWhite(white);
    }
    if (service.getAverageLeadTimeSeconds() != results.averageLeadTimeSeconds()) {
      service.setAverageLeadTimeSeconds(results.averageLeadTimeSeconds());
    }
    if (service.getRealThroughput() != results.realThroughput()) {
      service.setRealThroughput(results.realThroughput());
    }
    run.publishedNanos = nanos.getAsLong();
  }

  private static long durationMinutes(RunParameters p) {
    return p.simulationDays() * MINUTES_PER_DAY + p.simulationHours() * 60L + p.simulationMinutes();
  }

  private static boolean oneDecimalWithin(double value, double min, double max) {
    // written so that NaN fails
    return value >= min && value <= max && Math.abs(value * 10 - Math.rint(value * 10)) < 1e-9;
  }

  private static double toOneDecimal(double value) {
    return Math.rint(value * 10) / 10;
  }

  /** The parameters without the noise of binary fractions. */
  private static RunParameters rounded(RunParameters p) {
    List<Double> multipliers = new ArrayList<>();
    for (Double multiplier : p.machinePowerMultipliers()) {
      multipliers.add(toOneDecimal(multiplier));
    }
    return new RunParameters(p.simulationDays(), p.simulationHours(), p.simulationMinutes(), p.speedMultiplier(),
        toOneDecimal(p.packageGenerationInterval()), multipliers);
  }
}
