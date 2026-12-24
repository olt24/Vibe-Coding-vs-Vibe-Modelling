/* (c) https://github.com/MontiCore/monticore */

package dtps.runs;

import dtps.DomainWriter;
import dtps.DtpsManager;
import dtps.SimConfig;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.machines.LineMachine;
import dtps.simulation.PackageOrder;
import dtps.simulation.RunSettings;

import java.time.Clock;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Random;
import java.util.concurrent.ConcurrentHashMap;

/**
 * Starts, stops and restarts runs and publishes the progress of the active ones to the domain. The
 * methods that change domain objects are for command implementations and writer tasks, which hold
 * the writer lock.
 */
@jsweet.lang.Erased
public final class RunService implements AutoCloseable {

  /** Pause between two publications of the running runs. */
  static final Duration PUBLISH_PAUSE = Duration.ofMillis(200);
  /** Every so many publications include the logs and the run duration: once a second. */
  static final int PUBLICATIONS_PER_LOG_FLUSH = 5;

  private static volatile RunService installed;

  private final DomainWriter writer;
  private final Random seeds;
  private final Clock clock;
  private final Map<Long, PublishedRun> active = new ConcurrentHashMap<>();
  private int publications;

  public RunService(DomainWriter writer, Random seeds, Clock clock) {
    this.writer = writer;
    this.seeds = seeds;
    this.clock = clock;
  }

  /** Makes a service the one the commands use. */
  public static void install(RunService service) {
    installed = service;
  }

  public static RunService installed() {
    RunService service = installed;
    if (service == null) {
      throw new IllegalStateException("the run service has not been started");
    }
    return service;
  }

  /** Starts the periodic publication. */
  public void startPublishing() {
    writer.every(PUBLISH_PAUSE, this::publishRunning);
  }

  /**
   * Creates a RUNNING run and starts it.
   *
   * @throws IllegalArgumentException if the request does not allow a run; nothing is created then
   */
  public Simulation start(RunRequest request) {
    return create(request.simulationName(), request.settings(() -> 1 + seeds.nextInt(Integer.MAX_VALUE)));
  }

  /** @throws IllegalStateException if there is no such run or it is not RUNNING */
  public void stop(long simulationGemId) {
    Simulation simulation = simulation(simulationGemId);
    if (simulation.getState() != SimulationState.RUNNING) {
      throw new IllegalStateException("run " + simulationGemId + " is not running");
    }
    PublishedRun run = active.get(simulationGemId);
    if (run != null) {
      run.stop();
    }
  }

  /**
   * Starts a new run with the name, parameters and seed of an ended one, which stays as it is.
   *
   * @throws IllegalStateException if there is no such run or it is still RUNNING
   */
  public Simulation restart(long simulationGemId) {
    Simulation old = simulation(simulationGemId);
    if (old.getState() == SimulationState.RUNNING) {
      throw new IllegalStateException("run " + simulationGemId + " is still running");
    }
    SimConfig config = old.getConfig();
    List<LineMachine> slots = new ArrayList<>();
    if (!old.isFullSimulation()) {
      for (String key : old.getMachineKeys().split(",")) {
        slots.add(LineMachine.bySlotKey(key).orElseThrow());
      }
    }
    return create(old.getName(), new RunSettings(config.getSpeedModifier(), config.getErrorChance(),
        config.getNonRecoverableErrorChance(), config.getMaxRetriesPerPackage(), config.getErrorRecoveryTimeMs(),
        config.getRandomSeed(), config.getRedPackagesCount(), config.getBluePackagesCount(),
        PackageOrder.valueOf(config.getPackageOrder().name()), config.isVerboseLog(), old.isFullSimulation(),
        slots));
  }

  /** The runs whose end has not been published yet. */
  public int activeRuns() {
    return active.size();
  }

  /** Stops every active run. */
  @Override
  public void close() {
    active.values().forEach(PublishedRun::stop);
  }

  private Simulation create(String name, RunSettings settings) {
    Simulation simulation = RunDomain.create(name, settings, LocalDateTime.now(clock));
    PublishedRun run = new PublishedRun(simulation, settings,
        urgent -> writer.execute(() -> publish(urgent, true)));
    active.put(simulation.getGemId(), run);
    run.start();
    return simulation;
  }

  private void publishRunning() {
    boolean withLogs = ++publications % PUBLICATIONS_PER_LOG_FLUSH == 0;
    for (PublishedRun run : active.values()) {
      publish(run, withLogs);
    }
  }

  private void publish(PublishedRun run, boolean withLogs) {
    if (active.containsKey(run.simulationGemId()) && run.publish(withLogs)) {
      active.remove(run.simulationGemId());
    }
  }

  private static Simulation simulation(long gemId) {
    return DtpsManager.simulationOpt(gemId)
        .orElseThrow(() -> new IllegalStateException("there is no run " + gemId));
  }
}
