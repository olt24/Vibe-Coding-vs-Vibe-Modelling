/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.simulation.SimulationRunTest.Ended;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;
import org.junit.jupiter.params.provider.ValueSource;

import java.util.ArrayList;
import java.util.List;

import static dtps.simulation.SimulationRunTest.complete;
import static dtps.simulation.SimulationRunTest.full;
import static dtps.simulation.SimulationRunTest.partial;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Reproducibility (SIM-11, PER-3), speed (PER-4), stopping (MOD-7) and the log limit. */
class SimulationRunLimitsTest {

  /** Everything of a run that must not depend on the speed, as one text per line. */
  private static String plantResults(RunSummary run) {
    StringBuilder text = new StringBuilder(run.state() + " " + run.failureReason() + " " + run.totalConsumption()
        + " Wh " + run.countMachines() + " machines " + run.avgConsumption() + " Wh average");
    for (SlotSnapshot slot : run.slots()) {
      text.append('\n').append(slot.slot().key()).append(' ').append(slot.currentState()).append(' ')
          .append(slot.result()).append(' ').append(slot.internals());
    }
    return text.toString();
  }

  /** The action log without its times. */
  private static List<String> untimed(SimulationRun run, SlotKey slot) {
    return run.logText(slot).lines().map(line -> line.replaceFirst("^\\d\\d:\\d\\d:\\d\\d\\.\\d{3} ", "")).toList();
  }

  private static RunConfig errors(boolean fullRun, int speed, long seed, double chance, double nonRecoverable,
                                  int retries) {
    return new RunConfig(fullRun, fullRun ? null : List.of(SlotKey.values()), speed, chance, nonRecoverable,
        retries, 1_000, seed, 5, 5, PackageOrder.RANDOM, true);
  }

  /**
   * Equal seeds at speed 1,000 and 10,000. The first line is the setup of AC-9, which fails
   * early; the others get far enough for many draws, and finish or fail.
   */
  @ParameterizedTest
  @CsvSource({"true,42,0.3,0.1,2", "false,42,0.3,0.1,2", "true,42,0.03,0.0,5", "false,42,0.03,0.0,5",
      "true,7,0.05,0.05,3", "false,7,0.05,0.05,3"})
  void equalSeedsGiveEqualPlantResultsAtEverySpeed(boolean fullRun, long seed, double chance,
                                                   double nonRecoverable, int retries) throws InterruptedException {
    Ended slow = complete(errors(fullRun, 1_000, seed, chance, nonRecoverable, retries));
    Ended fast = complete(errors(fullRun, 10_000, seed, chance, nonRecoverable, retries));

    assertEquals(plantResults(slow.summary()), plantResults(fast.summary()));
    for (SlotSnapshot slot : slow.summary().slots()) {
      assertEquals(untimed(slow.run(), slot.slot()), untimed(fast.run(), slot.slot()), slot.slot().key());
    }
    // an error happened, so random draws were compared; a non-recoverable one is not counted
    assertTrue(slow.summary().state() == RunState.FAILED
            || slow.summary().slots().stream().anyMatch(s -> s.started() && s.result().errorCount() > 0),
        "no errors, so nothing random was compared: " + slow.summary());
  }

  @Test
  void anotherSeedGivesOtherResults() throws InterruptedException {
    assertFalse(plantResults(complete(errors(false, 10_000, 1, 0.05, 0, 5)).summary())
        .equals(plantResults(complete(errors(false, 10_000, 2, 0.05, 0, 5)).summary())));
  }

  /** PER-4: 7,000 s of plant time at speed 10,000 in under 3 s, also with every line logged. */
  @ParameterizedTest
  @ValueSource(booleans = {false, true})
  void aGripperProcesses1000WorkpiecesAtSpeed10000InUnder3Seconds(boolean verbose) throws InterruptedException {
    RunConfig config = new RunConfig(false, List.of(SlotKey.VACUUM_GRIPPER_1), 10_000, 0, 0, 2, 10_000, 1,
        500, 500, PackageOrder.COLOR_SORTED, verbose);

    Ended ended = complete(config);

    SlotResult result = ended.summary().slot(SlotKey.VACUUM_GRIPPER_1).result();
    assertEquals(1000, result.processedPackagesCount());
    assertEquals(7_000_000, result.simulatedDurationMs());
    assertTrue(ended.realMs() >= 700, "7,000 s of plant time cannot take less: " + ended.realMs());
    assertTrue(ended.realMs() < 3_000, "took " + ended.realMs() + " ms");
  }

  /** Stops a run after a while and returns the milliseconds until it had ended. */
  private static long stopAfter(SimulationRun run, long afterMs) throws InterruptedException {
    Thread.sleep(afterMs);
    long start = System.nanoTime();
    assertTrue(run.stop());
    assertTrue(run.awaitEnd(5_000));
    return (System.nanoTime() - start) / 1_000_000;
  }

  @ParameterizedTest
  @CsvSource({"1,50", "10000,100000"})
  void aStopEndsTheRunWithinOneSecondAtAnySpeed(int speed, int workpiecesOfEachColour) throws InterruptedException {
    RecordingObserver observer = new RecordingObserver();
    SimulationRun run = SimulationRun.start(full(speed, 0, 0, workpiecesOfEachColour, workpiecesOfEachColour),
        observer);

    observer.await(SlotSnapshot::running);
    long tookMs = stopAfter(run, 300);

    assertTrue(tookMs < 1_000, "stopping took " + tookMs + " ms");
    RunSummary summary = run.summary();
    assertEquals(RunState.FAILED, summary.state());
    assertEquals("Stopped by user", summary.failureReason());
    assertEquals(1, summary.countMachines(), "only the first slot started");
    assertEquals(1, summary.duration());
    SlotSnapshot sorting = summary.slot(SlotKey.SORTING_LINE);
    assertEquals(SlotState.ERROR, sorting.currentState());
    assertFalse(sorting.running());
    assertEquals(0, sorting.duration());
    assertTrue(sorting.realDurationMs() >= 250, "real time until the stop: " + sorting.realDurationMs());
    assertTrue(run.logText(SlotKey.SORTING_LINE).endsWith(" Stopped by user"));
    assertEquals(summary, observer.calls.get(observer.calls.size() - 1));
    int calls = observer.calls.size();
    Thread.sleep(150);
    assertEquals(calls, observer.calls.size(), "nothing happens after the end");
  }

  @Test
  void theResultsAStopFindsAreKept() throws InterruptedException {
    // at speed 10 the first transition, 500 ms plant and 500 ms of tool swap, takes 100 ms
    RecordingObserver observer = new RecordingObserver();
    SimulationRun run = SimulationRun.start(partial(10, 0, 0, 5, 0, SlotKey.SORTING_LINE), observer);

    observer.await(slot -> slot.result().simulatedDurationMs() >= 1_000);
    stopAfter(run, 50);

    SlotResult result = run.summary().slot(SlotKey.SORTING_LINE).result();
    assertTrue(result.simulatedDurationMs() >= 1_000, result.toString());
    assertTrue(result.simulatedDurationMs() <= 10_000, result.toString());
    assertTrue(result.consumption() >= 2, result.toString());
    assertEquals(result.consumption(), run.summary().totalConsumption());
  }

  @Test
  void aStopDuringRecoveryKeepsTheErrorAndAddsNoDowntime() throws InterruptedException {
    // the first transition fails after 500 ms; the recovery of 10 s is then waited for
    RecordingObserver observer = new RecordingObserver();
    SimulationRun run = SimulationRun.start(partial(1, 1, 0, 1, 0, SlotKey.CONVEYOR_BELT), observer);

    observer.await(slot -> slot.result().errorCount() == 1);
    long tookMs = stopAfter(run, 200);

    assertTrue(tookMs < 1_000);
    assertEquals(new SlotResult(0, 1, 0, 500, 2, 0), run.summary().slot(SlotKey.CONVEYOR_BELT).result());
    assertEquals("Stopped by user", run.summary().failureReason());
  }

  @Test
  void theStopIsLoggedOnceOnTheLastSlotInLineOrderThatWasStillRunning() throws InterruptedException {
    // at speed 2 the belt, last in line of the three, is done after 2 s and the gripper after
    // 3.5 s; the sorting line, done after 2.25 s, may or may not still run
    RecordingObserver observer = new RecordingObserver();
    SimulationRun run = SimulationRun.start(partial(2, 0, 0, 1, 0, SlotKey.CONVEYOR_BELT,
        SlotKey.VACUUM_GRIPPER_1, SlotKey.SORTING_LINE), observer);

    observer.await(slot -> slot.slot() == SlotKey.CONVEYOR_BELT && !slot.running());
    stopAfter(run, 0);

    List<SlotKey> logged = new ArrayList<>();
    for (SlotSnapshot slot : run.summary().slots()) {
      long lines = run.logText(slot.slot()).lines().filter(l -> l.endsWith("Stopped by user")).count();
      assertTrue(lines <= 1);
      if (lines == 1) {
        logged.add(slot.slot());
      }
    }
    assertEquals(List.of(SlotKey.VACUUM_GRIPPER_1), logged, "the last in line that was still running");
    assertEquals(SlotState.FINALIZING, run.summary().slot(SlotKey.CONVEYOR_BELT).currentState(),
        "a slot that had finished keeps its state");
    assertEquals(SlotState.ERROR, run.summary().slot(SlotKey.VACUUM_GRIPPER_1).currentState());
    assertEquals(3, run.summary().countMachines());
  }

  @Test
  void aVerboseRunKeepsAtMost400LinesPerSlot() throws InterruptedException {
    RunConfig config = new RunConfig(true, null, 10_000, 0, 0, 2, 0, 1, 50, 50, PackageOrder.COLOR_SORTED, true);

    Ended ended = complete(config);

    assertEquals(RunState.FINISHED, ended.summary().state());
    for (SlotKey slot : SlotKey.values()) {
      List<String> lines = ended.run().logText(slot).lines().toList();
      assertEquals(400, lines.size(), slot.key());
      // 100 workpieces: a start and every state each, any extra-time lines and the end
      long written = 100L * (1 + slot.transitions().size()) + extraLines(slot) + 1;
      assertEquals(written - 399 + " lines skipped", lines.get(0), slot.key());
      assertTrue(lines.get(399).endsWith("Finished: 100 workpieces processed"), lines.get(399));
    }
  }

  /** Tool swaps or surcharges that 50 red and then 50 blue workpieces cause. */
  private static int extraLines(SlotKey slot) {
    if (slot == SlotKey.SORTING_LINE) {
      return 2;
    }
    return slot == SlotKey.MULTI_PROCESSING || slot == SlotKey.HIGH_BAY ? 50 : 0;
  }
}
