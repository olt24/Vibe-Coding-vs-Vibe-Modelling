package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.FtdtManager;
import ftdt.SimPackage;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.TreeMap;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** Run control drives the package mirror (SRS SIM-8) with a fake clock. */
class RunControllerPackagesTest extends FtdtMockTestSetup {

  private final RunControllerTest.FakeClock clock = new RunControllerTest.FakeClock();
  private final RunControllerTest.RecordingSink sink = new RunControllerTest.RecordingSink();

  RunControllerPackagesTest() {
    super(ClientSetup.of(0));
  }

  /** Records the calls so that the order and the number of syncs can be checked. */
  static final class RecordingMirror implements PackageMirror {
    final List<String> calls = new ArrayList<>();
    int packagesSeenAtLastSync;

    @Override
    public void clear() {
      calls.add("clear");
    }

    @Override
    public void sync(SimulationEngine engine) {
      calls.add("sync");
      packagesSeenAtLastSync = engine.generatedPackages();
    }

    int count(String call) {
      int n = 0;
      for (String c : calls) {
        if (c.equals(call)) {
          n++;
        }
      }
      return n;
    }
  }

  private RunController controller(PackageMirror mirror) {
    return new RunController(clock, sink, RunPersistence.STORE, mirror);
  }

  private static TreeMap<Long, SimPackage> byId() {
    TreeMap<Long, SimPackage> map = new TreeMap<>();
    for (SimPackage p : FtdtManager.getSimPackageList()) {
      map.put(p.getPackageId(), p);
    }
    return map;
  }

  private void runToEnd(RunController c, long limitMs) {
    long spent = 0;
    while (c.isActive() && spent < limitMs) {
      clock.advance(50);
      spent += 50;
      c.tick();
    }
  }

  // ----------------------------------------------------------------- order of calls

  @Test
  void clearAndFirstSyncAtStartThenSyncsWithTheStatusStepAndAFinalOne() {
    getBackend().activate();
    RecordingMirror mirror = new RecordingMirror();
    RunController c = controller(mirror);
    assertTrue(c.start(RunControllerTest.params(10, 20, 3.0)));
    assertEquals(Arrays.asList("clear", "sync"), mirror.calls, "package 0 is mirrored at once");
    for (int i = 0; i < 20; i++) { // one second of real time in 50 ms ticks
      clock.advance(50);
      c.tick();
    }
    assertEquals(1 + 4, mirror.count("sync"), "one sync per 250 ms status step");
    assertEquals(1, mirror.count("clear"));
    c.stop();
    assertEquals(1 + 4 + 1, mirror.count("sync"), "and a final one when the run ends");
    assertEquals("sync", mirror.calls.get(mirror.calls.size() - 1));
  }

  @Test
  void theFinalSyncSeesTheFinishedEngine() {
    getBackend().activate();
    RecordingMirror mirror = new RecordingMirror();
    RunController c = controller(mirror);
    c.start(RunControllerTest.params(5, 500, 5.0));
    runToEnd(c, 10_000);
    assertFalse(c.isActive());
    assertEquals(1, mirror.packagesSeenAtLastSync);
  }

  @Test
  void aResetClearsTheMirror() {
    getBackend().activate();
    RecordingMirror mirror = new RecordingMirror();
    controller(mirror).reset();
    assertEquals(Arrays.asList("clear"), mirror.calls);
  }

  // ----------------------------------------------------------------- real mirror

  @Test
  void thePackageObjectsAppearAtStartAndFollowTheRun() {
    getBackend().activate();
    RunController c = controller(new SimPackageMirror());
    assertTrue(c.start(RunControllerTest.params(10, 20, 3.0)));
    assertEquals(1, byId().size());
    assertEquals("SortingLine01", byId().get(0L).getMachineName());
    clock.advance(5_000); // 100 simulated seconds
    c.tick();
    SimPackage p = byId().get(0L);
    assertEquals("MultiProcessing01", p.getMachineName());
    assertEquals(67, p.getProgressPercent(), "four of six transfers");
    clock.advance(5_000); // 200 simulated seconds: the first package is stored by then
    c.tick();
    assertTrue(byId().get(0L).isCompleted());
    assertEquals("HighBay01", byId().get(0L).getMachineName());
    assertEquals(2, byId().size(), "the second package was created at 3 minutes");
  }

  @Test
  void aNewRunRemovesThePackagesOfTheEarlierOne() {
    getBackend().activate();
    RunController c = controller(new SimPackageMirror());
    c.start(RunControllerTest.params(10, 500, 3.0));
    runToEnd(c, 20_000);
    assertTrue(byId().size() >= 3, "the ended run keeps its packages visible");
    assertTrue(c.start(RunControllerTest.params(10, 20, 3.0)));
    assertEquals(1, byId().size(), "only package 0 of the new run");
    assertEquals(0L, byId().firstKey());
    assertEquals("SortingLine01", byId().get(0L).getMachineName());
  }

  @Test
  void aHundredPackagesAtMostEvenInAVeryLongRun() {
    getBackend().activate();
    RunController c = controller(new SimPackageMirror());
    // 2 days at speed 500 (346 s of fake time): many packages, thousands of status steps
    c.start(new RunParameters(2, 0, 0, 500, 1.0, RunControllerTest.ones()));
    long start = System.nanoTime();
    runToEnd(c, 400_000);
    long ms = (System.nanoTime() - start) / 1_000_000;
    assertFalse(c.isActive());
    int generated = c.status().generatedPackages;
    assertTrue(generated > 1_000, "generated " + generated);
    TreeMap<Long, SimPackage> objects = byId();
    assertEquals(100, objects.size());
    assertEquals((long) generated - 100, objects.firstKey());
    assertEquals((long) generated - 1, objects.lastKey());
    assertTrue(ms < 20_000, "the run with its mirror took " + ms + " ms");
  }

  // ----------------------------------------------------------------- failures

  @Test
  void aFailingMirrorDoesNotStopTheRunOrTheStatus() {
    getBackend().activate();
    PackageMirror failing = new PackageMirror() {
      @Override
      public void clear() {
        throw new IllegalStateException("mirror down");
      }

      @Override
      public void sync(SimulationEngine engine) {
        throw new IllegalStateException("mirror down");
      }
    };
    RunController c = controller(failing);
    assertTrue(c.start(RunControllerTest.params(5, 500, 5.0)), "the start still works");
    runToEnd(c, 10_000);
    assertFalse(c.isActive(), "the run still ends");
    assertEquals(1, c.status().generatedPackages);
    long id = c.status().lastEndedRunId;
    assertFalse(FtdtManager.simulationRunOpt(id).get().isRunning(), "and its results are stored");
  }
}
