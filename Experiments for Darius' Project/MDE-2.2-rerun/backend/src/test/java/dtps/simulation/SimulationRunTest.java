/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.machines.LineMachine;
import org.junit.jupiter.api.Test;

import java.time.Duration;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.TreeSet;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

import static dtps.machines.LineMachine.CONVEYOR_BELT;
import static dtps.machines.LineMachine.HIGH_BAY;
import static dtps.machines.LineMachine.SORTING_LINE;
import static dtps.machines.LineMachine.VACUUM_GRIPPER_1;
import static dtps.simulation.EngineTestSupport.awaitEnd;
import static dtps.simulation.EngineTestSupport.config;
import static dtps.simulation.EngineTestSupport.finish;
import static dtps.simulation.EngineTestSupport.start;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Runs with the acceptance values of SRS chapter 7 and the behaviour of chapter 4. */
class SimulationRunTest {

  /** Tolerances of chapter 7: consumption ±1 Wh, throughput ±0.1 pkg/h; counts and plant times exact. */
  private static void assertSlot(RunSnapshot run, LineMachine slot, int processed, long plantMs, int wattHours,
      double throughput) {
    SlotResult result = run.slot(slot).result();
    assertEquals(processed, result.processedPackagesCount(), slot + " processed");
    assertEquals(plantMs, result.simulatedDurationMs(), slot + " plant duration");
    assertEquals(wattHours, result.consumptionWh(), 1, slot + " consumption");
    assertEquals(throughput, result.throughput(), 0.1, slot + " throughput");
    assertEquals(0, result.errorCount(), slot + " errors");
    assertEquals(0, result.downtimeMs(), slot + " downtime");
  }

  /** Real durations ±10 % or ±1 s, whichever is larger. */
  private static void assertAbout(double expectedSeconds, long actualMs) {
    double allowed = Math.max(1, expectedSeconds * 0.1);
    assertEquals(expectedSeconds, actualMs / 1000.0, allowed, "real duration");
  }

  private static long millisOf(Runnable action) {
    long before = System.nanoTime();
    action.run();
    return (System.nanoTime() - before) / 1_000_000;
  }

  private static long run(SimulationRun run, Duration timeout) throws InterruptedException {
    long before = System.nanoTime();
    run.start();
    awaitEnd(run, timeout);
    return (System.nanoTime() - before) / 1_000_000;
  }

  @Test
  void fullRunOfOneRedAndOneBlueWorkpiece() throws InterruptedException {
    SimulationRun run = new SimulationRun(config().speed(100).full(), new RunObserver() { });
    long realMs = run(run, Duration.ofSeconds(10));

    RunSnapshot result = run.snapshot();
    assertEquals(RunState.FINISHED, result.state());
    assertEquals("", result.failureReason());
    assertSlot(result, SORTING_LINE, 2, 9_000, 16, 800.0);
    assertSlot(result, VACUUM_GRIPPER_1, 2, 14_000, 24, 514.3);
    assertSlot(result, CONVEYOR_BELT, 2, 8_000, 12, 900.0);
    assertSlot(result, LineMachine.VACUUM_GRIPPER_2, 2, 14_000, 24, 514.3);
    assertSlot(result, LineMachine.MULTI_PROCESSING, 2, 28_500, 36, 252.6);
    assertSlot(result, HIGH_BAY, 2, 23_200, 32, 310.3);
    assertEquals(144, result.totalConsumption(), 1);
    assertEquals(24, result.avgConsumption(), 1);
    assertEquals(6, result.countMachines());
    assertAbout(1, realMs);
    assertTrue(result.durationSeconds() >= 1);
    for (SlotSnapshot slot : result.slots()) {
      assertEquals(SimState.FINALIZING, slot.state(), "I-17");
      assertEquals(false, slot.running());
      assertTrue(slot.result().durationSeconds() >= 1);
    }
    assertEquals(2, result.slot(HIGH_BAY).internals().storedItems());

    assertEquals(3, run.log(SORTING_LINE).lines().size(), "two tool swaps and the end");
    assertEquals(1, run.log(VACUUM_GRIPPER_1).lines().size());
    assertEquals(2, run.log(LineMachine.MULTI_PROCESSING).lines().size(), "one surcharge and the end");
    assertTrue(run.log(LineMachine.MULTI_PROCESSING).lines().get(0).contains("surcharge for RED"));
    assertTrue(run.log(HIGH_BAY).lines().get(0).contains("surcharge for BLUE"));
  }

  @Test
  void partialRunOfSortingLineAndHighBay() throws InterruptedException {
    SimulationRun run = new SimulationRun(
        config().speed(10).workpieces(2, 3, PackageOrder.COLOR_SORTED).partial(SORTING_LINE, HIGH_BAY),
        new RunObserver() { });
    long realMs = run(run, Duration.ofSeconds(20));

    RunSnapshot result = run.snapshot();
    assertEquals(RunState.FINISHED, result.state());
    assertSlot(result, SORTING_LINE, 5, 21_000, 40, 857.1);
    assertSlot(result, HIGH_BAY, 5, 59_600, 80, 302.0);
    assertEquals(120, result.totalConsumption(), 1);
    assertEquals(60, result.avgConsumption(), 1);
    assertEquals(2, result.countMachines());
    assertAbout(6, realMs);
    assertEquals(2, run.log(SORTING_LINE).lines().stream().filter(line -> line.contains("Tool swap")).count());
  }

  @Test
  void aNonRecoverableErrorEndsAFullRunInItsFirstSlot() throws InterruptedException {
    RunSnapshot result = finish(config().speed(1000).workpieces(1, 0, PackageOrder.COLOR_SORTED)
        .errors(1.0, 1.0).full()).snapshot();

    assertEquals(RunState.FAILED, result.state());
    assertTrue(List.of("sortingLine: Component broke down, maintenance required",
        "sortingLine: Not enough power").contains(result.failureReason()), result.failureReason());
    assertSlot(result, SORTING_LINE, 0, 500, 2, 0);
    assertEquals(SimState.ERROR, result.slot(SORTING_LINE).state());
    for (SlotSnapshot slot : result.slots().subList(1, 6)) {
      assertEquals(SimState.INIT, slot.state());
      assertNull(slot.result());
    }
    assertEquals(2, result.totalConsumption());
    assertEquals(1, result.countMachines());
    assertEquals(2, result.avgConsumption());
  }

  @Test
  void recoverableErrorsBecomePermanentAfterTheRetries() throws InterruptedException {
    SimulationRun run = new SimulationRun(config().speed(100).workpieces(1, 0, PackageOrder.COLOR_SORTED)
        .errors(1.0, 0).recovery(2, 10_000).partial(CONVEYOR_BELT), new RunObserver() { });
    long realMs = run(run, Duration.ofSeconds(10));

    RunSnapshot result = run.snapshot();
    assertEquals(RunState.FAILED, result.state());
    assertTrue(List.of("conveyorBelt: Recalibration needed", "conveyorBelt: Overheated")
        .contains(result.failureReason()), result.failureReason());
    SlotResult belt = result.slot(CONVEYOR_BELT).result();
    assertEquals(3, belt.errorCount());
    assertEquals(30_000, belt.downtimeMs());
    assertEquals(1_500, belt.simulatedDurationMs());
    assertEquals(12, belt.consumptionWh(), 1);
    assertEquals(0, belt.processedPackagesCount());
    assertEquals(0.0, belt.throughput());
    assertAbout(0.3, realMs);
    List<String> log = run.log(CONVEYOR_BELT).lines();
    assertEquals(3, log.stream().filter(line -> line.contains(" Error: ")).count());
    assertEquals(2, log.stream().filter(line -> line.contains(" Retry ")).count());
    assertEquals(1, log.stream().filter(line -> line.contains(" Fatal error: ")).count());
    assertTrue(log.get(log.size() - 1).contains("Slot failed: conveyorBelt"));
  }

  /** The slot's machine name in failure reasons (MOD-6), in line order. */
  private static final List<String> FAILURE_NAMES = List.of(
      "sortingLine", "vacuumGripper", "conveyorBelt", "vacuumGripper", "multiProcessing", "highBay");

  /** The reasons of failed runs of one slot over many seeds. */
  private static Set<String> failureReasons(LineMachine slot, double nonRecoverableShare)
      throws InterruptedException {
    Set<String> reasons = new TreeSet<>();
    for (long seed = 1; seed <= 20; seed++) {
      RunSnapshot result = finish(config().speed(100_000).seed(seed).workpieces(1, 0, PackageOrder.COLOR_SORTED)
          .errors(1.0, nonRecoverableShare).recovery(0, 1_000).partial(slot)).snapshot();
      assertEquals(RunState.FAILED, result.state());
      reasons.add(result.failureReason());
    }
    return reasons;
  }

  @Test
  void everySlotNamesItselfAndOneOfItsTwoMessagesOfEachKind() throws InterruptedException {
    for (LineMachine slot : LineMachine.values()) {
      String name = FAILURE_NAMES.get(slot.ordinal());
      assertEquals(Set.of(name + ": Recalibration needed", name + ": Overheated"), failureReasons(slot, 0));
      assertEquals(Set.of(name + ": Component broke down, maintenance required", name + ": Not enough power"),
          failureReasons(slot, 1));
    }
  }

  @Test
  void withoutRetriesTheFirstRecoverableErrorFailsAfterItsRecovery() throws InterruptedException {
    SimulationRun run = finish(config().speed(100_000).workpieces(3, 0, PackageOrder.COLOR_SORTED)
        .errors(1.0, 0).recovery(0, 4_000).partial(CONVEYOR_BELT));

    SlotResult belt = run.snapshot().slot(CONVEYOR_BELT).result();
    assertEquals(RunState.FAILED, run.snapshot().state());
    assertEquals(1, belt.errorCount());
    assertEquals(4_000, belt.downtimeMs());
    assertEquals(500, belt.simulatedDurationMs());
    assertTrue(run.log(CONVEYOR_BELT).lines().stream().noneMatch(line -> line.contains(" Retry ")));
  }

  @Test
  void aNonRecoverableErrorFailsAtOnceWithoutRetryOrDowntime() throws InterruptedException {
    SimulationRun run = finish(config().speed(100_000).errors(1.0, 1.0).recovery(5, 4_000)
        .partial(CONVEYOR_BELT));

    SlotResult belt = run.snapshot().slot(CONVEYOR_BELT).result();
    assertEquals(0, belt.errorCount(), "a fatal error is not counted as an error to recover from");
    assertEquals(0, belt.downtimeMs());
    assertEquals(500, belt.simulatedDurationMs());
    List<String> log = run.log(CONVEYOR_BELT).lines();
    assertEquals(2, log.size(), log.toString());
    assertTrue(log.get(0).contains(" Fatal error: "), log.get(0));
    assertTrue(log.get(1).contains("Slot failed: conveyorBelt: "), log.get(1));
  }

  @Test
  void recoveredErrorsRepeatTheWorkpieceAndAddDowntime() throws InterruptedException {
    SimulationRun run = finish(config().speed(100_000).seed(3).workpieces(0, 40, PackageOrder.COLOR_SORTED)
        .errors(0.1, 0).recovery(5, 2_000).verbose().partial(CONVEYOR_BELT));

    RunSnapshot result = run.snapshot();
    SlotResult belt = result.slot(CONVEYOR_BELT).result();
    assertEquals(RunState.FINISHED, result.state());
    assertEquals("", result.failureReason());
    assertEquals(40, belt.processedPackagesCount());
    // more errors than retries in the run: the retries are counted per workpiece
    assertTrue(belt.errorCount() > 5, "errors " + belt.errorCount());
    assertEquals(belt.errorCount() * 2_000L, belt.downtimeMs());
    // repeated transitions cost plant time beyond that of 40 error-free workpieces
    assertTrue(belt.simulatedDurationMs() > 40 * 4_000L);
    List<String> log = run.log(CONVEYOR_BELT).lines();
    for (int i = 0; i < log.size(); i++) {
      if (log.get(i).contains(" Retry ")) {
        assertTrue(log.get(i + 1).endsWith("State INIT") || log.get(i + 1).contains(" Error: "),
            "a retry starts the workpiece again: " + log.get(i + 1));
      }
    }
  }

  @Test
  void aSlotDrawsTheSameWhateverOtherSlotsRun() throws InterruptedException {
    EngineTestSupport settings = withErrors(42, 100_000);
    SlotResult alone = finish(settings.partial(HIGH_BAY)).snapshot().slot(HIGH_BAY).result();
    SlotResult among = finish(settings.partial(LineMachine.values())).snapshot().slot(HIGH_BAY).result();

    assertEquals(alone.errorCount(), among.errorCount());
    assertEquals(alone.downtimeMs(), among.downtimeMs());
    assertEquals(alone.simulatedDurationMs(), among.simulatedDurationMs());
    assertEquals(alone.processedPackagesCount(), among.processedPackagesCount());
  }

  private static List<String> plantResults(RunSettings settings) throws InterruptedException {
    RunSnapshot run = finish(settings).snapshot();
    List<String> results = new ArrayList<>();
    results.add(run.state() + " " + run.failureReason() + " " + run.totalConsumption() + " "
        + run.countMachines());
    for (SlotSnapshot slot : run.slots()) {
      SlotResult r = slot.result();
      results.add(slot.slot() + " " + slot.state() + (r == null ? "" : " " + r.processedPackagesCount() + " "
          + r.errorCount() + " " + r.downtimeMs() + " " + r.simulatedDurationMs() + " " + r.consumptionWh() + " "
          + r.throughput()));
    }
    return results;
  }

  private static EngineTestSupport withErrors(long seed, int speed) {
    return config().speed(speed).seed(seed).workpieces(5, 5, PackageOrder.RANDOM).errors(0.05, 0.02)
        .recovery(20, 1_000);
  }

  @Test
  void equalSeedsGiveEqualPlantResultsAtAnySpeed() throws InterruptedException {
    List<String> full = plantResults(withErrors(42, 1_000).full());
    assertEquals(full, plantResults(withErrors(42, 10_000).full()));
    LineMachine[] all = LineMachine.values();
    List<String> partial = plantResults(withErrors(42, 1_000).partial(all));
    assertEquals(partial, plantResults(withErrors(42, 10_000).partial(all)));
    // the configuration does produce errors, so equality says something about the random draws
    assertTrue(finish(withErrors(42, 10_000).partial(all)).snapshot().slots().stream()
        .anyMatch(slot -> slot.result().errorCount() > 0));
    assertTrue(!partial.equals(plantResults(withErrors(43, 10_000).partial(all))), "another seed differs");
  }

  @Test
  void theHarshConfigurationOfAc9IsReproducible() throws InterruptedException {
    EngineTestSupport harsh = config().speed(1_000).seed(42).workpieces(5, 5, PackageOrder.RANDOM)
        .errors(0.3, 0.1).recovery(2, 1_000);
    List<String> first = plantResults(harsh.full());
    assertEquals(first, plantResults(harsh.full()));
    assertEquals(first, plantResults(harsh.speed(10_000).full()));
  }

  @Test
  void aPartialRunLetsTheOtherSlotsEndAndTakesTheFirstFailure() throws InterruptedException {
    // search for a seed with which exactly one of the two slots fails
    for (long seed = 1; seed <= 200; seed++) {
      RunSnapshot result = finish(config().speed(100_000).seed(seed).workpieces(5, 0, PackageOrder.COLOR_SORTED)
          .errors(0.03, 1.0).partial(CONVEYOR_BELT, HIGH_BAY)).snapshot();
      SlotSnapshot belt = result.slot(CONVEYOR_BELT);
      SlotSnapshot bay = result.slot(HIGH_BAY);
      if ((belt.state() == SimState.ERROR) == (bay.state() == SimState.ERROR)) {
        continue;
      }
      SlotSnapshot failed = belt.state() == SimState.ERROR ? belt : bay;
      SlotSnapshot other = failed == belt ? bay : belt;
      assertEquals(RunState.FAILED, result.state());
      assertTrue(result.failureReason().startsWith(failed.machineName() + ": "), result.failureReason());
      assertEquals(5, other.result().processedPackagesCount());
      return;
    }
    throw new AssertionError("no seed found");
  }

  @Test
  void failuresAtTheSamePlantTimeAreTakenInLineOrder() throws InterruptedException {
    RunSnapshot result = finish(config().speed(1000).errors(1.0, 1.0).partial(HIGH_BAY, CONVEYOR_BELT)).snapshot();
    assertTrue(result.failureReason().startsWith("conveyorBelt: "), result.failureReason());
    assertEquals(2, result.countMachines());
  }

  @Test
  void aFullRunStartsItsSlotsOneAfterAnother() throws InterruptedException {
    SimulationRun run = start(config().full(), new RunObserver() { });
    Thread.sleep(100);
    RunSnapshot running = run.snapshot();
    assertEquals(RunState.RUNNING, running.state());
    assertEquals(6, running.countMachines());
    assertTrue(running.slot(SORTING_LINE).running());
    for (SlotSnapshot slot : running.slots().subList(1, 6)) {
      assertEquals(SimState.INIT, slot.state());
      assertNull(slot.result());
    }
    run.stop();
    awaitEnd(run, Duration.ofSeconds(1));
    assertEquals(1, run.snapshot().countMachines());
  }

  @Test
  void aStopEndsARunWithinASecondAtSpeedOneAndTenThousand() throws InterruptedException {
    for (int speed : new int[] {1, 10_000}) {
      SimulationRun run = start(config().speed(speed).workpieces(100_000, 100_000, PackageOrder.RANDOM).full(),
          new RunObserver() { });
      Thread.sleep(300);
      assertEquals(RunState.RUNNING, run.snapshot().state());
      long took = millisOf(() -> {
        run.stop();
        try {
          awaitEnd(run, Duration.ofSeconds(5));
        } catch (InterruptedException e) {
          throw new IllegalStateException(e);
        }
      });
      assertTrue(took < 1_000, "stop at speed " + speed + " took " + took + " ms");
      assertEquals(RunState.FAILED, run.snapshot().state());
      assertEquals("Stopped by user", run.snapshot().failureReason());
    }
  }

  @Test
  void aStoppedPartialRunLogsTheStopOnceAndKeepsItsResults() throws InterruptedException {
    List<RunSnapshot> ends = new CopyOnWriteArrayList<>();
    SimulationRun run = start(config().speed(100).workpieces(50, 50, PackageOrder.COLOR_SORTED)
        .partial(SORTING_LINE, CONVEYOR_BELT, HIGH_BAY), new RunObserver() {
          @Override
          public void runEnded(RunSnapshot snapshot) {
            ends.add(snapshot);
          }
        });
    Thread.sleep(500);
    run.stop();
    run.stop();
    awaitEnd(run, Duration.ofSeconds(1));

    RunSnapshot result = run.snapshot();
    assertEquals(1, ends.size());
    assertTrue(result.durationSeconds() >= 1);
    assertEquals(3, result.countMachines());
    for (SlotSnapshot slot : result.slots()) {
      assertEquals(SimState.ERROR, slot.state());
      assertEquals(false, slot.running());
      assertEquals(0, slot.result().durationSeconds());
      assertTrue(slot.result().realDurationMs() >= 400);
      assertTrue(slot.result().consumptionWh() > 0);
      long stops = run.log(slot.slot()).lines().stream().filter(line -> line.endsWith("Stopped by user")).count();
      assertEquals(slot.slot() == HIGH_BAY ? 1 : 0, stops, slot.slot().toString());
    }
    List<String> last = run.log(HIGH_BAY).lines();
    assertTrue(last.get(last.size() - 1).endsWith("Stopped by user"));
  }

  @Test
  void aStopDuringARecoveryCountsTheErrorButNoDowntime() throws InterruptedException {
    CountDownLatch recovering = new CountDownLatch(1);
    SimulationRun run = start(config().speed(10).workpieces(1, 0, PackageOrder.COLOR_SORTED).errors(1.0, 0)
        .recovery(2, 600_000).partial(CONVEYOR_BELT), new RunObserver() {
          @Override
          public void slotChanged(SlotSnapshot slot) {
            if (slot.result().errorCount() == 1) {
              recovering.countDown();
            }
          }
        });
    assertTrue(recovering.await(5, TimeUnit.SECONDS));
    run.stop();
    awaitEnd(run, Duration.ofSeconds(1));

    SlotResult belt = run.snapshot().slot(CONVEYOR_BELT).result();
    assertEquals(1, belt.errorCount());
    assertEquals(0, belt.downtimeMs());
    assertEquals(500, belt.simulatedDurationMs());
    assertEquals(2, belt.consumptionWh());
  }

  @Test
  void aThousandGripperWorkpiecesTakeUnderThreeSeconds() throws InterruptedException {
    SimulationRun run = new SimulationRun(
        config().speed(10_000).workpieces(500, 500, PackageOrder.COLOR_SORTED).partial(VACUUM_GRIPPER_1),
        new RunObserver() { });
    long realMs = run(run, Duration.ofSeconds(10));

    assertTrue(realMs < 3_000, "took " + realMs + " ms");
    assertEquals(1000, run.snapshot().slot(VACUUM_GRIPPER_1).result().processedPackagesCount());
    assertEquals(7_000_000, run.snapshot().slot(VACUUM_GRIPPER_1).result().simulatedDurationMs());
  }

  @Test
  void aVerboseRunKeepsAtMost400LinesPerSlotAndReportsEveryLine() throws InterruptedException {
    List<String> reported = new CopyOnWriteArrayList<>();
    SimulationRun run = start(config().speed(100_000).workpieces(100, 0, PackageOrder.COLOR_SORTED).verbose()
        .partial(VACUUM_GRIPPER_1), new RunObserver() {
          @Override
          public void logged(LineMachine slot, String line) {
            reported.add(line);
          }
        });
    awaitEnd(run, Duration.ofSeconds(10));

    // 100 workpiece starts, 600 states and the end
    assertEquals(701, reported.size());
    assertTrue(reported.get(0).matches("\\d\\d:\\d\\d:\\d\\d\\.\\d\\d\\d Workpiece 1 \\(RED\\) started"),
        reported.get(0));
    assertTrue(reported.get(1).endsWith("State INIT"), reported.get(1));
    List<String> kept = run.log(VACUUM_GRIPPER_1).lines();
    assertEquals(400, kept.size());
    assertEquals("302 lines skipped", kept.get(0));
    assertTrue(kept.get(399).endsWith("Slot finished: 100 workpieces processed"));
  }

  @Test
  void anInternalFaultEndsTheRunAsFailed() throws InterruptedException {
    List<RunSnapshot> ends = new CopyOnWriteArrayList<>();
    AtomicInteger readings = new AtomicInteger();
    SimulationRun run = new SimulationRun(config().speed(100_000).workpieces(5, 5, PackageOrder.COLOR_SORTED)
        .partial(SORTING_LINE, HIGH_BAY), new RunObserver() {
          @Override
          public void runEnded(RunSnapshot snapshot) {
            ends.add(snapshot);
          }
        }, () -> {
          // the log clock stands in for any fault inside the engine
          if (readings.incrementAndGet() > 3) {
            throw new IllegalStateException("fault on purpose");
          }
          return LocalTime.NOON;
        });
    run.start();
    awaitEnd(run, Duration.ofSeconds(5));

    assertEquals(1, ends.size());
    assertEquals(RunState.FAILED, ends.get(0).state());
    assertEquals("Internal error", ends.get(0).failureReason());
    assertTrue(ends.get(0).slots().stream().noneMatch(SlotSnapshot::running));
  }

  @Test
  void aFailingObserverDoesNotStopTheRun() throws InterruptedException {
    SimulationRun run = start(config().speed(100_000).full(), new RunObserver() {
      @Override
      public void slotEnded(SlotSnapshot slot) {
        if (slot.slot() == SORTING_LINE) {
          throw new IllegalStateException("observer fails on purpose");
        }
      }
    });
    awaitEnd(run, Duration.ofSeconds(10));
    assertEquals(RunState.FINISHED, run.snapshot().state());
  }
}
