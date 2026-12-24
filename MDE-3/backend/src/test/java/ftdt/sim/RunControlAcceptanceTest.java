package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.MachineData;
import ftdt.SimulationRun;
import ftdt.ingest.LiveTwinInitializer;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.util.ArrayList;
import java.util.List;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** AC-7 (stop), AC-8 / PER-3 (speed independence) and ING-9 (live twins untouched). */
class RunControlAcceptanceTest extends FtdtMockTestSetup {

  RunControlAcceptanceTest() {
    super(ClientSetup.of(0));
  }

  private static void assertWithin(double expected, double actual, double fraction, String what) {
    assertTrue(Math.abs(actual - expected) <= expected * fraction,
        what + ": expected " + expected + " +/- " + fraction * 100 + " % but was " + actual);
  }

  private static void runToEnd(RunController c, RunControllerTest.FakeClock clock) {
    while (c.isActive()) {
      clock.advance(50);
      c.tick();
    }
  }

  @Test
  void ac7AStoppedRunHasTheResultsOfTheElapsedTime() {
    getBackend().activate();
    RunControllerTest.FakeClock clock = new RunControllerTest.FakeClock();
    RunController c = new RunController(clock, new RunControllerTest.RecordingSink());
    // AC-3 parameters: T = 10 min, g = 3, speed 20; stopped after 15 s of real time
    assertTrue(c.start(RunControllerTest.params(10, 20, 3.0)));
    long id = c.status().activeRunId;
    for (int i = 0; i < 300; i++) {
      clock.advance(50);
      c.tick();
    }
    c.stop();

    assertFalse(c.status().runActive);
    SimulationRun run = FtdtManager.simulationRunOpt(id).get();
    assertFalse(run.isRunning());
    assertEquals(2, run.getGeneratedPackages());
    assertEquals(4, run.getExpectedPackages(), "T stays the configured 10 minutes");
    assertWithin(20.26, run.getTotalEnergy(), 0.05, "total energy");
    assertEquals(15_000L, run.getDuration());
    assertEquals(1, c.status().completedPackages);
  }

  private static SimulationRun fullRun(int speed) {
    RunControllerTest.FakeClock clock = new RunControllerTest.FakeClock();
    RunController c = new RunController(clock, new RunControllerTest.RecordingSink());
    // AC-5 parameters: T = 150 min, g = 1.0, all multipliers 1.0
    assertTrue(c.start(RunControllerTest.params(150, speed, 1.0)));
    long id = c.status().activeRunId;
    runToEnd(c, clock);
    return FtdtManager.simulationRunOpt(id).get();
  }

  @Test
  void ac8TheResultDoesNotDependOnTheSpeed() {
    getBackend().activate();
    SimulationRun slow = fullRun(10);
    SimulationRun fast = fullRun(500);
    assertEquals(150L * 60_000L / 10, slow.getDuration(), "15 minutes real at s = 10");
    assertEquals(150L * 60_000L / 500, fast.getDuration(), "18 seconds real at s = 500");
    assertWithin(slow.getGeneratedPackages(), fast.getGeneratedPackages(), 0.05, "generated");
    assertWithin(slow.getTotalEnergy(), fast.getTotalEnergy(), 0.05, "total energy");
    assertWithin(86, slow.getGeneratedPackages(), 0.05, "AC-5 generated");
    assertWithin(731.10, slow.getTotalEnergy(), 0.05, "AC-5 total energy");
    assertEquals(Math.round(slow.getTotalEnergy() * 1000), Math.round(fast.getTotalEnergy() * 1000),
        "in fact identical, the engine does not depend on pacing");
  }

  @Test
  void theLiveTwinsDoNotChangeDuringARun() {
    getBackend().activate();
    LiveTwinInitializer.ensureTwins();
    List<String> before = twinValues();
    assertEquals(6, before.size(), "six twins, no snapshots yet");

    RunControllerTest.FakeClock clock = new RunControllerTest.FakeClock();
    RunController c = new RunController(clock, new RunControllerTest.RecordingSink());
    assertTrue(c.start(RunControllerTest.params(60, 500, 1.5)));
    runToEnd(c, clock);

    assertEquals(before, twinValues());
    assertEquals(6, twinValues().size(), "no twin or snapshot was added");
  }

  private static void add(List<String> values, String kind, List<? extends MachineData> list) {
    for (MachineData d : list) {
      values.add(kind + " " + d.getGemId() + " " + d.getMachineName() + " " + d.getState() + " "
          + d.getTimestamp());
    }
  }

  /** Every live twin and snapshot with identity, state and timestamp. */
  private static List<String> twinValues() {
    List<String> values = new ArrayList<>();
    add(values, "twin", FtdtManager.getSortingLineTwinList());
    add(values, "twin", FtdtManager.getVacuumGripperTwinList());
    add(values, "twin", FtdtManager.getConveyorBeltTwinList());
    add(values, "twin", FtdtManager.getMultiProcessingTwinList());
    add(values, "twin", FtdtManager.getHighBayTwinList());
    add(values, "snapshot", FtdtManager.getSortingLineSnapshotList());
    add(values, "snapshot", FtdtManager.getVacuumGripperSnapshotList());
    add(values, "snapshot", FtdtManager.getConveyorBeltSnapshotList());
    add(values, "snapshot", FtdtManager.getMultiProcessingSnapshotList());
    add(values, "snapshot", FtdtManager.getHighBaySnapshotList());
    return values;
  }
}
