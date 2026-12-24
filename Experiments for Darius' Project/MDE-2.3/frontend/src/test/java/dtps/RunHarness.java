package dtps;

import dtps.commands.RestartSimulation;
import dtps.commands.Simulation_subscribeManagerEvents;
import dtps.commands.StartSimulation;
import dtps.commands.StopSimulation;
import dtps.runs.SimulationRuns;
import dtps.test_infrastructure.AbstractDtpsTestSetup;
import umlp.backendrte.command.CommandManager;
import umlp.backendrte.command.StatusResult;

import java.time.Clock;
import java.util.List;
import java.util.Queue;
import java.util.Random;
import java.util.concurrent.ConcurrentLinkedQueue;

import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Runs for domain tests. The test contexts of MontiGem are global, so the test thread takes the part of the
 * domain writer: it executes the writes that runs ask for and the regular publishes.
 */
final class RunHarness {

  /** The parameters of the start command, with the defaults of SRS Table 3.3 and a full run. */
  static final class Start {
    String name = "Simulation 1";
    int speed = 10_000;
    boolean all = true;
    String keys = "";
    int errorChance;
    int nonRecoverableChance;
    int retries = 2;
    int recoverySec = 10;
    int red = 1;
    int blue = 1;
    String order = "COLOR_SORTED";
    int seed = 1;
    boolean verbose;

    Start speed(int value) {
      speed = value;
      return this;
    }

    Start partial(String machineKeys) {
      all = false;
      keys = machineKeys;
      return this;
    }

    Start errors(int chance, int nonRecoverable, int recoverySeconds) {
      errorChance = chance;
      nonRecoverableChance = nonRecoverable;
      recoverySec = recoverySeconds;
      return this;
    }

    Start workpieces(int redCount, int blueCount) {
      red = redCount;
      blue = blueCount;
      return this;
    }

    Start order(String value, int seedValue) {
      order = value;
      seed = seedValue;
      return this;
    }

    Start verbose() {
      verbose = true;
      return this;
    }
  }

  private final AbstractDtpsTestSetup setup;
  private final Queue<Runnable> writes = new ConcurrentLinkedQueue<>();
  final SimulationRuns runs;

  RunHarness(AbstractDtpsTestSetup setup) {
    this.setup = setup;
    this.runs = new SimulationRuns(writes::add, Clock.systemDefaultZone(), new Random(7));
    SimulationRuns.install(runs);
    // as a page that lists runs does, so that runs created later reach the client
    setup.getClients(0).activate();
    CommandManager.executeCommand(new Simulation_subscribeManagerEvents());
  }

  /** @return whether the command, executed by the client, succeeded */
  boolean start(Start s) {
    setup.getClients(0).activate();
    return succeeded(CommandManager.executeCommand(new StartSimulation(s.name, s.speed, s.all, s.keys, s.errorChance,
        s.nonRecoverableChance, s.retries, s.recoverySec, s.red, s.blue, s.order, s.seed, s.verbose)));
  }

  boolean stop(long gemId) {
    setup.getClients(0).activate();
    return succeeded(CommandManager.executeCommand(new StopSimulation(gemId)));
  }

  boolean restart(long gemId) {
    setup.getClients(0).activate();
    return succeeded(CommandManager.executeCommand(new RestartSimulation(gemId)));
  }

  /** Does what the domain writer would do now, and leaves the client active. */
  void write() {
    setup.getBackend().activate();
    for (Runnable task = writes.poll(); task != null; task = writes.poll()) {
      task.run();
    }
    runs.publishAll();
    setup.getClients(0).activate();
  }

  /** Writes regularly for the time given. */
  void writeFor(long millis) {
    long until = System.nanoTime() + millis * 1_000_000;
    while (System.nanoTime() < until) {
      write();
      pause();
    }
  }

  /** Writes until the ends of all runs have arrived; the client is active afterwards. */
  void finish() {
    long until = System.nanoTime() + 30_000_000_000L;
    do {
      write();
      setup.getBackend().activate();
      boolean executing = runs.hasActiveRuns();
      setup.getClients(0).activate();
      if (!executing) {
        return;
      }
      pause();
    } while (System.nanoTime() < until);
    assertTrue(false, "runs did not end within 30 s");
  }

  /** The runs of the active context in the order of their creation. */
  static List<Simulation> simulations() {
    return DtpsManager.getSimulationList().stream()
        .map(Simulation.class::cast)
        .sorted((a, b) -> Long.compare(a.getGemId(), b.getGemId()))
        .toList();
  }

  private static boolean succeeded(Object result) {
    return ((StatusResult) result).isSuccessful();
  }

  private static void pause() {
    try {
      Thread.sleep(20);
    } catch (InterruptedException e) {
      throw new IllegalStateException(e);
    }
  }
}
