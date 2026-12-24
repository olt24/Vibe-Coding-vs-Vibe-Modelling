package dtps.simulation;

import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Random;
import java.util.Set;

import static dtps.simulation.SlotType.*;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/**
 * Errors, retries, recovery, failure reasons and seeds (MOD-5, MOD-6, SIM-11) against a second, small
 * implementation of the rules, which draws in the order PLAN.md states for the random numbers of runs.
 */
class ErrorModelTest {

  private static final List<String> RECOVERABLE = List.of("Recalibration needed", "Overheated");
  private static final List<String> NON_RECOVERABLE =
      List.of("Component broke down, maintenance required", "Not enough power");

  /** What a slot without extra times should report. */
  private static final class Expected {
    int processed;
    int errors;
    long downtimeMs;
    long plantMs;
    int executed;
    String fatal = "";
    boolean byRetries;
    final List<String> messages = new ArrayList<>();
  }

  /** @param line the position of the slot in line order, from 0 */
  private static Expected expect(SlotType slot, int line, long seed, double chance, double share, int retries,
                                 long recoveryMs, int workpieces) {
    Random random = new Random(seed ^ (0x9E3779B97F4A7C15L * (line + 1)));
    Expected expected = new Expected();
    int errorsOfWorkpiece = 0;
    int step = 0;
    while (expected.processed < workpieces) {
      long duration = slot.transitions().get(step).durationMs();
      String message = null;
      boolean recoverable = false;
      if (random.nextDouble() < chance) {
        recoverable = !(random.nextDouble() < share);
        message = (recoverable ? RECOVERABLE : NON_RECOVERABLE).get(random.nextInt(2));
      }
      expected.executed++;
      expected.plantMs += duration;
      if (message == null) {
        step++;
        if (step == slot.transitions().size()) {
          step = 0;
          errorsOfWorkpiece = 0;
          expected.processed++;
        }
        continue;
      }
      expected.messages.add(message);
      if (!recoverable) {
        expected.fatal = message;
        return expected;
      }
      expected.errors++;
      expected.downtimeMs += recoveryMs;
      if (++errorsOfWorkpiece > retries) {
        expected.fatal = message;
        expected.byRetries = true;
        return expected;
      }
      // the workpiece starts again at the first transition
      step = 0;
    }
    return expected;
  }

  @Test
  void errorsRetriesRecoveryAndFailuresFollowTheRules() {
    Set<String> seen = new HashSet<>();
    boolean finishedWithMoreErrorsThanRetries = false;
    boolean failedByRetries = false;
    boolean failedAtOnce = false;
    for (long seed = 1; seed <= 60; seed++) {
      Expected expected = expect(CONVEYOR_BELT, 2, seed, 0.15, 0.1, 2, 1_000, 8);
      Runs.Record run = Runs.execute(new Runs.Setup().partial(CONVEYOR_BELT).workpieces(8, 0)
          .order(BatchOrder.COLOR_SORTED, seed).errors(0.15, 0.1).recovery(2, 1_000));
      SlotResult result = run.results.get(CONVEYOR_BELT);
      String label = "seed " + seed;

      assertEquals(expected.processed, result.processedPackagesCount(), label);
      assertEquals(expected.errors, result.errorCount(), label);
      assertEquals(expected.downtimeMs, result.downtimeMs(), label);
      assertEquals(expected.plantMs, result.simulatedDurationMs(), label);
      // 2 Wh per executed transition and 0.2 Wh per second of downtime, half up
      assertEquals(Math.round(2 * expected.executed + 0.2 * expected.downtimeMs / 1_000), result.consumption(), label);
      assertEquals(expected.errors, run.linesStartingWith(CONVEYOR_BELT, "Error on"), label);
      if (expected.fatal.isEmpty()) {
        assertEquals(RunStatus.FINISHED, run.run.status(), label);
        assertEquals("", run.run.failureReason(), label);
        finishedWithMoreErrorsThanRetries |= expected.errors > 2;
      } else {
        assertEquals(RunStatus.FAILED, run.run.status(), label);
        assertEquals("conveyorBelt: " + expected.fatal, run.run.failureReason(), label);
        assertEquals(1, run.linesStartingWith(CONVEYOR_BELT, "Fatal error: " + expected.fatal), label);
        failedByRetries |= expected.byRetries;
        failedAtOnce |= !expected.byRetries;
      }
      seen.addAll(expected.messages);
    }
    // the seeds above show every case: the count of retries starts anew with each workpiece
    assertTrue(finishedWithMoreErrorsThanRetries && failedByRetries && failedAtOnce);
    assertEquals(4, seen.size(), seen.toString());
  }

  @Test
  void everySlotFailsUnderItsMachineName() {
    List<String> names = List.of("sortingLine", "vacuumGripper", "conveyorBelt", "vacuumGripper", "multiProcessing",
        "highBay");
    for (int i = 0; i < names.size(); i++) {
      SlotType slot = SlotType.values()[i];
      Runs.Record run = Runs.execute(new Runs.Setup().partial(slot).errors(1, 1));
      String reason = run.run.failureReason();
      assertTrue(reason.startsWith(names.get(i) + ": "), reason);
      assertTrue(NON_RECOVERABLE.contains(reason.substring(names.get(i).length() + 2)), reason);
      assertEquals(0, run.results.get(slot).errorCount());
      assertEquals(0, run.results.get(slot).downtimeMs());
    }
  }

  @Test
  void aSlotDrawsTheSameWhicheverOtherSlotsRunWithIt() {
    Runs.Setup alone = new Runs.Setup().partial(CONVEYOR_BELT).workpieces(6, 6).errors(0.2, 0).recovery(1_000, 500);
    Runs.Setup together = new Runs.Setup().partial(CONVEYOR_BELT, HIGH_BAY, VACUUM_GRIPPER_1).workpieces(6, 6)
        .errors(0.2, 0).recovery(1_000, 500);
    Runs.Setup full = new Runs.Setup().workpieces(6, 6).errors(0.2, 0).recovery(1_000, 500);

    String expected = outcome(Runs.execute(alone));
    assertEquals(expected, outcome(Runs.execute(together)));
    assertEquals(expected, outcome(Runs.execute(full)));
    Expected second = expect(CONVEYOR_BELT, 2, 1, 0.2, 0, 1_000, 500, 12);
    assertEquals(second.errors + " " + second.plantMs, expected);
  }

  private static String outcome(Runs.Record run) {
    SlotResult belt = run.results.get(CONVEYOR_BELT);
    return belt.errorCount() + " " + belt.simulatedDurationMs();
  }
}
