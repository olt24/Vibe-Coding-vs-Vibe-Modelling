package dtps.simulation;

import org.junit.jupiter.api.Test;

import java.util.List;

import static dtps.simulation.SlotType.*;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The acceptance values of SRS chapter 7 for the model, within the tolerances stated there. */
class RunModelTest {

  private static void assertSlot(Runs.Record record, SlotType slot, int processed, long plantMs, long consumption,
                                 double throughput) {
    SlotResult result = record.results.get(slot);
    assertEquals(processed, result.processedPackagesCount(), slot + " processed");
    assertEquals(plantMs, result.simulatedDurationMs(), slot + " plant duration");
    assertEquals(consumption, result.consumption(), 1, slot + " consumption");
    assertEquals(throughput, result.throughput(), 0.1, slot + " throughput");
  }

  /** Real durations may differ by 10 % or 1 s, whichever is larger. */
  private static void assertRealSeconds(double expected, long measuredMs) {
    assertEquals(expected * 1_000, measuredMs, Math.max(expected * 100, 1_000));
  }

  private static long timed(Runnable task) {
    long start = System.nanoTime();
    task.run();
    return (System.nanoTime() - start) / 1_000_000;
  }

  @Test
  void ac5FullRunGivesTheResultsOfTable72() {
    Runs.Record[] record = new Runs.Record[1];
    long milliseconds = timed(() -> record[0] = Runs.execute(new Runs.Setup().speed(100)));

    assertRealSeconds(1, milliseconds);
    Runs.Record run = record[0];
    assertSlot(run, SORTING_LINE, 2, 9_000, 16, 800.0);
    assertSlot(run, VACUUM_GRIPPER_1, 2, 14_000, 24, 514.3);
    assertSlot(run, CONVEYOR_BELT, 2, 8_000, 12, 900.0);
    assertSlot(run, VACUUM_GRIPPER_2, 2, 14_000, 24, 514.3);
    assertSlot(run, MULTI_PROCESSING, 2, 28_500, 36, 252.6);
    assertSlot(run, HIGH_BAY, 2, 23_200, 32, 310.3);
    assertTrue(run.results.values().stream().allMatch(r -> r.errorCount() == 0 && r.downtimeMs() == 0));
    assertTrue(run.results.values().stream().allMatch(r -> r.durationSec() >= 1));
    assertEquals(RunStatus.FINISHED, run.run.status());
    assertEquals("", run.run.failureReason());
    assertEquals(144, run.run.totalConsumption());
    assertEquals(24, run.run.avgConsumption());
    assertEquals(6, run.run.countMachines());
    assertEquals(RunParameters.allSlots(), run.started);
    assertEquals(RunParameters.allSlots(), run.ended);
    assertEquals(ProcessState.FINALIZING, run.states.get(HIGH_BAY));
    // one slot after another
    assertTrue(run.trace.indexOf("VACUUM_GRIPPER_1 INIT") > run.trace.lastIndexOf("SORTING_LINE FINALIZING"));
    assertEquals(1, run.linesStartingWith(MULTI_PROCESSING, "Colour surcharge"));
    assertEquals(1, run.linesStartingWith(HIGH_BAY, "Colour surcharge"));
    assertEquals(2, run.linesStartingWith(SORTING_LINE, "Tool swap"));
  }

  @Test
  void ac6PartialRunOfSortingLineAndHighBay() {
    Runs.Record[] record = new Runs.Record[1];
    long milliseconds = timed(() -> record[0] =
        Runs.execute(new Runs.Setup().speed(10).partial(SORTING_LINE, HIGH_BAY).workpieces(2, 3)));

    assertRealSeconds(6, milliseconds);
    Runs.Record run = record[0];
    assertSlot(run, SORTING_LINE, 5, 21_000, 40, 857.1);
    assertSlot(run, HIGH_BAY, 5, 59_600, 80, 302.0);
    assertRealSeconds(2.1, run.results.get(SORTING_LINE).realDurationMs());
    assertEquals(2, run.linesStartingWith(SORTING_LINE, "Tool swap"));
    assertEquals(3, run.linesStartingWith(HIGH_BAY, "Colour surcharge"));
    assertEquals(RunStatus.FINISHED, run.run.status());
    assertEquals(120, run.run.totalConsumption());
    assertEquals(60, run.run.avgConsumption());
    assertEquals(2, run.run.countMachines());
    assertEquals(579.6, run.results.values().stream().mapToDouble(SlotResult::throughput).average().orElseThrow(), 0.1);
    // side by side: the high bay has begun before the sorting line is done
    assertTrue(run.trace.indexOf("HIGH_BAY INIT") < run.trace.lastIndexOf("SORTING_LINE FINALIZING"));
  }

  @Test
  void ac7NonRecoverableErrorEndsAFullRunAtOnce() {
    Runs.Record run = Runs.execute(new Runs.Setup().speed(1_000).workpieces(1, 0).errors(1, 1));

    assertEquals(RunStatus.FAILED, run.run.status());
    assertTrue(List.of("sortingLine: Component broke down, maintenance required", "sortingLine: Not enough power")
        .contains(run.run.failureReason()), run.run.failureReason());
    assertEquals(List.of(SORTING_LINE), run.started);
    assertSlot(run, SORTING_LINE, 0, 500, 2, 0);
    assertEquals(0, run.results.get(SORTING_LINE).errorCount());
    assertEquals(ProcessState.ERROR, run.states.get(SORTING_LINE));
    assertEquals(2, run.run.totalConsumption());
    assertEquals(2, run.run.avgConsumption());
    assertEquals(1, run.run.countMachines());
    assertEquals(0, run.linesStartingWith(SORTING_LINE, "Tool swap"));
    assertEquals(1, run.linesStartingWith(SORTING_LINE, "Fatal error"));
    assertTrue(run.lastLine(SORTING_LINE).startsWith("Slot failed"));
  }

  @Test
  void ac8RecoverableErrorsExhaustTheRetries() {
    Runs.Record[] record = new Runs.Record[1];
    long milliseconds = timed(() -> record[0] = Runs.execute(
        new Runs.Setup().speed(100).partial(CONVEYOR_BELT).workpieces(1, 0).errors(1, 0).recovery(2, 10_000)));

    assertRealSeconds(0.3, milliseconds);
    Runs.Record run = record[0];
    assertEquals(RunStatus.FAILED, run.run.status());
    assertTrue(List.of("conveyorBelt: Recalibration needed", "conveyorBelt: Overheated")
        .contains(run.run.failureReason()), run.run.failureReason());
    assertSlot(run, CONVEYOR_BELT, 0, 1_500, 12, 0);
    assertEquals(3, run.results.get(CONVEYOR_BELT).errorCount());
    assertEquals(30_000, run.results.get(CONVEYOR_BELT).downtimeMs());
    assertEquals(3, run.linesStartingWith(CONVEYOR_BELT, "Error on"));
    assertEquals(2, run.linesStartingWith(CONVEYOR_BELT, "Retrying"));
    assertEquals(1, run.linesStartingWith(CONVEYOR_BELT, "Fatal error"));
  }

  @Test
  void bothGrippersFailUnderTheSameMachineName() {
    Runs.Record run = Runs.execute(new Runs.Setup().partial(VACUUM_GRIPPER_2).errors(1, 1));

    assertTrue(run.run.failureReason().startsWith("vacuumGripper: "), run.run.failureReason());
  }

  @Test
  void aPartialRunGoesOnWhenOneSlotFailsAndTakesTheFirstFailureOnThePlantClock() {
    // with certain recoverable errors and no retries every slot fails after its first transition; all take
    // 500 ms, so line order decides
    Runs.Record run = Runs.execute(new Runs.Setup().partial(HIGH_BAY, CONVEYOR_BELT).errors(1, 0).recovery(0, 1_000));
    assertTrue(run.run.failureReason().startsWith("conveyorBelt: "), run.run.failureReason());
    assertEquals(2, run.ended.size());
    assertEquals(2, run.run.countMachines());

    // some seed lets exactly one of two slots fail; the other still finishes its batch
    for (long seed = 1; seed < 200; seed++) {
      Runs.Record mixed = Runs.execute(new Runs.Setup().partial(CONVEYOR_BELT, HIGH_BAY).errors(0.02, 1)
          .workpieces(2, 2).order(BatchOrder.COLOR_SORTED, seed));
      long finished = mixed.results.values().stream().filter(r -> r.processedPackagesCount() == 4).count();
      if (finished == 1) {
        assertEquals(RunStatus.FAILED, mixed.run.status());
        return;
      }
    }
    throw new AssertionError("no seed lets exactly one slot fail");
  }
}
