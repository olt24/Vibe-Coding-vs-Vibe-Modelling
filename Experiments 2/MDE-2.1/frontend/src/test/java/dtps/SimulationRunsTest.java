/* (c) https://github.com/MontiCore/monticore */

package dtps;

import dtps.commands.RestartSimulation;
import dtps.commands.StartSimulation;
import dtps.commands.StopSimulation;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.List;
import java.util.function.BooleanSupplier;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNotSame;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Runs started, stopped and restarted by command on the backend, and read on a client. The
 * domain writer runs its tasks on the thread that asks (the engine's), as the managers are
 * static; the runs take real time, so the tests wait for their end, never for a fixed time.
 */
class SimulationRunsTest extends DtpsMockTestSetup {

  private static final long LIMIT_MS = 30_000;

  private SimulationRuns runs;

  SimulationRunsTest() {
    super(ClientSetup.of(1));
  }

  private void prepare() {
    getBackend().activate();
    runs = new SimulationRuns(new DomainWriter(Runnable::run));
    SimulationRuns.install(runs);
  }

  @AfterEach
  void stopEverything() {
    SimulationRuns.install(null);
    if (runs != null) {
      runs.close();
    }
  }

  /** Starts by command; returns the new run, or null if the command created none. */
  private Simulation start(String name, int speed, boolean all, String keys, int errorPercent,
                           int nonRecoverablePercent, int retries, int recoverySec, int red, int blue,
                           String order, int seed) {
    int before = DtpsManager.getSimulationList().size();
    new StartSimulation(name, speed, all, keys, errorPercent, nonRecoverablePercent, retries, recoverySec,
        red, blue, order, seed, false).doAction();
    List<Simulation> list = DtpsManager.getSimulationList();
    return list.size() == before ? null : list.get(list.size() - 1);
  }

  private Simulation startFull(int speed, int red, int blue) {
    return start("Full", speed, true, "", 0, 0, 2, 10, red, blue, "COLOR_SORTED", 7);
  }

  private void awaitEnd(Simulation run) throws InterruptedException {
    assertTrue(runs.awaitEnd(run, LIMIT_MS), "the run did not end");
  }

  private static void waitFor(String what, BooleanSupplier condition) throws InterruptedException {
    long deadline = System.nanoTime() + LIMIT_MS * 1_000_000;
    while (!condition.getAsBoolean()) {
      assertTrue(System.nanoTime() < deadline, "waited too long for " + what);
      Thread.sleep(5);
    }
  }

  private static SimMachineResult result(Simulation run, int slot) {
    return run.getSlotsList().get(slot).getResult();
  }

  @Test
  void aFullRunHasSixSlotsInLineOrderEachWithItsOwnConfiguration() throws InterruptedException {
    prepare();
    Simulation run = start("Night shift", 100, true, "", 30, 10, 3, 5, 1, 1, "RANDOM", 42);

    assertEquals("Night shift", run.getName());
    assertEquals(String.valueOf(run.getGemId()), run.getSimulationId());
    assertEquals("", run.getMachineKeys());
    assertTrue(run.isFullSimulation());
    assertTrue(run.getStartTime().matches("\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3}"), run.getStartTime());
    SimConfig config = run.getConfig();
    assertEquals(0.3, config.getErrorChance());
    assertEquals(0.1, config.getNonRecoverableErrorChance());
    assertEquals(5_000L, config.getErrorRecoveryTimeMs());
    assertEquals(42, config.getRandomSeed());
    assertEquals(SimPackageOrder.RANDOM, config.getPackageOrder());
    assertEquals("", config.getProcessName());

    List<String> processes = new ArrayList<>();
    List<String> names = new ArrayList<>();
    for (SimMachine slot : run.getSlotsList()) {
      processes.add(slot.getConfig().getProcessName());
      names.add(slot.getName());
      assertNotSame(config, slot.getConfig());
      assertEquals(0.3, slot.getConfig().getErrorChance());
    }
    assertEquals(List.of("sortItem", "takeItemOffSortingLine", "transportItem", "takeItemOffConveyorBelt",
        "handleItem", "insertItem"), processes);
    assertEquals(List.of("sortingLine", "vacuumGripper", "conveyorBelt", "vacuumGripper", "multiProcessing",
        "highBay"), names);
    assertTrue(run.getSlotsList().get(1) instanceof SimVacuumGripper);
    assertTrue(run.getSlotsList().get(5) instanceof SimHighBay);
    awaitEnd(run);
  }

  @Test
  void aPartialRunKeepsOnlyTheSelectedSlotsInLineOrder() throws InterruptedException {
    prepare();
    Simulation run = start("Two", 10_000, false, "highBay, sortingLine", 0, 0, 2, 10, 1, 1, "COLOR_SORTED", 7);

    assertEquals("sortingLine,highBay", run.getMachineKeys());
    assertFalse(run.isFullSimulation());
    assertEquals(2, run.getSlotsList().size());
    assertTrue(run.getSlotsList().get(0) instanceof SimSortingLine);
    assertTrue(run.getSlotsList().get(1) instanceof SimHighBay);
    awaitEnd(run);
    assertEquals(SimulationState.FINISHED, run.getState());
    assertEquals(2, run.getCountMachines());
  }

  @Test
  void aSeedOf0IsDrawnAndStored() throws InterruptedException {
    prepare();
    Simulation first = start("A", 10_000, false, "sortingLine", 0, 0, 2, 10, 1, 0, "COLOR_SORTED", 0);
    Simulation second = start("B", 10_000, false, "sortingLine", 0, 0, 2, 10, 1, 0, "COLOR_SORTED", 0);

    for (Simulation run : List.of(first, second)) {
      assertTrue(run.getConfig().getRandomSeed() >= 1, "" + run.getConfig().getRandomSeed());
      assertEquals(run.getConfig().getRandomSeed(), run.getSlotsList().get(0).getConfig().getRandomSeed());
      awaitEnd(run);
    }
    assertNotEquals(first.getConfig().getRandomSeed(), second.getConfig().getRandomSeed());
  }

  @Test
  void parametersNoRunCanHaveCreateNothing() {
    prepare();
    assertEquals(null, start("x", 100, true, "", 120, 0, 2, 10, 1, 1, "COLOR_SORTED", 7), "chance 120 %");
    assertEquals(null, start("x", 100, true, "", 0, -1, 2, 10, 1, 1, "COLOR_SORTED", 7), "negative share");
    assertEquals(null, start("x", 0, true, "", 0, 0, 2, 10, 1, 1, "COLOR_SORTED", 7), "speed 0");
    assertEquals(null, start("x", 100, true, "", 0, 0, 2, 10, 0, 0, "COLOR_SORTED", 7), "no workpiece");
    assertEquals(null, start("x", 100, true, "", 0, 0, -1, 10, 1, 1, "COLOR_SORTED", 7), "negative retries");
    assertEquals(null, start("x", 100, false, "", 0, 0, 2, 10, 1, 1, "COLOR_SORTED", 7), "partial without slot");
    assertEquals(null, start("x", 100, false, "nowhere", 0, 0, 2, 10, 1, 1, "COLOR_SORTED", 7), "unknown key");
    assertEquals(null, start("x", 100, true, "", 0, 0, 2, 10, 1, 1, "SIDEWAYS", 7), "unknown order");
    assertEquals(0, DtpsManager.getSimulationList().size());
    assertEquals(0, DtpsManager.getSimMachineList().size());
    assertEquals(0, DtpsManager.getSimConfigList().size());
    assertEquals(0, DtpsManager.getSimMachineResultList().size());
  }

  /** AC-5 with the results of SRS Table 7.2, read on a client. */
  @Test
  void ac5AFinishedRunHoldsTheResultsOfTable72() throws InterruptedException {
    prepare();
    Simulation run = startFull(100, 1, 1);
    awaitEnd(run);
    getClients(0).activate();
    Simulation seen = DtpsManager.getSimulationList().get(0);

    assertEquals(SimulationState.FINISHED, seen.getState());
    assertEquals("", seen.getFailureReason());
    assertEquals(144, seen.getTotalConsumption(), 1);
    assertEquals(24, seen.getAvgConsumption(), 1);
    assertEquals(6, seen.getCountMachines());
    assertTrue(seen.getDuration() >= 1);
    int[] processed = {2, 2, 2, 2, 2, 2};
    long[] plantMs = {9_000, 14_000, 8_000, 14_000, 28_500, 23_200};
    long[] wh = {16, 24, 12, 24, 36, 32};
    for (int i = 0; i < 6; i++) {
      SimMachine slot = seen.getSlotsList().get(i);
      SimMachineResult r = slot.getResult();
      assertEquals(processed[i], r.getProcessedPackagesCount(), slot.getName());
      assertEquals(plantMs[i], r.getSimulatedDurationMs(), slot.getName());
      assertEquals(wh[i], r.getConsumption(), 1, slot.getName());
      assertEquals(0, r.getErrorCount());
      assertEquals(SimMachineState.FINALIZING, slot.getCurrentState());
      assertFalse(slot.isRunning());
      assertEquals(String.valueOf(r.getGemId()), r.getSimMachineResultId());
      assertTrue(slot.getActionLog().length() > 0, "the final log lines are there");
    }
    assertEquals(514.3, seen.getSlotsList().get(1).getResult().getThroughput(), 0.1);
  }

  @Test
  void progressIsVisibleWhileARunWorksAndAStopEndsItAsFailed() throws InterruptedException {
    prepare();
    Simulation run = startFull(1, 1, 1);
    SimMachine first = run.getSlotsList().get(0);
    waitFor("the first slot to start", () -> first.getResultGem().isPresent());

    assertEquals(SimulationState.RUNNING, run.getState());
    assertTrue(first.isRunning());
    for (int i = 1; i < 6; i++) {
      SimMachine other = run.getSlotsList().get(i);
      assertEquals(SimMachineState.INIT, other.getCurrentState());
      assertFalse(other.getResultGem().isPresent(), other.getName() + " has not started");
    }

    new StopSimulation(run.getGemId()).doAction();
    awaitEnd(run);
    assertEquals(SimulationState.FAILED, run.getState());
    assertEquals("Stopped by user", run.getFailureReason());
    assertEquals(SimMachineState.ERROR, first.getCurrentState());
    assertTrue(first.getResultGem().isPresent(), "the result is kept");
    assertFalse(first.isRunning());

    // an ended run is final
    String log = first.getActionLog();
    new StopSimulation(run.getGemId()).doAction();
    assertEquals(SimulationState.FAILED, run.getState());
    assertEquals(log, first.getActionLog());
    assertEquals(1, DtpsManager.getSimulationList().size(), "runs are never deleted");
  }

  /** A slot that has not started is not written again, however often the publisher runs. */
  @Test
  void unchangedValuesAreNotWrittenAgain() throws InterruptedException {
    prepare();
    Simulation run = startFull(1, 1, 1);
    SimMachine first = run.getSlotsList().get(0);
    waitFor("the first slot to start", () -> first.getResultGem().isPresent());
    SimMachine idle = run.getSlotsList().get(2);
    List<String> writes = new ArrayList<>();
    idle.addObserver(new SimMachineObserver() {
      @Override
      public void notifySetCurrentState(SimMachine m, SimMachineState old, SimMachineState value) {
        writes.add("state");
      }

      @Override
      public void notifySetRunning(SimMachine m, Boolean old, Boolean value) {
        writes.add("running");
      }

      @Override
      public void notifySetActionLog(SimMachine m, String old, String value) {
        writes.add("log");
      }
    });

    for (int i = 0; i < 2 * SimulationRuns.SLOW_EVERY; i++) {
      runs.tick();
    }

    assertEquals(List.of(), writes);
    new StopSimulation(run.getGemId()).doAction();
    awaitEnd(run);
  }

  @Test
  void aFinishedRunCannotBeStopped() throws InterruptedException {
    prepare();
    Simulation run = start("Quick", 10_000, false, "sortingLine", 0, 0, 2, 10, 1, 0, "COLOR_SORTED", 7);
    awaitEnd(run);
    assertEquals(SimulationState.FINISHED, run.getState());
    new StopSimulation(run.getGemId()).doAction();
    assertEquals(SimulationState.FINISHED, run.getState());
    assertEquals("", run.getFailureReason());
  }

  @Test
  void twoRunsWorkAtOnceEachWithItsOwnSlotsAndResults() throws InterruptedException {
    prepare();
    Simulation a = startFull(1, 1, 1);
    Simulation b = startFull(1, 1, 1);
    waitFor("both first slots to start",
        () -> a.getSlotsList().get(0).getResultGem().isPresent() && b.getSlotsList().get(0).getResultGem().isPresent());

    assertEquals(2, runs.activeCount());
    assertEquals(SimulationState.RUNNING, a.getState());
    assertEquals(SimulationState.RUNNING, b.getState());
    assertNotSame(a.getSlotsList().get(0), b.getSlotsList().get(0));
    assertNotEquals(a.getSimulationId(), b.getSimulationId());
    assertNotEquals(result(a, 0).getGemId(), result(b, 0).getGemId());

    new StopSimulation(a.getGemId()).doAction();
    awaitEnd(a);
    assertEquals(SimulationState.FAILED, a.getState());
    assertEquals(SimulationState.RUNNING, b.getState(), "the other run goes on");
    new StopSimulation(b.getGemId()).doAction();
    awaitEnd(b);
  }

  @Test
  void aRestartRepeatsAnEndedRunWithTheSameSeedAndKeepsTheOldOne() throws InterruptedException {
    prepare();
    Simulation old = start("Flaky", 10_000, true, "", 30, 5, 2, 1, 5, 5, "RANDOM", 99);
    awaitEnd(old);
    String oldLog = old.getSlotsList().get(0).getActionLog();

    new RestartSimulation(old.getGemId()).doAction();
    assertEquals(2, DtpsManager.getSimulationList().size());
    Simulation again = DtpsManager.getSimulationList().get(1);
    awaitEnd(again);

    assertNotSame(old, again);
    assertNotEquals(old.getSimulationId(), again.getSimulationId());
    assertEquals("Flaky", again.getName());
    assertEquals(99, again.getConfig().getRandomSeed());
    assertEquals(old.getState(), again.getState());
    assertEquals(old.getFailureReason(), again.getFailureReason());
    assertEquals(old.getTotalConsumption(), again.getTotalConsumption());
    for (int i = 0; i < old.getSlotsList().size(); i++) {
      boolean started = old.getSlotsList().get(i).getResultGem().isPresent();
      assertEquals(started, again.getSlotsList().get(i).getResultGem().isPresent(), "slot " + i);
      if (!started) {
        continue;
      }
      SimMachineResult o = result(old, i);
      SimMachineResult n = result(again, i);
      assertEquals(o.getProcessedPackagesCount(), n.getProcessedPackagesCount());
      assertEquals(o.getErrorCount(), n.getErrorCount());
      assertEquals(o.getDowntimeMs(), n.getDowntimeMs());
      assertEquals(o.getSimulatedDurationMs(), n.getSimulatedDurationMs());
      assertEquals(o.getConsumption(), n.getConsumption());
    }
    assertEquals(oldLog, old.getSlotsList().get(0).getActionLog(), "the old run is as it was");
  }

  @Test
  void aRunThatWorksCannotBeRestarted() throws InterruptedException {
    prepare();
    Simulation run = startFull(1, 1, 1);
    new RestartSimulation(run.getGemId()).doAction();
    assertEquals(1, DtpsManager.getSimulationList().size());
    new StopSimulation(run.getGemId()).doAction();
    awaitEnd(run);
  }

  @Test
  void runsLeaveTheMonitoredMachinesAndTheStatisticsAlone() throws InterruptedException {
    getBackend().activate();
    new DtpsServerApplication().initEntities();
    runs = new SimulationRuns(new DomainWriter(Runnable::run));
    SimulationRuns.install(runs);
    List<String> before = line();

    Simulation a = startFull(100, 1, 1);
    Simulation b = start("Part", 100, false, "highBay", 0, 0, 2, 10, 1, 1, "COLOR_SORTED", 7);
    awaitEnd(a);
    awaitEnd(b);
    new RestartSimulation(a.getGemId()).doAction();
    Simulation c = DtpsManager.getSimulationList().get(2);
    new StopSimulation(c.getGemId()).doAction();
    awaitEnd(c);

    assertEquals(before, line());
  }

  private static List<String> line() {
    List<String> values = new ArrayList<>();
    for (MonitoringMachine m : MachineRegistry.inLineOrder()) {
      values.add(m.getDisplayName() + "/" + m.getState() + "/" + m.getLastMaintenance());
    }
    GlobalStats stats = DtpsManager.getGlobalStatsList().get(0);
    values.add(stats.getHealthScore() + "/" + stats.getTotalCo2Emissions() + "/" + stats.getTotalEnergyConsumption());
    return values;
  }

  @Test
  void aGripperRunOf1000WorkpiecesAtSpeed10000IsWrittenInUnder3Seconds() throws InterruptedException {
    prepare();
    for (int attempt = 1; attempt <= 3; attempt++) {
      long begin = System.nanoTime();
      Simulation run = start("Many " + attempt, 10_000, false, "vacuumGripper-1", 0, 0, 2, 10, 500, 500,
          "COLOR_SORTED", 1);
      awaitEnd(run);
      long ms = (System.nanoTime() - begin) / 1_000_000;

      assertTrue(ms < 3_000, "attempt " + attempt + " took " + ms + " ms");
      assertEquals(SimulationState.FINISHED, run.getState());
      assertEquals(1000, result(run, 0).getProcessedPackagesCount());
    }
  }
}
