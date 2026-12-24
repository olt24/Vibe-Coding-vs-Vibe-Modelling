/* (c) https://github.com/MontiCore/monticore */

package dtps;

import dtps.simulation.InternalState;
import dtps.simulation.PackageOrder;
import dtps.simulation.RunConfig;
import dtps.simulation.RunObserver;
import dtps.simulation.RunState;
import dtps.simulation.RunSummary;
import dtps.simulation.SimulationRun;
import dtps.simulation.SlotKey;
import dtps.simulation.SlotResult;
import dtps.simulation.SlotSnapshot;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * The runs that DTPS has started and not yet finished, and what turns their progress into
 * domain data (SIM-3, DAT-1 to DAT-3).
 *
 * <p>A run's observer never writes: it only asks the {@link DomainWriter} for a write when a
 * slot has started or ended or the run has ended. Besides that one task, {@link #tick()}
 * writes the differences of every active run, and every {@link #SLOW_EVERY}-th time also the
 * run's duration and the slots' action logs. Only values that differ from the domain's are
 * set. {@link #start}, {@link #stop} and {@link #restart} change the domain and must be
 * called holding {@link DomainWriter#LOCK}.
 */
@jsweet.lang.Erased
public final class SimulationRuns implements AutoCloseable {

  /** Domain writes of the progress per second are 1000 / this. */
  public static final long TICK_MS = 200;
  /** Every fifth tick (1 s) also writes duration and logs. */
  public static final int SLOW_EVERY = 5;

  private static final DateTimeFormatter START_TIME = DateTimeFormatter.ofPattern("yyyy-MM-dd'T'HH:mm:ss.SSS");

  private final DomainWriter writer;
  private final Map<Long, Publication> active = new ConcurrentHashMap<>();
  private final AtomicInteger ticks = new AtomicInteger();
  private final java.util.Random seeds = new java.util.Random();

  public SimulationRuns(DomainWriter writer) {
    this.writer = writer;
  }

  /** Makes this registry the one the commands use; null removes it. */
  public static void install(SimulationRuns runs) {
    SimulationCommands.install(runs == null ? null : new SimulationCommandHandling(runs));
  }

  /** The run with this identifier, or null. Call it on the backend. */
  public static Simulation find(long gemId) {
    for (Simulation simulation : DtpsManager.getSimulationList()) {
      if (simulation.getGemId() == gemId) {
        return simulation;
      }
    }
    return null;
  }

  /** Starts the periodic write of the progress; the writer must have its own thread. */
  public void begin() {
    writer.schedule(this::tick, TICK_MS);
  }

  /** The seed for a configured 0: a random integer from 1 to 2^31 - 1. */
  public int drawSeed() {
    synchronized (seeds) {
      return 1 + seeds.nextInt(Integer.MAX_VALUE);
    }
  }

  /**
   * Creates a run with its configuration, slots and results holders and starts it at once. The
   * configuration must hold the seed to use.
   *
   * @throws IllegalArgumentException if no run can have this configuration; nothing is created
   */
  public Simulation start(String name, RunConfig config) {
    // the engine refuses an impossible configuration before anything exists (RunConfig does)
    SimConfig runConfig = simConfig(config, "");
    List<SimMachine> slots = new ArrayList<>();
    for (SlotKey key : config.slots()) {
      slots.add(slot(key, simConfig(config, key.processName())));
    }
    SimulationBuilder builder = DtpsManager.simulationBuilder().simulationId("0").name(name)
        .state(SimulationState.RUNNING).failureReason("").fullSimulation(config.fullRun())
        .machineKeys(machineKeys(config)).startTime(LocalDateTime.now().format(START_TIME)).duration(0)
        .totalConsumption(0).avgConsumption(0).countMachines(slots.size()).config(runConfig);
    for (SimMachine slot : slots) {
      builder.slotsAdd(slot);
    }
    Simulation simulation = builder.build().orElseThrow();
    simulation.setSimulationId(String.valueOf(simulation.getGemId()));
    Publication publication = new Publication(simulation, config.slots());
    active.put(simulation.getGemId(), publication);
    publication.attach(SimulationRun.start(config, publication));
    return simulation;
  }

  /** Stops a run that works; false if this run is not active, so nothing changes. */
  public boolean stop(Simulation simulation) {
    Publication publication = active.get(simulation.getGemId());
    return publication != null && publication.stop();
  }

  /**
   * Starts a new run like an ended one, with the same name, parameters and seed.
   *
   * @return the new run, or null if the run has not ended
   */
  public Simulation restart(Simulation simulation) {
    if (simulation.getState() == SimulationState.RUNNING || active.containsKey(simulation.getGemId())) {
      return null;
    }
    return start(simulation.getName(), configOf(simulation));
  }

  /** Whether the run is still working here. */
  public boolean isActive(Simulation simulation) {
    return active.containsKey(simulation.getGemId());
  }

  /**
   * Waits for a run to end and for its last write to have been requested. With a writer on its
   * own thread that write may still be queued; with a writer that runs tasks at once it is done.
   *
   * @return false if the run still works after the timeout
   */
  public boolean awaitEnd(Simulation simulation, long timeoutMs) throws InterruptedException {
    Publication publication = active.get(simulation.getGemId());
    return publication == null || publication.awaitEnd(timeoutMs);
  }

  /** The number of runs that work. */
  public int activeCount() {
    return active.size();
  }

  /** One periodic write, for the writer's thread; public for tests, which call it directly. */
  public void tick() {
    boolean slow = ticks.incrementAndGet() % SLOW_EVERY == 0;
    for (Publication publication : new ArrayList<>(active.values())) {
      publication.writeProgress(slow);
    }
  }

  /** Stops every run that works and forgets it; their data stays as it is. */
  @Override
  public void close() {
    for (Publication publication : new ArrayList<>(active.values())) {
      publication.stop();
    }
    active.clear();
  }

  /** The engine's configuration of a run as its domain object holds it. */
  static RunConfig configOf(Simulation simulation) {
    SimConfig c = simulation.getConfig();
    List<SlotKey> slots = new ArrayList<>();
    if (!simulation.isFullSimulation()) {
      for (String key : simulation.getMachineKeys().split(",")) {
        slots.add(SlotKey.of(key));
      }
    }
    return new RunConfig(simulation.isFullSimulation(), slots, c.getSpeedModifier(), c.getErrorChance(),
        c.getNonRecoverableErrorChance(), c.getMaxRetriesPerPackage(), c.getErrorRecoveryTimeMs(),
        c.getRandomSeed(), c.getRedPackagesCount(), c.getBluePackagesCount(),
        PackageOrder.valueOf(c.getPackageOrder().name()), c.isVerboseLog());
  }

  private static String machineKeys(RunConfig config) {
    if (config.fullRun()) {
      return "";
    }
    StringBuilder keys = new StringBuilder();
    for (SlotKey key : config.slots()) {
      keys.append(keys.length() == 0 ? "" : ",").append(key.key());
    }
    return keys.toString();
  }

  private static SimConfig simConfig(RunConfig c, String processName) {
    return DtpsManager.simConfigBuilder().speedModifier(c.speed()).errorChance(c.errorChance())
        .nonRecoverableErrorChance(c.nonRecoverableErrorChance()).maxRetriesPerPackage(c.maxRetriesPerPackage())
        .errorRecoveryTimeMs(c.errorRecoveryTimeMs()).randomSeed((int) c.randomSeed())
        .redPackagesCount(c.redPackagesCount()).bluePackagesCount(c.bluePackagesCount())
        .packageOrder(SimPackageOrder.valueOf(c.packageOrder().name())).verboseLog(c.verboseLog())
        .processName(processName).build().orElseThrow();
  }

  /** A slot that has not started: INIT, not running, no result, internals at their start values. */
  private static SimMachine slot(SlotKey key, SimConfig config) {
    InternalState start = InternalState.INITIAL;
    String name = key.machineName();
    switch (key) {
      case SORTING_LINE:
        return DtpsManager.simSortingLineBuilder().name(name).currentState(SimMachineState.INIT).running(false)
            .actionLog("").config(config).build().orElseThrow();
      case VACUUM_GRIPPER_1:
      case VACUUM_GRIPPER_2:
        return DtpsManager.simVacuumGripperBuilder().name(name).currentState(SimMachineState.INIT)
            .running(false).actionLog("").config(config).itemGrabbed(start.itemGrabbed()).build().orElseThrow();
      case CONVEYOR_BELT:
        return DtpsManager.simConveyorBeltBuilder().name(name).currentState(SimMachineState.INIT)
            .running(false).actionLog("").config(config).build().orElseThrow();
      case MULTI_PROCESSING:
        return DtpsManager.simMultiProcessingBuilder().name(name).currentState(SimMachineState.INIT)
            .running(false).actionLog("").config(config).ovenLight(start.ovenLight())
            .itemInOven(start.itemInOven()).sawRunning(start.sawRunning())
            .turntablePosition(SimTurntablePosition.valueOf(start.turntablePosition().name()))
            .build().orElseThrow();
      default:
        return DtpsManager.simHighBayBuilder().name(name).currentState(SimMachineState.INIT).running(false)
            .actionLog("").config(config).itemOnCantilever(start.itemOnCantilever())
            .cranePosition(SimCranePosition.valueOf(start.cranePosition().name()))
            .storedItems(start.storedItems()).build().orElseThrow();
    }
  }

  /** One active run: hears the engine and writes what changed. */
  private final class Publication implements RunObserver {

    private final Simulation simulation;
    private final List<SlotKey> keys;
    private final List<SimMachine> machines;
    private final boolean[] startedSeen;
    private final boolean[] endedSeen;
    private volatile SimulationRun run;
    private boolean finished;

    Publication(Simulation simulation, List<SlotKey> keys) {
      this.simulation = simulation;
      this.keys = keys;
      this.machines = new ArrayList<>(simulation.getSlotsList());
      this.startedSeen = new boolean[keys.size()];
      this.endedSeen = new boolean[keys.size()];
    }

    void attach(SimulationRun run) {
      this.run = run;
      writeProgress(true);
    }

    boolean awaitEnd(long timeoutMs) throws InterruptedException {
      SimulationRun current = run;
      return current == null || current.awaitEnd(timeoutMs);
    }

    boolean stop() {
      SimulationRun current = run;
      return current != null && current.stop();
    }

    // run's thread: only note which moment needs a write now
    @Override
    public void slotChanged(SlotSnapshot slot) {
      int i = keys.indexOf(slot.slot());
      boolean started = slot.started() && !startedSeen[i];
      boolean ended = slot.started() && !slot.running() && !endedSeen[i];
      if (started || ended) {
        startedSeen[i] |= started;
        endedSeen[i] |= ended;
        writer.submit(() -> writeProgress(false));
      }
    }

    @Override
    public void runEnded(RunSummary summary) {
      writer.submit(() -> writeProgress(true));
    }

    /** Writes every difference between the run and the domain; the slow values only if asked. */
    void writeProgress(boolean slow) {
      SimulationRun current = run;
      if (current == null || finished) {
        return;
      }
      RunSummary summary = current.summary();
      boolean ended = summary.state() != RunState.RUNNING;
      slow |= ended;

      for (int i = 0; i < keys.size(); i++) {
        writeSlot(machines.get(i), current, keys.get(i), summary.slot(keys.get(i)), slow);
      }
      if (slow && simulation.getDuration() != summary.duration()) {
        simulation.setDuration((int) summary.duration());
      }
      if (simulation.getCountMachines() != summary.countMachines()) {
        simulation.setCountMachines(summary.countMachines());
      }
      if (simulation.getTotalConsumption() != summary.totalConsumption()) {
        simulation.setTotalConsumption((int) summary.totalConsumption());
      }
      if (simulation.getAvgConsumption() != summary.avgConsumption()) {
        simulation.setAvgConsumption((int) summary.avgConsumption());
      }
      if (!simulation.getFailureReason().equals(summary.failureReason())) {
        simulation.setFailureReason(summary.failureReason());
      }
      SimulationState state = SimulationState.valueOf(summary.state().name());
      if (simulation.getState() != state) {
        simulation.setState(state);
      }
      if (ended) {
        finished = true;
        active.remove(simulation.getGemId());
      }
    }

    private void writeSlot(SimMachine machine, SimulationRun current, SlotKey key, SlotSnapshot s,
                             boolean slow) {
      SimMachineState state = SimMachineState.valueOf(s.currentState().name());
      if (machine.getCurrentState() != state) {
        machine.setCurrentState(state);
      }
      if (machine.isRunning() != s.running()) {
        machine.setRunning(s.running());
      }
      writeInternals(machine, s.internals());
      if (s.started()) {
        writeResult(machine, s);
      }
      if (slow) {
        String log = current.logText(key);
        if (!machine.getActionLog().equals(log)) {
          machine.setActionLog(log);
        }
      }
    }

    private void writeInternals(SimMachine machine, InternalState in) {
      if (machine instanceof SimVacuumGripper) {
        SimVacuumGripper m = (SimVacuumGripper) machine;
        if (m.isItemGrabbed() != in.itemGrabbed()) {
          m.setItemGrabbed(in.itemGrabbed());
        }
      } else if (machine instanceof SimMultiProcessing) {
        SimMultiProcessing m = (SimMultiProcessing) machine;
        if (m.isOvenLight() != in.ovenLight()) {
          m.setOvenLight(in.ovenLight());
        }
        if (m.isItemInOven() != in.itemInOven()) {
          m.setItemInOven(in.itemInOven());
        }
        if (m.isSawRunning() != in.sawRunning()) {
          m.setSawRunning(in.sawRunning());
        }
        SimTurntablePosition position = SimTurntablePosition.valueOf(in.turntablePosition().name());
        if (m.getTurntablePosition() != position) {
          m.setTurntablePosition(position);
        }
      } else if (machine instanceof SimHighBay) {
        SimHighBay m = (SimHighBay) machine;
        if (m.isItemOnCantilever() != in.itemOnCantilever()) {
          m.setItemOnCantilever(in.itemOnCantilever());
        }
        SimCranePosition position = SimCranePosition.valueOf(in.cranePosition().name());
        if (m.getCranePosition() != position) {
          m.setCranePosition(position);
        }
        if (m.getStoredItems() != in.storedItems()) {
          m.setStoredItems(in.storedItems());
        }
      }
    }

    private void writeResult(SimMachine machine, SlotSnapshot s) {
      SimMachineResult result;
      if (machine.getResultGem().isPresent()) {
        result = machine.getResult();
      } else {
        // I-16: the result exists from the moment its slot starts
        result = DtpsManager.simMachineResultBuilder().simMachineResultId("0").machineName(machine.getName())
            .processedPackagesCount(0).errorCount(0).downtimeMs(0L).simulatedDurationMs(0L).realDurationMs(0L)
            .duration(0).consumption(0L).throughput(0.0).build().orElseThrow();
        result.setSimMachineResultId(String.valueOf(result.getGemId()));
        machine.setResult(result);
      }
      SlotResult r = s.result();
      if (result.getProcessedPackagesCount() != r.processedPackagesCount()) {
        result.setProcessedPackagesCount(r.processedPackagesCount());
      }
      if (result.getErrorCount() != r.errorCount()) {
        result.setErrorCount(r.errorCount());
      }
      if (result.getDowntimeMs() != r.downtimeMs()) {
        result.setDowntimeMs(r.downtimeMs());
      }
      if (result.getSimulatedDurationMs() != r.simulatedDurationMs()) {
        result.setSimulatedDurationMs(r.simulatedDurationMs());
      }
      if (result.getRealDurationMs() != s.realDurationMs()) {
        result.setRealDurationMs(s.realDurationMs());
      }
      if (result.getDuration() != s.duration()) {
        result.setDuration((int) s.duration());
      }
      if (result.getConsumption() != r.consumption()) {
        result.setConsumption(r.consumption());
      }
      if (result.getThroughput() != r.throughput()) {
        result.setThroughput(r.throughput());
      }
    }
  }
}
