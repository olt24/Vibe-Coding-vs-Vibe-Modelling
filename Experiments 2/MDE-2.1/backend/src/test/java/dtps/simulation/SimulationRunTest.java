/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.EnumSource;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.logging.Level;
import java.util.logging.Logger;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Whole runs in real time, with the acceptance criteria AC-5 to AC-8 within the tolerances of
 * SRS chapter 7: counts and plant durations exact, consumption within 1 Wh, throughput
 * within 0.1 and real durations within 10 % or 1 s, whichever is larger.
 */
class SimulationRunTest {

  static final List<SlotKey> NONE = List.of();

  static RunConfig full(int speed, double chance, double nonRecoverable, int red, int blue) {
    return new RunConfig(true, NONE, speed, chance, nonRecoverable, 2, 10_000, 7, red, blue,
        PackageOrder.COLOR_SORTED, false);
  }

  static RunConfig partial(int speed, double chance, double nonRecoverable, int red, int blue, SlotKey... slots) {
    return new RunConfig(false, List.of(slots), speed, chance, nonRecoverable, 2, 10_000, 7, red, blue,
        PackageOrder.COLOR_SORTED, false);
  }

  /** A run that has ended, with the real milliseconds it took. */
  record Ended(SimulationRun run, RunSummary summary, long realMs, RecordingObserver observer) {
  }

  static Ended complete(RunConfig config) throws InterruptedException {
    RecordingObserver observer = new RecordingObserver();
    long start = System.nanoTime();
    SimulationRun run = SimulationRun.start(config, observer);
    assertTrue(run.awaitEnd(30_000), "the run did not end");
    return new Ended(run, run.summary(), (System.nanoTime() - start) / 1_000_000, observer);
  }

  private static void assertAbout(long expectedMs, long actualMs) {
    long tolerance = Math.max(expectedMs / 10, 1_000);
    assertTrue(Math.abs(actualMs - expectedMs) <= tolerance, "about " + expectedMs + " ms, was " + actualMs);
  }

  private static void assertResult(SlotSnapshot slot, int processed, long plantMs, long consumption,
                                   double throughput) {
    SlotResult result = slot.result();
    assertEquals(processed, result.processedPackagesCount(), slot.slot().key());
    assertEquals(plantMs, result.simulatedDurationMs(), slot.slot().key());
    assertEquals(consumption, result.consumption(), 1, slot.slot().key());
    assertEquals(throughput, result.throughput(), 0.1, slot.slot().key());
  }

  @Test
  void ac5AFullRunOfOneRedAndOneBlueWorkpiece() throws InterruptedException {
    Ended ended = complete(full(100, 0, 0, 1, 1));
    RunSummary run = ended.summary();

    assertEquals(RunState.FINISHED, run.state());
    assertEquals("", run.failureReason());
    assertAbout(1_000, ended.realMs());
    assertEquals(1, run.duration(), "at least 1 s");
    assertResult(run.slot(SlotKey.SORTING_LINE), 2, 9_000, 16, 800.0);
    assertResult(run.slot(SlotKey.VACUUM_GRIPPER_1), 2, 14_000, 24, 514.3);
    assertResult(run.slot(SlotKey.CONVEYOR_BELT), 2, 8_000, 12, 900.0);
    assertResult(run.slot(SlotKey.VACUUM_GRIPPER_2), 2, 14_000, 24, 514.3);
    assertResult(run.slot(SlotKey.MULTI_PROCESSING), 2, 28_500, 36, 252.6);
    assertResult(run.slot(SlotKey.HIGH_BAY), 2, 23_200, 32, 310.3);
    for (SlotSnapshot slot : run.slots()) {
      assertEquals(0, slot.result().errorCount());
      assertEquals(0, slot.result().downtimeMs());
      assertEquals(SlotState.FINALIZING, slot.currentState());
      assertFalse(slot.running());
      assertEquals(1, slot.duration());
    }
    assertEquals(144, run.totalConsumption(), 1);
    assertEquals(24, run.avgConsumption(), 1);
    assertEquals(6, run.countMachines());
  }

  @Test
  void ac6APartialRunWorksItsSlotsSideBySide() throws InterruptedException {
    Ended ended = complete(partial(10, 0, 0, 2, 3, SlotKey.HIGH_BAY, SlotKey.SORTING_LINE));
    RunSummary run = ended.summary();

    assertEquals(RunState.FINISHED, run.state());
    // the longer slot alone: one after the other would take about 8 s
    assertAbout(6_000, ended.realMs());
    assertTrue(ended.realMs() < 7_500, "the slots worked one after another: " + ended.realMs());
    assertResult(run.slot(SlotKey.SORTING_LINE), 5, 21_000, 40, 857.1);
    assertResult(run.slot(SlotKey.HIGH_BAY), 5, 59_600, 80, 302.0);
    assertEquals(2, run.slot(SlotKey.SORTING_LINE).duration(), 1, "2.1 s in whole seconds");
    assertEquals(5, run.slot(SlotKey.HIGH_BAY).duration(), 1);
    assertEquals(120, run.totalConsumption(), 1);
    assertEquals(60, run.avgConsumption(), 1);
    assertEquals(2, run.countMachines());
    assertEquals(2, ended.run().logText(SlotKey.SORTING_LINE).lines().filter(l -> l.contains("Tool swap")).count());
  }

  @Test
  void ac7AFullRunEndsWithItsFirstSlot() throws InterruptedException {
    Ended ended = complete(full(1, 1, 1, 1, 0));
    RunSummary run = ended.summary();

    assertEquals(RunState.FAILED, run.state());
    assertTrue(List.of("sortingLine: Component broke down, maintenance required", "sortingLine: Not enough power")
        .contains(run.failureReason()), run.failureReason());
    assertAbout(500, ended.realMs());
    SlotSnapshot sorting = run.slot(SlotKey.SORTING_LINE);
    assertEquals(new SlotResult(0, 0, 0, 500, 2, 0), sorting.result());
    assertEquals(SlotState.ERROR, sorting.currentState());
    assertEquals(1, sorting.duration());
    for (SlotSnapshot other : run.slots().subList(1, 6)) {
      assertEquals(SlotState.INIT, other.currentState());
      assertFalse(other.started(), other.slot().key());
      assertEquals("", ended.run().logText(other.slot()));
    }
    assertEquals(2, run.totalConsumption());
    assertEquals(2, run.avgConsumption());
    assertEquals(1, run.countMachines());
  }

  @Test
  void ac8RetriesAndRecoveryTakeTheirTimeBySpeed() throws InterruptedException {
    Ended ended = complete(partial(100, 1, 0, 1, 0, SlotKey.CONVEYOR_BELT));
    RunSummary run = ended.summary();

    assertEquals(RunState.FAILED, run.state());
    assertTrue(List.of("conveyorBelt: Recalibration needed", "conveyorBelt: Overheated")
        .contains(run.failureReason()), run.failureReason());
    assertEquals(new SlotResult(0, 3, 30_000, 1_500, 12, 0), run.slot(SlotKey.CONVEYOR_BELT).result());
    assertAbout(315, ended.realMs());
    assertTrue(ended.realMs() >= 300, "recovery is plant time and takes real time: " + ended.realMs());
  }

  @Test
  void whileAFullRunWorksOnItsFirstSlotTheOthersWait() throws InterruptedException {
    RecordingObserver observer = new RecordingObserver();
    SimulationRun run = SimulationRun.start(full(1, 0, 0, 1, 0), observer);
    try {
      observer.await(SlotSnapshot::running);
      RunSummary now = run.summary();

      assertEquals(RunState.RUNNING, now.state());
      assertEquals(6, now.countMachines());
      assertEquals(0, now.duration());
      assertTrue(now.slot(SlotKey.SORTING_LINE).running());
      for (SlotSnapshot other : now.slots().subList(1, 6)) {
        assertEquals(SlotState.INIT, other.currentState());
        assertFalse(other.running());
        assertNull(other.result());
      }
    } finally {
      run.stop();
      assertTrue(run.awaitEnd(2_000));
    }
  }

  @Test
  void theObserverHearsEveryEventInOrderOnOneThreadAndTheEndLast() throws InterruptedException {
    Ended ended = complete(partial(10_000, 0, 0, 1, 0, SlotKey.CONVEYOR_BELT));
    List<Object> calls = ended.observer().calls;

    // the start, three transitions with the end line before the last report, and the end
    assertEquals(6, calls.size(), calls.toString());
    assertTrue(calls.get(0) instanceof SlotSnapshot first && first.running());
    assertEquals(SlotState.INIT, ((SlotSnapshot) calls.get(1)).currentState());
    assertEquals(SlotState.TRANSPORT_ITEM, ((SlotSnapshot) calls.get(2)).currentState());
    String line = (String) calls.get(3);
    assertTrue(line.matches("conveyorBelt: \\d\\d:\\d\\d:\\d\\d\\.\\d{3} Finished: 1 workpieces processed"), line);
    assertEquals(ended.run().logText(SlotKey.CONVEYOR_BELT), line.substring("conveyorBelt: ".length()));
    assertFalse(((SlotSnapshot) calls.get(4)).running());
    assertEquals(ended.summary(), calls.get(5));
    assertTrue(ended.observer().thread.startsWith("simulation-"));
  }

  @Test
  void aThrowingObserverDoesNotDisturbTheRun() throws InterruptedException {
    Logger engine = Logger.getLogger(SimulationRun.class.getName());
    Level before = engine.getLevel();
    engine.setLevel(Level.OFF);
    try {
      List<String> heard = new ArrayList<>();
      SimulationRun run = SimulationRun.start(partial(10_000, 0, 0, 2, 0, SlotKey.CONVEYOR_BELT), new RunObserver() {
        @Override
        public void slotChanged(SlotSnapshot slot) {
          throw new IllegalStateException("broken observer");
        }

        @Override
        public void runEnded(RunSummary summary) {
          heard.add("end " + summary.state());
          throw new AssertionError("broken at the end too");
        }
      });

      assertTrue(run.awaitEnd(5_000));
      assertEquals(RunState.FINISHED, run.summary().state());
      assertEquals(2, run.summary().slot(SlotKey.CONVEYOR_BELT).result().processedPackagesCount());
      assertEquals(List.of("end FINISHED"), heard);
    } finally {
      engine.setLevel(before);
    }
  }

  /** The slot's own clock when it failed: plant time and downtime. */
  private static long failedAt(SlotSnapshot slot) {
    return slot.result().simulatedDurationMs() + slot.result().downtimeMs();
  }

  @Test
  void aPartialRunFailsWithTheFailureThatCameFirstInPlantTime() throws InterruptedException {
    SlotKey[] slots = {SlotKey.SORTING_LINE, SlotKey.CONVEYOR_BELT, SlotKey.HIGH_BAY};
    int laterInLineFirst = 0;
    for (long seed = 1; seed <= 12; seed++) {
      RunConfig config = new RunConfig(false, List.of(slots), 10_000, 0.3, 1, 0, 0, seed, 20, 0,
          PackageOrder.COLOR_SORTED, false);
      RunSummary run = complete(config).summary();
      SlotSnapshot first = run.slots().stream()
          .min(Comparator.comparingLong(SimulationRunTest::failedAt).thenComparing(SlotSnapshot::slot))
          .orElseThrow();

      assertEquals(RunState.FAILED, run.state());
      assertTrue(run.failureReason().startsWith(first.slot().machineName() + ": "),
          "seed " + seed + ": " + run.failureReason() + " but first was " + first);
      if (first.slot() != SlotKey.SORTING_LINE) {
        laterInLineFirst++;
      }
    }
    assertTrue(laterInLineFirst > 0, "the seeds never made a later slot fail first");
  }

  @Test
  void theOtherSlotsOfAPartialRunGoOnAfterAFailure() throws InterruptedException {
    // a seed, found in plant time, for which the belt fails and the high bay does not
    long seed = 0;
    RunConfig config = null;
    for (long candidate = 1; config == null && candidate < 500; candidate++) {
      RunConfig tried = new RunConfig(false, List.of(SlotKey.CONVEYOR_BELT, SlotKey.HIGH_BAY), 10_000, 0.03, 1, 0,
          0, candidate, 5, 0, PackageOrder.COLOR_SORTED, false);
      if (fails(tried, SlotKey.CONVEYOR_BELT) && !fails(tried, SlotKey.HIGH_BAY)) {
        config = tried;
        seed = candidate;
      }
    }
    assertNotEquals(0, seed);

    RunSummary run = complete(config).summary();

    assertEquals(RunState.FAILED, run.state());
    assertTrue(run.failureReason().startsWith("conveyorBelt: "));
    assertEquals(5, run.slot(SlotKey.HIGH_BAY).result().processedPackagesCount());
    assertEquals(SlotState.FINALIZING, run.slot(SlotKey.HIGH_BAY).currentState());
    assertEquals(2, run.countMachines());
  }

  private static boolean fails(RunConfig config, SlotKey slot) {
    SlotProcess process = new SlotProcess(slot, config, Batch.of(config.redPackagesCount(), 0,
        config.packageOrder(), config.randomSeed()), line -> {
    });
    process.start(0);
    while (process.running()) {
      process.handleEvent();
    }
    return process.failureMessage() != null;
  }

  @ParameterizedTest
  @EnumSource(value = SlotKey.class, names = {"VACUUM_GRIPPER_1", "VACUUM_GRIPPER_2"})
  void aFailingGripperIsNamedWithoutItsNumber(SlotKey gripper) throws InterruptedException {
    RunSummary run = complete(partial(10_000, 1, 1, 1, 0, gripper)).summary();

    assertTrue(run.failureReason().matches("vacuumGripper: (Not enough power|Component broke down, maintenance required)"),
        run.failureReason());
  }

  @Test
  void theAverageConsumptionIsRoundedDown() throws InterruptedException {
    // one workpiece each: 8, 12 and 6 Wh, so 26 Wh over 3 machines, 8.67 on average
    RunSummary run = complete(partial(10_000, 0, 0, 1, 0, SlotKey.SORTING_LINE, SlotKey.VACUUM_GRIPPER_1,
        SlotKey.CONVEYOR_BELT)).summary();

    assertEquals(26, run.totalConsumption());
    assertEquals(3, run.countMachines());
    assertEquals(8, run.avgConsumption());
  }

  @Test
  void aRunThatHasEndedCannotBeStopped() throws InterruptedException {
    Ended ended = complete(partial(10_000, 0, 0, 1, 0, SlotKey.CONVEYOR_BELT));

    assertFalse(ended.run().stop());
    assertEquals(ended.summary(), ended.run().summary());
    assertEquals(RunState.FINISHED, ended.run().summary().state());
  }
}
