package dtps.runs;

import dtps.DomainWriter;
import dtps.DtpsManager;
import dtps.RunActions;
import dtps.Simulation;
import dtps.SimulationState;
import dtps.commands.StartSimulation;
import dtps.simulation.RunStatus;
import dtps.simulation.SimulationEngine;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.Clock;
import java.time.Duration;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.Random;
import java.util.concurrent.Executor;

/**
 * Starts, stops and restarts runs and keeps their domain objects up to date while they execute. Every
 * method holds {@link DomainWriter#LOCK}. Runs are never deleted (DAT-3) and touch nothing but their own
 * objects (ING-7).
 */
public final class SimulationRuns extends RunActions implements AutoCloseable {

  /** Pause between two regular writes of the progress of the executing runs. */
  public static final long PUBLISH_PAUSE_MILLIS = 200;

  private static final DateTimeFormatter START_TIME = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS");
  private static final Duration END_WAIT = Duration.ofSeconds(1);
  private static final Logger LOG = LoggerFactory.getLogger(SimulationRuns.class);

  private final Executor writer;
  private final Clock clock;
  private final Random seeds;
  /** The runs whose end has not been written yet, by the identifier of the run. */
  private final Map<Long, RunPublisher> active = new LinkedHashMap<>();

  /**
   * @param writer runs the writes that cannot wait for the next regular one; normally the {@link DomainWriter}
   * @param clock  gives start times and the timestamps of the action logs
   * @param seeds  draws the seeds of runs that configure none
   */
  public SimulationRuns(Executor writer, Clock clock, Random seeds) {
    this.writer = writer;
    this.clock = clock;
    this.seeds = seeds;
  }

  @Override
  public boolean startRun(StartSimulation parameters) {
    return start(new RunRequest(parameters.getSimulationName(), parameters.getSimulationSpeed(),
        parameters.isAllMachines(), parameters.getMachineKeys(), parameters.getErrorChancePercent(),
        parameters.getNonRecoverableErrorChancePercent(), parameters.getMaxRetriesPerPackage(),
        parameters.getErrorRecoveryTimeSec(), parameters.getRedPackagesCount(), parameters.getBluePackagesCount(),
        parameters.getPackageOrder(), parameters.getRandomSeed(), parameters.isVerboseLog())).isPresent();
  }

  @Override
  public boolean stopRun(long simulationGemId) {
    synchronized (DomainWriter.LOCK) {
      return DtpsManager.simulationOpt(simulationGemId).map(this::stop).orElse(false);
    }
  }

  @Override
  public boolean restartRun(long simulationGemId) {
    synchronized (DomainWriter.LOCK) {
      return DtpsManager.simulationOpt(simulationGemId).map(run -> restart(run).isPresent()).orElse(false);
    }
  }

  /** @return the new run, executing already; empty if the parameters are refused */
  public Optional<Simulation> start(RunRequest request) {
    synchronized (DomainWriter.LOCK) {
      Optional<String> problem = request.problem();
      if (problem.isPresent()) {
        LOG.warn("No run started: {}", problem.get());
        return Optional.empty();
      }
      // 1 to 2^31 - 1
      int seed = request.randomSeed() != 0 ? request.randomSeed() : 1 + seeds.nextInt(Integer.MAX_VALUE);
      Simulation simulation = RunObjects.create(request, seed, LocalDateTime.now(clock).format(START_TIME));
      RunPublisher publisher = new RunPublisher(simulation, request.slots(),
          changed -> writer.execute(() -> publish(changed)));
      SimulationEngine engine = new SimulationEngine(request.parameters(seed), publisher, clock);
      publisher.attach(engine);
      active.put(simulation.getGemId(), publisher);
      engine.start();
      LOG.info("Started run {} '{}' with seed {}", simulation.getSimulationId(), simulation.getName(), seed);
      return Optional.of(simulation);
    }
  }

  /** @return whether the run was executing and is now asked to stop (MOD-7) */
  public boolean stop(Simulation simulation) {
    synchronized (DomainWriter.LOCK) {
      RunPublisher publisher = active.get(simulation.getGemId());
      if (publisher == null || publisher.engine().result().status() != RunStatus.RUNNING) {
        LOG.warn("Run {} not stopped: it has ended", simulation.getSimulationId());
        return false;
      }
      publisher.engine().stop();
      LOG.info("Stopping run {}", simulation.getSimulationId());
      return true;
    }
  }

  /** @return a new run with the name, parameters and seed of an ended one; empty if that one still runs */
  public Optional<Simulation> restart(Simulation simulation) {
    synchronized (DomainWriter.LOCK) {
      if (simulation.getState() == SimulationState.RUNNING) {
        LOG.warn("Run {} not restarted: it is running", simulation.getSimulationId());
        return Optional.empty();
      }
      return start(requestOf(simulation));
    }
  }

  /** Writes the progress of all executing runs. */
  public void publishAll() {
    synchronized (DomainWriter.LOCK) {
      new ArrayList<>(active.values()).forEach(this::publish);
    }
  }

  /** Whether the end of some run is still to be written. */
  public boolean hasActiveRuns() {
    synchronized (DomainWriter.LOCK) {
      return !active.isEmpty();
    }
  }

  /** Stops all executing runs, for the shutdown of the backend. */
  @Override
  public void close() {
    List<RunPublisher> executing;
    synchronized (DomainWriter.LOCK) {
      executing = new ArrayList<>(active.values());
    }
    executing.forEach(publisher -> publisher.engine().stop());
    try {
      for (RunPublisher publisher : executing) {
        publisher.engine().awaitEnd(END_WAIT);
      }
    } catch (InterruptedException e) {
      Thread.currentThread().interrupt();
    }
  }

  private void publish(RunPublisher publisher) {
    synchronized (DomainWriter.LOCK) {
      publisher.publish(System.nanoTime());
      if (publisher.complete()) {
        active.values().remove(publisher);
      }
    }
  }

  private static RunRequest requestOf(Simulation simulation) {
    var config = simulation.getConfig();
    return new RunRequest(simulation.getName(), config.getSpeedModifier(), simulation.isFullSimulation(),
        simulation.getMachineKeys(), percent(config.getErrorChance()),
        percent(config.getNonRecoverableErrorChance()), config.getMaxRetriesPerPackage(),
        (int) (config.getErrorRecoveryTimeMs() / 1_000), config.getRedPackagesCount(),
        config.getBluePackagesCount(), config.getPackageOrder().name(), config.getRandomSeed(),
        config.isVerboseLog());
  }

  private static int percent(double fraction) {
    return (int) Math.round(fraction * 100);
  }
}
