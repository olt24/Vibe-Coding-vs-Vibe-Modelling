/* (c) https://github.com/MontiCore/monticore */

package dtps.simulation;

import dtps.simulation.InternalState.CranePosition;
import dtps.simulation.InternalState.TurntablePosition;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.CsvSource;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Single slots stepped through their events, in plant time and without any waiting. */
class SlotProcessTest {

  private final List<String> log = new ArrayList<>();

  /** A configuration for one slot; chances from 0 to 1. */
  private static RunConfig config(SlotKey slot, int red, int blue, double chance, double nonRecoverable,
                                  int retries, long recoveryMs, boolean verbose) {
    return new RunConfig(false, List.of(slot), 1, chance, nonRecoverable, retries, recoveryMs, 5,
        red, blue, PackageOrder.COLOR_SORTED, verbose);
  }

  private SlotProcess process(RunConfig config, Random random) {
    List<Workpiece> batch = Batch.of(config.redPackagesCount(), config.bluePackagesCount(),
        config.packageOrder(), config.randomSeed());
    SlotKey slot = config.slots().get(0);
    return random == null ? new SlotProcess(slot, config, batch, log::add)
        : new SlotProcess(slot, config, batch, random, log::add);
  }

  /** A random source whose error rolls are given: each value answers one nextDouble. */
  private static Random rolls(double... values) {
    return new Random(1) {
      private int next;

      @Override
      public double nextDouble() {
        return next < values.length ? values[next++] : 0.99;
      }

      @Override
      public int nextInt(int bound) {
        return 1;
      }
    };
  }

  private static SlotProcess runToEnd(SlotProcess process) {
    process.start(0);
    while (process.running()) {
      process.handleEvent();
    }
    return process;
  }

  /** AC-5 with Table 7.2: 1 red and 1 blue workpiece in every slot. */
  @ParameterizedTest
  @CsvSource({"sortingLine,9000,16,800.0", "vacuumGripper-1,14000,24,514.3", "conveyorBelt,8000,12,900.0",
      "vacuumGripper-2,14000,24,514.3", "multiProcessing,28500,36,252.6", "highBay,23200,32,310.3"})
  void givesTheSlotResultsOfTable72(String key, long plantMs, long consumption, double throughput) {
    SlotProcess done = runToEnd(process(config(SlotKey.of(key), 1, 1, 0, 0, 2, 10_000, false), null));

    SlotResult result = done.result();
    assertEquals(2, result.processedPackagesCount());
    assertEquals(0, result.errorCount());
    assertEquals(0, result.downtimeMs());
    assertEquals(plantMs, result.simulatedDurationMs());
    assertEquals(consumption, result.consumption(), 1);
    assertEquals(throughput, result.throughput(), 0.1);
    assertEquals(plantMs, done.nextEventAt(), "the plant clock");
    assertEquals(SlotState.FINALIZING, done.state(), "a finished slot keeps its last state (I-17)");
    assertNull(done.failureMessage());
  }

  /** AC-6: 2 red and 3 blue. */
  @ParameterizedTest
  @CsvSource({"sortingLine,21000,40,857.1,2", "highBay,59600,80,302.0,3"})
  void givesTheResultsOfAc6(String key, long plantMs, long consumption, double throughput, int extraLines) {
    SlotResult result = runToEnd(process(config(SlotKey.of(key), 2, 3, 0, 0, 2, 10_000, false), null)).result();

    assertEquals(5, result.processedPackagesCount());
    assertEquals(plantMs, result.simulatedDurationMs());
    assertEquals(consumption, result.consumption(), 1);
    assertEquals(throughput, result.throughput(), 0.1);
    assertEquals(extraLines, log.stream().filter(l -> l.startsWith(
        key.equals("sortingLine") ? "Tool swap" : "Colour surcharge")).count());
    assertEquals(extraLines + 1, log.size(), "only the extra times and the end: " + log);
  }

  /** AC-7: the first transition fails for good: no tool swap, base duration, 2 Wh. */
  @Test
  void aNonRecoverableErrorEndsTheSlotAtOnceAndIsNotCounted() {
    SlotProcess failed = runToEnd(process(config(SlotKey.SORTING_LINE, 1, 0, 1, 1, 2, 10_000, false), null));

    assertEquals(new SlotResult(0, 0, 0, 500, 2, 0), failed.result());
    assertEquals(SlotState.ERROR, failed.state());
    assertTrue(SlotProcess.NON_RECOVERABLE_ERRORS.contains(failed.failureMessage()), failed.failureMessage());
    assertEquals(3, log.size(), log.toString());
    assertTrue(log.get(0).startsWith("Error on workpiece 1 (RED) in INIT: "), log.get(0));
    assertTrue(log.get(1).startsWith("Fatal error on workpiece 1"), log.get(1));
    assertTrue(log.get(2).startsWith("Ended after a permanent failure"), log.get(2));
  }

  /** AC-8: three recoverable errors with 2 retries. */
  @Test
  void aWorkpieceFailsForGoodWithMoreErrorsThanItHasRetriesAfterTheLastWait() {
    SlotProcess slot = process(config(SlotKey.CONVEYOR_BELT, 1, 0, 1, 0, 2, 10_000, false), null);
    slot.start(0);
    slot.handleEvent();

    assertEquals(SlotState.ERROR, slot.state());
    assertEquals(new SlotResult(0, 1, 0, 500, 2, 0), slot.result(), "counted, the wait not yet over");
    assertEquals(10_500, slot.nextEventAt());
    slot.handleEvent();
    assertEquals(new SlotResult(0, 1, 10_000, 500, 4, 0), slot.result(), "2 Wh and 2 Wh of idle draw");
    assertTrue(slot.running());
    while (slot.running()) {
      slot.handleEvent();
    }

    assertEquals(new SlotResult(0, 3, 30_000, 1_500, 12, 0), slot.result());
    assertEquals(31_500, slot.nextEventAt());
    assertTrue(SlotProcess.RECOVERABLE_ERRORS.contains(slot.failureMessage()));
    assertEquals(2, log.stream().filter(l -> l.startsWith("Retry ")).count());
    assertEquals(3, log.stream().filter(l -> l.startsWith("Error on ")).count());
    assertEquals(1, log.stream().filter(l -> l.contains("no retries left")).count());
  }

  /** The failure texts of the model: a non-recoverable error is one of two, a permanent one after retries too. */
  @Test
  void aSlotFailsWithOneOfTheTwoFailureTextsAndBothOccur() {
    java.util.Set<String> seen = new java.util.TreeSet<>();
    for (long seed = 0; seed < 200; seed++) {
      SlotProcess failed = runToEnd(process(
          config(SlotKey.SORTING_LINE, 1, 0, 1, 1, 2, 1_000, false), new Random(seed)));
      assertEquals(SlotState.ERROR, failed.state(), "seed " + seed);
      seen.add(failed.failureMessage());
    }

    assertEquals(java.util.Set.of("Component broke down, maintenance required", "Not enough power"), seen);
  }

  @Test
  void aWorkpieceThatFailsForGoodAfterItsRetriesCarriesAFailureText() {
    java.util.Set<String> seen = new java.util.TreeSet<>();
    for (long seed = 0; seed < 200; seed++) {
      SlotProcess failed = runToEnd(process(
          config(SlotKey.CONVEYOR_BELT, 1, 0, 1, 0, 1, 1_000, false), new Random(seed)));
      assertEquals(SlotState.ERROR, failed.state(), "seed " + seed);
      assertTrue(failed.failureMessage() != null && !failed.failureMessage().isEmpty(), "seed " + seed);
      seen.add(failed.failureMessage());
    }

    assertTrue(java.util.Set.of("Recalibration needed", "Overheated").containsAll(seen), seen.toString());
    assertEquals(2, seen.size(), "both recoverable texts occur: " + seen);
  }

  @Test
  void withoutRetriesTheFirstRecoverableErrorIsPermanentAfterItsWait() {
    SlotProcess failed = runToEnd(process(config(SlotKey.CONVEYOR_BELT, 1, 0, 1, 0, 0, 4_000, false), null));

    assertEquals(1, failed.result().errorCount());
    assertEquals(4_000, failed.result().downtimeMs());
    assertEquals(3, failed.result().consumption(), "2 Wh + 0.8 Wh, rounded");
  }

  @Test
  void afterARecoveryTheWorkpieceStartsAgainAtTheFirstTransition() {
    // INIT works, TRANSPORT_ITEM fails recoverably, then everything works
    SlotProcess done = runToEnd(process(config(SlotKey.CONVEYOR_BELT, 1, 0, 0.5, 0.5, 2, 1_000, true),
        rolls(0.9, 0.1, 0.9)));

    assertEquals(new SlotResult(1, 1, 1_000, 500 + 3_000 + 4_000, 10, 3_600_000.0 / 8_500), done.result());
    assertEquals(List.of("Started workpiece 1 (RED)", "Entered INIT",
        "Error on workpiece 1 (RED) in TRANSPORT_ITEM: Overheated (recoverable)", "Retry 1 for workpiece 1 (RED)",
        "Entered INIT", "Entered TRANSPORT_ITEM", "Entered FINALIZING", "Finished: 1 workpieces processed"), log);
  }

  @Test
  void errorsAreCountedPerWorkpieceForTheRetries() {
    // each of the two workpieces fails once, with one retry allowed
    SlotProcess done = runToEnd(process(config(SlotKey.CONVEYOR_BELT, 2, 0, 0.5, 0.5, 1, 1_000, false),
        rolls(0.1, 0.9, /* retry works */ 0.9, 0.9, 0.9, /* second piece */ 0.1, 0.9)));

    assertEquals(2, done.result().processedPackagesCount());
    assertEquals(2, done.result().errorCount());
    assertNull(done.failureMessage());
  }

  @Test
  void anErroredFirstTransitionTakesNoToolSwapWhichComesOnceWhenItSucceeds() {
    // the first INIT fails, the second works, DETECT_COLOR fails, then all works
    SlotProcess slot = process(config(SlotKey.SORTING_LINE, 1, 0, 0.5, 0.5, 5, 1_000, false),
        rolls(0.1, 0.9, 0.9, 0.1, 0.9));
    slot.start(0);
    slot.handleEvent();
    assertEquals(500, slot.result().simulatedDurationMs(), "errored: base duration only");
    slot.handleEvent();
    slot.handleEvent();
    assertEquals(1_500, slot.result().simulatedDurationMs(), "500 + 500 ms tool swap on success");
    while (slot.running()) {
      slot.handleEvent();
    }

    // 500 error + 1000 swapped INIT + 1000 errored DETECT_COLOR + a whole second pass of 4000
    assertEquals(6_500, slot.result().simulatedDurationMs());
    assertEquals(1, log.stream().filter(l -> l.startsWith("Tool swap")).count());
  }

  @Test
  void aSurchargeIsLoggedOnceForAWorkpieceEvenWhenItStartsAgain() {
    SlotProcess done = runToEnd(process(config(SlotKey.HIGH_BAY, 0, 1, 0.5, 0.5, 2, 1_000, false),
        rolls(0.9, 0.1, 0.9)));

    assertEquals(1, log.stream().filter(l -> l.startsWith("Colour surcharge")).count());
    // 900 INIT + 1500 errored RECEIVE_ITEM, then 10,000 + 8 * 400
    assertEquals(900 + 1_500 + 13_200, done.result().simulatedDurationMs());
  }

  @Test
  void aStateAndItsEffectComeOnlyWhenTheTransitionEnds() {
    SlotProcess gripper = process(config(SlotKey.VACUUM_GRIPPER_1, 1, 0, 0, 0, 2, 0, false), null);
    gripper.start(0);
    List<String> seen = new ArrayList<>();
    while (gripper.running()) {
      gripper.handleEvent();
      seen.add(gripper.state() + (gripper.internals().itemGrabbed() ? " holding" : ""));
    }

    assertEquals(List.of("INIT", "ROTATE_ARM_LEFT", "GRAB_ITEM holding", "ROTATE_ARM_RIGHT holding",
        "RELEASE_ITEM", "FINALIZING"), seen);
    assertEquals(7_000, gripper.nextEventAt());
  }

  private List<InternalState> internalsAfterEachTransition(SlotProcess slot) {
    List<InternalState> seen = new ArrayList<>();
    slot.start(0);
    while (slot.running()) {
      slot.handleEvent();
      seen.add(slot.internals());
    }
    return seen;
  }

  @Test
  void theOvenAndTurntableFollowTable41AndAreReset() {
    List<InternalState> seen = internalsAfterEachTransition(
        process(config(SlotKey.MULTI_PROCESSING, 1, 0, 0, 0, 2, 0, false), null));

    List<String> text = seen.stream().map(s -> (s.ovenLight() ? "L" : "-") + (s.itemInOven() ? "I" : "-")
        + (s.sawRunning() ? "S" : "-") + " " + s.turntablePosition()).toList();
    assertEquals(List.of("--- VACUUM", "-I- VACUUM", "LI- VACUUM", "--- VACUUM", "--- VACUUM", "--S SAW",
        "--- BELT", "--- BELT", "--- VACUUM"), text);
  }

  @Test
  void theHighBayCountsStoredItemsAndEndsAtHomeWithAnEmptyCantilever() {
    SlotProcess bay = process(config(SlotKey.HIGH_BAY, 2, 0, 0, 0, 2, 0, false), null);
    List<InternalState> seen = internalsAfterEachTransition(bay);

    List<String> first = seen.subList(0, 8).stream()
        .map(s -> s.cranePosition() + (s.itemOnCantilever() ? " item " : " ") + s.storedItems()).toList();
    assertEquals(List.of("HOME 0", "HOME 0", "CONVEYOR 0", "CONVEYOR item 0", "RACK item 0", "RACK 1",
        "HOME 1", "HOME 1"), first);
    assertEquals(new InternalState(false, false, false, false, TurntablePosition.VACUUM, false,
        CranePosition.HOME, 2), bay.internals());
  }

  @Test
  void aStopKeepsTheResultsAndTheUnfinishedTransitionLeavesNoTrace() {
    SlotProcess belt = process(config(SlotKey.CONVEYOR_BELT, 3, 0, 0, 0, 2, 0, false), null);
    belt.start(0);
    belt.handleEvent();
    SlotResult before = belt.result();

    belt.stop();

    assertFalse(belt.running());
    assertEquals(SlotState.ERROR, belt.state());
    assertEquals(before, belt.result());
    assertNull(belt.failureMessage(), "a stop is no failure of the slot");
    assertEquals(List.of(), log, "the run writes the stop line");
  }

  @Test
  void withoutVerboseLoggingAPlainSlotLogsOnlyItsEnd() {
    runToEnd(process(config(SlotKey.CONVEYOR_BELT, 2, 0, 0, 0, 2, 0, false), null));

    assertEquals(List.of("Finished: 2 workpieces processed"), log);
  }

  @Test
  void aVerboseSlotAlsoLogsEveryWorkpieceAndState() {
    runToEnd(process(config(SlotKey.CONVEYOR_BELT, 1, 1, 0, 0, 2, 0, true), null));

    assertEquals(List.of("Started workpiece 1 (RED)", "Entered INIT", "Entered TRANSPORT_ITEM",
        "Entered FINALIZING", "Started workpiece 2 (BLUE)", "Entered INIT", "Entered TRANSPORT_ITEM",
        "Entered FINALIZING", "Finished: 2 workpieces processed"), log);
  }

  @Test
  void theSameSeedGivesTheSameSlotAndAnotherSlotItsOwnDraws() {
    RunConfig errors = config(SlotKey.VACUUM_GRIPPER_1, 20, 0, 0.1, 0.02, 3, 100, false);
    SlotResult first = runToEnd(process(errors, null)).result();

    assertEquals(first, runToEnd(process(errors, null)).result());
    assertTrue(first.errorCount() > 0, "the chance produced errors: " + first);
    RunConfig other = config(SlotKey.VACUUM_GRIPPER_2, 20, 0, 0.1, 0.02, 3, 100, false);
    assertFalse(first.equals(runToEnd(process(other, null)).result()), "same process, another stream");
  }
}
