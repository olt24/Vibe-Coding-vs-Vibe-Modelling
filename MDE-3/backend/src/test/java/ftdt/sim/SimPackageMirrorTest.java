package ftdt.sim;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.SimPackage;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.TreeMap;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** The mirror of the engine's packages (SRS SIM-8) with the mock manager. */
class SimPackageMirrorTest extends FtdtMockTestSetup {

  SimPackageMirrorTest() {
    super(ClientSetup.of(0));
  }

  private static List<Double> ones() {
    return Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0);
  }

  private static SimulationEngine engine(int minutes, double g, long seed) {
    return new SimulationEngine(minutes * 60_000L, g, ones(), new SharedRandom(seed));
  }

  private static TreeMap<Long, SimPackage> byId() {
    TreeMap<Long, SimPackage> map = new TreeMap<>();
    for (SimPackage p : FtdtManager.getSimPackageList()) {
      map.put(p.getPackageId(), p);
    }
    return map;
  }

  // ----------------------------------------------------------------- the window

  @Test
  void aHundredAndFiftyPackagesLeaveExactlyTheHundredNewest() {
    getBackend().activate();
    SimulationEngine e = engine(360, 1.0, 3);
    e.advanceTo(360 * 60_000L);
    int n = e.generatedPackages();
    assertTrue(n > 150, "the run generated " + n + " packages");
    new SimPackageMirror().sync(e);

    TreeMap<Long, SimPackage> objects = byId();
    assertEquals(100, objects.size());
    assertEquals((long) n - 100, objects.firstKey());
    assertEquals((long) n - 1, objects.lastKey());
    for (long id = n - 100; id < n; id++) {
      assertTrue(objects.containsKey(id), "package " + id);
    }
  }

  @Test
  void theWindowSlidesAndDeletesTheOldOnes() {
    getBackend().activate();
    SimulationEngine e = engine(360, 1.0, 3);
    SimPackageMirror mirror = new SimPackageMirror();
    e.advanceTo(200 * 60_000L);
    mirror.sync(e);
    assertEquals(Math.min(100, e.generatedPackages()), byId().size());
    e.advanceTo(360 * 60_000L);
    mirror.sync(e);
    int after = e.generatedPackages();
    TreeMap<Long, SimPackage> objects = byId();
    assertEquals(100, objects.size());
    assertEquals((long) after - 100, objects.firstKey());
    assertEquals((long) after - 1, objects.lastKey());
  }

  @Test
  void fewPackagesAreAllMirrored() {
    getBackend().activate();
    SimulationEngine e = engine(10, 3, 1);
    e.advanceTo(10 * 60_000L);
    new SimPackageMirror().sync(e);
    assertEquals(e.generatedPackages(), byId().size());
    assertEquals(0L, byId().firstKey());
  }

  // ----------------------------------------------------------------- values

  @Test
  void aNewPackageIsHeldByTheSortingLineWithProgressZero() {
    getBackend().activate();
    SimulationEngine e = engine(5, 5, 1);
    new SimPackageMirror().sync(e);
    SimPackage p = byId().get(0L);
    assertEquals("SortingLine01", p.getMachineName());
    assertEquals(0, p.getProgressPercent());
    assertFalse(p.isCompleted());
  }

  @Test
  void progressAndMachineFollowThePackageThroughTheLine() {
    getBackend().activate();
    SimulationEngine e = engine(5, 5, 1);
    SimPackageMirror mirror = new SimPackageMirror();
    // transfers E1 to E6 of the first package at these simulated times (ms)
    long[] times = {17_280, 33_280, 42_280, 47_280, 135_280, 141_280};
    String[] machines = {"VacuumGripper02", "ConveyorBelt01", "VacuumGripper01",
        "MultiProcessing01", "VacuumGripper01", "HighBay01"};
    // transfers / 6: 17, 33, 50, 67, 83, 100 percent
    int[] progress = {17, 33, 50, 67, 83, 100};
    for (int i = 0; i < times.length; i++) {
      e.advanceTo(times[i]);
      mirror.sync(e);
      SimPackage p = byId().get(0L);
      assertEquals(machines[i], p.getMachineName(), "after transfer " + (i + 1));
      assertEquals(progress[i], p.getProgressPercent(), "after transfer " + (i + 1));
      assertFalse(p.isCompleted(), "still being stored after transfer " + (i + 1));
    }
    e.advanceTo(173_280);
    mirror.sync(e);
    SimPackage done = byId().get(0L);
    assertTrue(done.isCompleted());
    assertEquals(100, done.getProgressPercent());
    assertEquals("HighBay01", done.getMachineName());
  }

  @Test
  void theColoursAreMapped() {
    getBackend().activate();
    SimulationEngine e = engine(60, 1.0, 5);
    e.advanceTo(60 * 60_000L);
    new SimPackageMirror().sync(e);
    List<Colour> seen = new ArrayList<>();
    for (SimPackage p : FtdtManager.getSimPackageList()) {
      Package source = e.packages().get(p.getPackageId().intValue());
      assertEquals(source.colour().name(), p.getColour().name());
      if (!seen.contains(p.getColour())) {
        seen.add(p.getColour());
      }
    }
    assertEquals(3, seen.size(), "all three colours occur");
    assertFalse(seen.contains(Colour.NONE));
  }

  // ----------------------------------------------------------------- writes and clearing

  @Test
  void anUnchangedPackageCausesNoWrites() {
    getBackend().activate();
    SimulationEngine e = engine(5, 5, 1);
    SimPackageMirror mirror = new SimPackageMirror();
    mirror.sync(e);
    assertEquals(1, mirror.lastSyncWrites(), "the creation");
    mirror.sync(e);
    assertEquals(0, mirror.lastSyncWrites(), "nothing changed");
    e.advanceTo(10_000); // still in the sorting line
    mirror.sync(e);
    assertEquals(0, mirror.lastSyncWrites());
    e.advanceTo(17_280); // E1 moves it to VacuumGripper02: machine and progress change
    mirror.sync(e);
    assertEquals(2, mirror.lastSyncWrites(), "machine and progress");
  }

  @Test
  void onlyChangedPackagesAreWritten() {
    getBackend().activate();
    SimulationEngine e = engine(60, 1.0, 5);
    SimPackageMirror mirror = new SimPackageMirror();
    e.advanceTo(30 * 60_000L);
    mirror.sync(e);
    mirror.sync(e);
    assertEquals(0, mirror.lastSyncWrites());
    e.advanceTo(30 * 60_000L + 5_000);
    mirror.sync(e);
    assertTrue(mirror.lastSyncWrites() <= 12,
        "only the few packages that moved: " + mirror.lastSyncWrites());
  }

  @Test
  void clearRemovesEveryPackageObject() {
    getBackend().activate();
    SimulationEngine e = engine(60, 1.0, 5);
    e.advanceTo(60 * 60_000L);
    SimPackageMirror mirror = new SimPackageMirror();
    mirror.sync(e);
    assertTrue(byId().size() > 0);
    mirror.clear();
    assertEquals(0, byId().size());
    mirror.sync(e); // can be used again
    assertTrue(byId().size() > 0);
  }

  @Test
  void aFreshMirrorClearsObjectsOfAnEarlierOne() {
    getBackend().activate();
    SimulationEngine e = engine(60, 1.0, 5);
    e.advanceTo(60 * 60_000L);
    new SimPackageMirror().sync(e);
    assertTrue(byId().size() > 0);
    new SimPackageMirror().clear(); // the backend after a restart knows nothing of its objects
    assertEquals(0, byId().size());
  }

  @Test
  void aLongRunIsMirroredFast() {
    getBackend().activate();
    SimulationEngine e = engine(60 * 24 * 30, 1.0, 9); // 30 days
    e.advanceTo(60L * 24 * 30 * 60_000L);
    assertTrue(e.generatedPackages() > 20_000);
    SimPackageMirror mirror = new SimPackageMirror();
    long start = System.nanoTime();
    for (int i = 0; i < 50; i++) {
      mirror.sync(e);
    }
    long ms = (System.nanoTime() - start) / 1_000_000;
    assertEquals(100, byId().size());
    assertTrue(ms < 2_000, "50 syncs of a run with " + e.generatedPackages()
        + " packages took " + ms + " ms");
  }
}
