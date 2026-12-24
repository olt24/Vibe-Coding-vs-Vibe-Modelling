package dtps;

import dtps.machines.MachineConfig;
import dtps.machines.MachineRegistry;
import dtps.test_infrastructure.DtpsMockTestSetup;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class SimulationRunTest extends DtpsMockTestSetup {

  private RunHarness harness;

  SimulationRunTest() {
    super(ClientSetup.of(1));
  }

  private RunHarness harness() {
    harness = new RunHarness(this);
    return harness;
  }

  @AfterEach
  void stopWhatStillRuns() {
    if (harness != null) {
      harness.runs.close();
    }
  }

  private static Simulation only() {
    List<Simulation> all = RunHarness.simulations();
    assertEquals(1, all.size());
    return all.get(0);
  }

  private static List<String> names(Simulation run) {
    return run.getSlotsList().stream().map(slot -> slot.getName() + "/" + slot.getConfig().getProcessName()).toList();
  }

  private static List<String> lines(SimMachine slot) {
    return Arrays.asList(slot.getActionLog().split("\n"));
  }

  /** The plant results of a run, without anything that depends on real time. */
  private static List<String> plantResults(Simulation run) {
    List<String> rows = new ArrayList<>();
    rows.add(run.getState() + " " + run.getFailureReason() + " " + run.getTotalConsumption() + " "
        + run.getCountMachines());
    for (SimMachine slot : run.getSlotsList()) {
      if (!slot.getResultGem().isPresent()) {
        rows.add("not started " + slot.getCurrentState());
        continue;
      }
      SimMachineResult r = slot.getResult();
      rows.add(slot.getCurrentState() + " " + r.getProcessedPackagesCount() + " " + r.getErrorCount() + " "
          + r.getDowntimeMs() + " " + r.getSimulatedDurationMs() + " " + r.getConsumption());
    }
    return rows;
  }

  private static void assertResult(SimMachine slot, int processed, long plantMs, long consumption, double throughput) {
    SimMachineResult result = slot.getResult();
    assertEquals(processed, result.getProcessedPackagesCount(), slot.getName());
    assertEquals(0, result.getErrorCount());
    assertEquals(0, result.getDowntimeMs());
    assertEquals(plantMs, result.getSimulatedDurationMs(), slot.getName());
    assertEquals(consumption, result.getConsumption(), slot.getName());
    assertEquals(throughput, result.getThroughput(), 0.1, slot.getName());
    assertEquals(slot.getName(), result.getMachineName());
    assertEquals(String.valueOf(result.getGemId()), result.getSimMachineResultId());
    assertTrue(result.getDuration() >= 1);
  }

  @Test
  void aFullRunStartedByCommandArrivesAtTheClient() {
    RunHarness harness = harness();
    assertTrue(harness.start(new RunHarness.Start().speed(100)));

    Simulation started = only();
    assertEquals(SimulationState.RUNNING, started.getState());
    assertEquals("", started.getFailureReason());
    assertEquals(String.valueOf(started.getGemId()), started.getSimulationId());
    assertTrue(started.getStartTime().matches("\\d{4}-\\d\\d-\\d\\dT\\d\\d:\\d\\d:\\d\\d\\.\\d{3}"),
        started.getStartTime());
    assertTrue(started.isFullSimulation());
    assertEquals("", started.getMachineKeys());
    assertEquals(List.of("sortingLine/sortItem", "vacuumGripper/takeItemOffSortingLine",
        "conveyorBelt/transportItem", "vacuumGripper/takeItemOffConveyorBelt", "multiProcessing/handleItem",
        "highBay/insertItem"), names(started));
    assertEquals("", started.getConfig().getProcessName());

    harness.finish();

    Simulation run = only();
    assertEquals(SimulationState.FINISHED, run.getState());
    assertEquals(144, run.getTotalConsumption());
    assertEquals(24, run.getAvgConsumption());
    assertEquals(6, run.getCountMachines());
    assertTrue(run.getDuration() >= 1);
    List<SimMachine> slots = run.getSlotsList();
    assertResult(slots.get(0), 2, 9_000, 16, 800.0);
    assertResult(slots.get(1), 2, 14_000, 24, 514.3);
    assertResult(slots.get(2), 2, 8_000, 12, 900.0);
    assertResult(slots.get(3), 2, 14_000, 24, 514.3);
    assertResult(slots.get(4), 2, 28_500, 36, 252.6);
    assertResult(slots.get(5), 2, 23_200, 32, 310.3);
    for (SimMachine slot : slots) {
      assertFalse(slot.isRunning());
      assertEquals(SlotState.FINALIZING, slot.getCurrentState());
      assertTrue(lines(slot).get(lines(slot).size() - 1).endsWith("Slot finished: 2 of 2 workpieces processed"));
    }
    assertFalse(((SimVacuumGripper) slots.get(1)).isItemGrabbed());
    SimMultiProcessing processing = (SimMultiProcessing) slots.get(4);
    assertFalse(processing.isOvenLight() || processing.isItemInOven() || processing.isSawRunning());
    assertEquals(TurntablePosition.VACUUM, processing.getTurntablePosition());
    SimHighBay highBay = (SimHighBay) slots.get(5);
    assertEquals(2, highBay.getStoredItems());
    assertEquals(CranePosition.HOME, highBay.getCranePosition());
    assertFalse(highBay.isItemOnCantilever());
  }

  @Test
  void aPartialRunStoresItsKeysUnitsAndADrawnSeed() {
    RunHarness harness = harness();
    assertTrue(harness.start(new RunHarness.Start().partial("highBay,sortingLine").errors(30, 10, 10)
        .order("RANDOM", 0)));
    harness.finish();

    Simulation run = only();
    assertFalse(run.isFullSimulation());
    assertEquals("sortingLine,highBay", run.getMachineKeys());
    assertEquals(List.of("sortingLine/sortItem", "highBay/insertItem"), names(run));
    SimConfig config = run.getConfig();
    assertEquals(0.3, config.getErrorChance());
    assertEquals(0.1, config.getNonRecoverableErrorChance());
    assertEquals(10_000, config.getErrorRecoveryTimeMs());
    assertEquals(PackageOrder.RANDOM, config.getPackageOrder());
    assertTrue(config.getRandomSeed() >= 1);
    for (SimMachine slot : run.getSlotsList()) {
      assertNotEquals(config.getGemId(), slot.getConfig().getGemId());
      assertEquals(config.getRandomSeed(), slot.getConfig().getRandomSeed());
      assertEquals(0.3, slot.getConfig().getErrorChance());
    }
  }

  @Test
  void refusedStartsCreateNothing() {
    RunHarness harness = harness();
    RunHarness.Start blank = new RunHarness.Start();
    blank.name = "  ";

    assertFalse(harness.start(blank));
    assertFalse(harness.start(new RunHarness.Start().workpieces(0, 0)));
    assertFalse(harness.start(new RunHarness.Start().errors(101, 0, 10)));
    assertFalse(harness.start(new RunHarness.Start().partial("")));
    assertFalse(harness.start(new RunHarness.Start().partial("oven")));

    assertTrue(RunHarness.simulations().isEmpty());
    assertTrue(DtpsManager.getSimConfigList().isEmpty());
    getBackend().activate();
    assertTrue(RunHarness.simulations().isEmpty());
    assertTrue(DtpsManager.getSimConfigList().isEmpty());
  }

  @Test
  void aFailureInTheFirstSlotLeavesTheOthersInInit() {
    RunHarness harness = harness();
    harness.start(new RunHarness.Start().workpieces(1, 0).errors(100, 100, 10));
    harness.finish();

    Simulation run = only();
    assertEquals(SimulationState.FAILED, run.getState());
    assertTrue(run.getFailureReason().startsWith("sortingLine: "), run.getFailureReason());
    assertEquals(2, run.getTotalConsumption());
    assertEquals(1, run.getCountMachines());
    SimMachine first = run.getSlots(0);
    assertEquals(SlotState.ERROR, first.getCurrentState());
    assertEquals(0, first.getResult().getProcessedPackagesCount());
    assertEquals(500, first.getResult().getSimulatedDurationMs());
    for (int i = 1; i < 6; i++) {
      assertEquals(SlotState.INIT, run.getSlots(i).getCurrentState());
      assertFalse(run.getSlots(i).getResultGem().isPresent());
      assertFalse(run.getSlots(i).isRunning());
      assertEquals("", run.getSlots(i).getActionLog());
    }
  }

  @Test
  void severalRunsExecuteAtTheSameTime() {
    RunHarness harness = harness();
    harness.start(new RunHarness.Start().speed(100));
    harness.start(new RunHarness.Start().speed(100).partial("sortingLine,highBay").workpieces(2, 3));
    assertTrue(RunHarness.simulations().stream().allMatch(run -> run.getState() == SimulationState.RUNNING));

    harness.finish();

    List<Simulation> both = RunHarness.simulations();
    assertEquals(144, both.get(0).getTotalConsumption());
    assertEquals(120, both.get(1).getTotalConsumption());
    assertEquals(60, both.get(1).getAvgConsumption());
    assertTrue(both.stream().allMatch(run -> run.getState() == SimulationState.FINISHED));
  }

  @Test
  void aRunningRunReportsProgressAndCanOnlyBeStopped() {
    RunHarness harness = harness();
    harness.start(new RunHarness.Start().speed(1).workpieces(50, 50).verbose());
    long id = only().getGemId();

    harness.writeFor(2_300);

    Simulation running = only();
    assertEquals(SimulationState.RUNNING, running.getState());
    assertTrue(running.getDuration() >= 2, "duration " + running.getDuration());
    SimMachine sorting = running.getSlots(0);
    assertTrue(sorting.isRunning());
    assertEquals(SlotState.DETECT_COLOR, sorting.getCurrentState());
    assertTrue(sorting.getActionLog().contains("State DETECT_COLOR"), sorting.getActionLog());
    assertEquals(0, sorting.getResult().getDuration());
    assertFalse(harness.restart(id));
    assertEquals(1, RunHarness.simulations().size());

    long asked = System.nanoTime();
    assertTrue(harness.stop(id));
    harness.finish();

    assertTrue(System.nanoTime() - asked < 1_000_000_000L);
    Simulation stopped = only();
    assertEquals(SimulationState.FAILED, stopped.getState());
    assertEquals("Stopped by user", stopped.getFailureReason());
    assertTrue(stopped.getSlotsList().stream().noneMatch(SimMachine::isRunning));
    SimMachine first = stopped.getSlots(0);
    assertEquals(SlotState.ERROR, first.getCurrentState());
    assertEquals(0, first.getResult().getDuration());
    assertTrue(lines(first).get(lines(first).size() - 1).endsWith("Stopped by user"));
    assertFalse(harness.stop(id));
    assertEquals(SimulationState.FAILED, only().getState());
  }

  @Test
  void aRestartRepeatsTheRunAndKeepsTheOldOne() {
    RunHarness harness = harness();
    harness.start(new RunHarness.Start().speed(1_000).workpieces(5, 5).errors(30, 10, 1).order("RANDOM", 0));
    harness.finish();
    Simulation first = only();
    long id = first.getGemId();
    int seed = first.getConfig().getRandomSeed();
    List<String> results = plantResults(first);
    List<String> log = lines(first.getSlots(0)).stream().map(line -> line.substring(line.indexOf(' ') + 1)).toList();
    String startTime = first.getStartTime();
    long duration = first.getDuration();
    SimulationState ended = first.getState();
    assertFalse(harness.stop(id));
    assertEquals(ended, only().getState());

    assertTrue(harness.restart(id));
    harness.finish();

    List<Simulation> both = RunHarness.simulations();
    assertEquals(2, both.size());
    Simulation again = both.get(1);
    assertNotEquals(id, again.getGemId());
    assertEquals(both.get(0).getName(), again.getName());
    assertEquals(seed, again.getConfig().getRandomSeed());
    assertEquals(results, plantResults(again));
    assertEquals(log, lines(again.getSlots(0)).stream().map(line -> line.substring(line.indexOf(' ') + 1)).toList());
    assertEquals(results, plantResults(both.get(0)));
    assertEquals(startTime, both.get(0).getStartTime());
    assertEquals(duration, both.get(0).getDuration());
  }

  @Test
  void runsLeaveTheMonitoringAlone() {
    getBackend().activate();
    GlobalStatsInitializer.createIfAbsent();
    MachineRegistry.registerIfAbsent(MachineConfig.load("classpath:machines.json"), new Random(1));
    List<String> before = monitoring();
    RunHarness harness = harness();

    harness.start(new RunHarness.Start());
    harness.finish();
    harness.start(new RunHarness.Start().speed(1));
    harness.writeFor(100);
    harness.stop(RunHarness.simulations().get(1).getGemId());
    harness.finish();

    assertEquals(before, monitoring());
    getBackend().activate();
    assertEquals(before, monitoring());
  }

  @Test
  void aThousandWorkpiecesAreSimulatedAndWrittenWithinThreeSeconds() {
    RunHarness harness = harness();
    long began = System.nanoTime();

    harness.start(new RunHarness.Start().partial("vacuumGripper-1").workpieces(500, 500));
    harness.finish();

    long millis = (System.nanoTime() - began) / 1_000_000;
    Simulation run = only();
    assertEquals(SimulationState.FINISHED, run.getState());
    assertEquals(1_000, run.getSlots(0).getResult().getProcessedPackagesCount());
    assertEquals(7_000_000, run.getSlots(0).getResult().getSimulatedDurationMs());
    assertTrue(millis < 3_000, millis + " ms");
  }

  private static List<String> monitoring() {
    List<String> rows = new ArrayList<>();
    for (MonitoringMachine m : MachineRegistry.inLineOrder()) {
      rows.add(m.getDisplayName() + " " + m.getState() + " " + m.getTemperature() + " " + m.getRpm() + " "
          + m.getLastMaintenance() + " " + m.getMaintenanceDue());
    }
    GlobalStats stats = DtpsManager.getGlobalStatsList().get(0);
    rows.add(stats.getHealthScore() + " " + stats.getTotalCo2Emissions() + " " + stats.getTotalEnergyConsumption());
    return rows;
  }
}
