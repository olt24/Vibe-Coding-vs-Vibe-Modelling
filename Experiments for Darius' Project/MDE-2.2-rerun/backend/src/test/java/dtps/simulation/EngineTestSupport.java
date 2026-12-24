/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.machines.LineMachine;

import java.time.Duration;
import java.util.List;

import static org.junit.jupiter.api.Assertions.assertTrue;

/** Builds run configurations from the defaults of Table 3.3 and runs them. */
final class EngineTestSupport {

  int speed = 1;
  double errorChance = 0;
  double nonRecoverable = 0;
  int retries = 2;
  long recoveryMs = 10_000;
  long seed = 7;
  int red = 1;
  int blue = 1;
  PackageOrder order = PackageOrder.COLOR_SORTED;
  boolean verbose = false;

  static EngineTestSupport config() {
    return new EngineTestSupport();
  }

  EngineTestSupport speed(int value) {
    speed = value;
    return this;
  }

  EngineTestSupport errors(double chance, double nonRecoverableShare) {
    errorChance = chance;
    nonRecoverable = nonRecoverableShare;
    return this;
  }

  EngineTestSupport recovery(int maxRetries, long milliseconds) {
    retries = maxRetries;
    recoveryMs = milliseconds;
    return this;
  }

  EngineTestSupport seed(long value) {
    seed = value;
    return this;
  }

  EngineTestSupport workpieces(int redCount, int blueCount, PackageOrder packageOrder) {
    red = redCount;
    blue = blueCount;
    order = packageOrder;
    return this;
  }

  EngineTestSupport verbose() {
    verbose = true;
    return this;
  }

  RunSettings full() {
    return settings(true, List.of());
  }

  RunSettings partial(LineMachine... slots) {
    return settings(false, List.of(slots));
  }

  private RunSettings settings(boolean full, List<LineMachine> slots) {
    return new RunSettings(speed, errorChance, nonRecoverable, retries, recoveryMs, seed, red, blue, order,
        verbose, full, slots);
  }

  static SimulationRun start(RunSettings settings, RunObserver observer) {
    SimulationRun run = new SimulationRun(settings, observer);
    run.start();
    return run;
  }

  static SimulationRun finish(RunSettings settings) throws InterruptedException {
    SimulationRun run = start(settings, new RunObserver() { });
    awaitEnd(run, Duration.ofSeconds(30));
    return run;
  }

  static void awaitEnd(SimulationRun run, Duration timeout) throws InterruptedException {
    assertTrue(run.awaitEnd(timeout), "the run did not end within " + timeout);
  }
}
