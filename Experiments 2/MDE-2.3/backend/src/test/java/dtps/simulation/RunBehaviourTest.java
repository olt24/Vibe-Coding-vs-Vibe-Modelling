package dtps.simulation;

import org.junit.jupiter.api.Test;

import java.time.Duration;
import java.util.ArrayList;
import java.util.List;

import static dtps.simulation.SlotType.*;
import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** Seeds, speed, stop and logs. */
class RunBehaviourTest {

  /** Everything of a run that must not depend on real time. */
  private static List<String> plant(Runs.Record record) {
    List<String> values = new ArrayList<>();
    values.add(record.run.status() + " " + record.run.failureReason() + " " + record.run.totalConsumption() + " "
        + record.run.avgConsumption() + " " + record.run.countMachines());
    record.results.forEach((slot, r) -> values.add(slot + " " + r.processedPackagesCount() + " " + r.errorCount() + " "
        + r.downtimeMs() + " " + r.simulatedDurationMs() + " " + r.consumption() + " " + r.throughput()));
    record.lines.forEach((slot, lines) -> values.add(slot + " " + lines));
    return values;
  }

  @Test
  void equalSeedsGiveEqualResultsAtEverySpeed() {
    for (boolean full : new boolean[] {true, false}) {
      // seed 42 as in AC-9; a second one for another course of errors
      for (long seed : new long[] {42, 7}) {
        List<List<String>> runs = new ArrayList<>();
        for (int speed : new int[] {1_000, 10_000, 10_000}) {
          Runs.Setup setup = new Runs.Setup().speed(speed).workpieces(5, 5).order(BatchOrder.RANDOM, seed)
              .errors(0.3, 0.1).recovery(2, 1_000);
          if (!full) {
            setup.partial(SORTING_LINE, VACUUM_GRIPPER_1, MULTI_PROCESSING, HIGH_BAY);
          }
          runs.add(plant(Runs.execute(setup)));
        }
        assertEquals(runs.get(0), runs.get(1));
        assertEquals(runs.get(0), runs.get(2));
      }
    }
    Runs.Setup other = new Runs.Setup().partial(HIGH_BAY).workpieces(20, 20).errors(0.1, 0).recovery(100, 100);
    assertTrue(!plant(Runs.execute(other.order(BatchOrder.RANDOM, 1)))
        .equals(plant(Runs.execute(other.order(BatchOrder.RANDOM, 2)))), "another seed, another run");
  }

  @Test
  void aGripperProcesses1000WorkpiecesInUnder3Seconds() {
    long start = System.nanoTime();
    Runs.Record run = Runs.execute(new Runs.Setup().partial(VACUUM_GRIPPER_1).workpieces(1_000, 0));
    long milliseconds = (System.nanoTime() - start) / 1_000_000;

    assertEquals(1_000, run.results.get(VACUUM_GRIPPER_1).processedPackagesCount());
    assertEquals(7_000_000, run.results.get(VACUUM_GRIPPER_1).simulatedDurationMs());
    assertTrue(milliseconds < 3_000, milliseconds + " ms");
    // 7,000 s of plant time at speed 10,000 take at least 0.7 s
    assertTrue(milliseconds >= 700, milliseconds + " ms");
  }

  private static Runs.Record stopAfter(Runs.Setup setup, long milliseconds) throws InterruptedException {
    Runs.Record record = new Runs.Record();
    SimulationEngine engine = new SimulationEngine(setup.parameters(), record);
    engine.start();
    Thread.sleep(milliseconds);
    assertEquals(RunStatus.RUNNING, engine.result().status());
    long asked = System.nanoTime();
    engine.stop();
    Runs.await(engine, Duration.ofSeconds(5));
    assertTrue(System.nanoTime() - asked < 1_000_000_000L, "a stop takes less than 1 s");
    assertEquals(RunStatus.FAILED, record.run.status());
    assertEquals("Stopped by user", record.run.failureReason());
    return record;
  }

  @Test
  void ac10StoppingAFullRunAtSpeed1() throws InterruptedException {
    Runs.Record run = stopAfter(new Runs.Setup().speed(1).workpieces(50, 50), 5_000);

    assertEquals(List.of(SORTING_LINE), run.started);
    assertEquals(ProcessState.ERROR, run.states.get(SORTING_LINE));
    assertEquals("Stopped by user", run.lastLine(SORTING_LINE));
    assertEquals(0, run.results.get(SORTING_LINE).durationSec());
    assertEquals(1, run.results.get(SORTING_LINE).processedPackagesCount());
    assertEquals(1, run.run.countMachines());
    assertEquals(5, run.run.durationSec(), 1);
  }

  @Test
  void aStopAtHighSpeedEndsEverySlotAndIsLoggedOnce() throws InterruptedException {
    Runs.Record run = stopAfter(new Runs.Setup().partial(SORTING_LINE, CONVEYOR_BELT, HIGH_BAY)
        .workpieces(1_000_000, 0), 300);

    assertEquals(3, run.ended.size());
    for (SlotType slot : run.ended) {
      assertEquals(ProcessState.ERROR, run.states.get(slot));
      assertEquals(0, run.results.get(slot).durationSec());
      assertTrue(run.results.get(slot).processedPackagesCount() > 0);
    }
    assertEquals(0, run.linesStartingWith(SORTING_LINE, "Stopped by user"));
    assertEquals(0, run.linesStartingWith(CONVEYOR_BELT, "Stopped by user"));
    assertEquals(1, run.linesStartingWith(HIGH_BAY, "Stopped by user"));
    assertEquals("Stopped by user", run.lastLine(HIGH_BAY));
  }

  @Test
  void aStopDuringARecoveryKeepsTheErrorButNotItsDowntime() throws InterruptedException {
    Runs.Record run = stopAfter(new Runs.Setup().speed(1).partial(CONVEYOR_BELT).errors(1, 0).recovery(5, 60_000),
        1_200);

    assertEquals(1, run.results.get(CONVEYOR_BELT).errorCount());
    assertEquals(0, run.results.get(CONVEYOR_BELT).downtimeMs());
    assertEquals(500, run.results.get(CONVEYOR_BELT).simulatedDurationMs());
  }

  @Test
  void aStopOfAnEndedRunChangesNothing() {
    Runs.Record record = new Runs.Record();
    SimulationEngine engine = new SimulationEngine(new Runs.Setup().parameters(), record);
    engine.start();
    Runs.await(engine, Duration.ofSeconds(10));

    engine.stop();

    assertEquals(RunStatus.FINISHED, engine.result().status());
  }

  @Test
  void aVerboseRunLogsWorkpiecesAndStatesAndKeeps400LinesPerSlot() {
    Runs.Record run = Runs.execute(new Runs.Setup().partial(SORTING_LINE, CONVEYOR_BELT).workpieces(100, 100)
        .verbose());

    for (SlotType slot : run.ended) {
      String[] kept = run.logs.get(slot).text().split("\n");
      assertEquals(400, kept.length);
      assertTrue(kept[0].matches("\\d+ lines skipped"), kept[0]);
      assertTrue(kept[1].matches("\\d\\d:\\d\\d:\\d\\d\\.\\d{3} .+"), kept[1]);
      assertTrue(kept[399].endsWith("Slot finished: 200 of 200 workpieces processed"), kept[399]);
      assertEquals(200, run.linesStartingWith(slot, "Started workpiece"));
      assertEquals(200L * slot.transitions().size(), run.linesStartingWith(slot, "State "));
    }

    Runs.Record quiet = Runs.execute(new Runs.Setup().partial(CONVEYOR_BELT));
    assertEquals(List.of("Slot finished: 2 of 2 workpieces processed"), quiet.lines.get(CONVEYOR_BELT));
  }
}
