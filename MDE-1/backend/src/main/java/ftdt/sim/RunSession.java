/* (c) https://github.com/MontiCore/monticore */

package ftdt.sim;

import java.util.ArrayList;
import java.util.List;

/**
 * One run: an engine and its pacing (SRS SIM-5, SIM-6). The simulated time is the real time that
 * has passed since the start times the speed multiplier s, capped at T; the engine is advanced to
 * it, so results do not depend on how often {@link #tick()} is called. The session asks a
 * {@link RunClock} for the time and never sleeps or starts a thread, so tests drive it with a
 * fake clock. Not thread-safe: the run controller guards it.
 */
@jsweet.lang.Erased
public final class RunSession {

  private final RunParameters parameters;
  private final RunClock clock;
  private final SimulationEngine engine;
  private final int totalMinutes;
  private final long totalMs;
  private final long startMillis;
  private int reportedEvents;
  private boolean finished;
  private long endMillis;

  public RunSession(RunParameters parameters, RunClock clock, SharedRandom random) {
    if (parameters == null || clock == null || random == null) {
      throw new IllegalArgumentException("Parameters, clock and random generator are required");
    }
    this.parameters = parameters;
    this.clock = clock;
    this.totalMinutes = (int) RunLimits.totalMinutes(parameters.getSimulationDays(),
        parameters.getSimulationHours(), parameters.getSimulationMinutes());
    this.totalMs = totalMinutes * 60_000L;
    this.engine = new SimulationEngine(parameters.getPackageGenerationInterval(),
        parameters.getMachinePowerMultipliers(), random);
    this.startMillis = clock.nowMillis();
  }

  public RunParameters getParameters() {
    return parameters;
  }

  /** T, the configured duration in minutes. */
  public int getTotalMinutes() {
    return totalMinutes;
  }

  /** The simulated time at the current real time: elapsed real ms times s, capped at T. */
  public long getSimulatedMs() {
    if (finished) {
      return engine.getTimeMs();
    }
    long elapsed = Math.max(0L, clock.nowMillis() - startMillis);
    return Math.min(totalMs, elapsed * parameters.getSpeedMultiplier());
  }

  /**
   * Advances the engine to the simulated time of the current real time.
   *
   * @return true once T is reached (or the run is finished)
   */
  public boolean tick() {
    if (finished) {
      return true;
    }
    long target = Math.max(getSimulatedMs(), engine.getTimeMs());
    engine.advanceTo(target);
    return target >= totalMs;
  }

  /** Ends the run at the simulated time of the current real time (a stop). */
  public void stopNow() {
    if (!finished) {
      tick();
      finish();
    }
  }

  /** Ends the engine: from now on nothing is created, moved or completed. */
  public void finish() {
    if (!finished) {
      engine.finish();
      finished = true;
      endMillis = clock.nowMillis();
    }
  }

  public boolean isFinished() {
    return finished;
  }

  /** The real time from the start to the end (or to now while the run is going), in ms. */
  public long getRealDurationMs() {
    return Math.max(0L, (finished ? endMillis : clock.nowMillis()) - startMillis);
  }

  /** The results of the run so far, with T the configured duration. */
  public RunResults results() {
    return RunResults.of(engine, totalMinutes, parameters.getPackageGenerationInterval());
  }

  /** The progress and live statistics at the simulated time reached so far. */
  public RunProgress progress() {
    RunResults results = results();
    int overheating = 0;
    for (int count : results.getOverheatingCounters()) {
      overheating += count;
    }
    return new RunProgress(engine.getTimeMs() / 1000L, totalMinutes * 60L,
        results.getExpectedPackages(), results.getGeneratedPackages(),
        results.getCompletedPackages(), overheating,
        results.getPackagesOfColour(PackageColour.RED),
        results.getPackagesOfColour(PackageColour.BLUE),
        results.getPackagesOfColour(PackageColour.WHITE), results.getAverageLeadTimeSeconds(),
        results.getRealThroughput());
  }

  /** The most recent packages (at most MAX_PACKETS) for the tracking view (SRS SIM-8). */
  public List<PackageSnapshot> packageSnapshots() {
    return PackageSnapshot.latest(engine, SimConstants.MAX_PACKETS);
  }

  /** The simulated twins of all machines in process order (SRS MON-5). */
  public List<TwinSnapshot> twinSnapshots() {
    return TwinSnapshot.all(engine);
  }

  /** The overheating events that were not returned by an earlier call. */
  public List<OverheatingEvent> newOverheatingEvents() {
    List<OverheatingEvent> all = engine.getOverheatingEvents();
    List<OverheatingEvent> fresh = new ArrayList<>(all.subList(reportedEvents, all.size()));
    reportedEvents = all.size();
    return fresh;
  }

  /** The engine, for tests and read-only views. */
  public SimulationEngine getEngine() {
    return engine;
  }
}
