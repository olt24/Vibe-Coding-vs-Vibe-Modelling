package ftdt.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.SimPackage;
import ftdt.sim.RunClock;
import ftdt.sim.SharedRandom;
import ftdt.test_infrastructure.FtdtMockTestSetup;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.TreeSet;
import org.junit.jupiter.api.AfterEach;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

/** SIM-8: the engine's packages are mirrored into SimPackage objects, at most MAX_PACKETS. */
class PackageMirrorTest extends FtdtMockTestSetup {

  /** A clock that only moves when the test says so. */
  static final class TestClock implements RunClock {
    private long now = 5_000_000L;

    @Override
    public long nowMillis() {
      return now;
    }

    void advance(long millis) {
      now += millis;
    }
  }

  private final TestClock clock = new TestClock();
  private RunController controller;

  PackageMirrorTest() {
    super(ClientSetup.of(0));
  }

  @BeforeEach
  void setUp() {
    getBackend().activate();
    controller = new RunController(clock, false, new SingletonRunStatusSink(),
        () -> new SharedRandom(1));
  }

  @AfterEach
  void tearDown() {
    if (controller != null) {
      controller.shutdown();
    }
  }

  private static List<Double> ones() {
    return new ArrayList<>(Arrays.asList(1.0, 1.0, 1.0, 1.0, 1.0, 1.0));
  }

  /** T = 150 minutes, g = 1.0, at speed 60: one simulated minute per real second. */
  private void startDefaultLength() {
    assertEquals(null, controller.start(0, 2, 30, 60, 1.0, ones()));
  }

  /** Moves the fake clock by the real milliseconds in steps of 250 ms and ticks the controller. */
  private void run(long realMillis) {
    for (long done = 0; done < realMillis; done += 250) {
      clock.advance(250);
      controller.tick();
    }
  }

  private static List<SimPackage> stored() {
    List<SimPackage> list = new ArrayList<>();
    for (Long id : FtdtManager.getSimPackageList().getIDs()) {
      list.add(FtdtManager.getSimPackageSure(id));
    }
    return list;
  }

  @Test
  void aFewPackagesAreMirroredWithAllTheirFields() {
    startDefaultLength();
    run(30_000); // 30 simulated minutes
    List<SimPackage> packages = stored();
    int generated = FtdtManager.getSimulationService().getGeneratedPackages();
    assertTrue(generated > 5, "generated " + generated);
    assertEquals(generated, packages.size());
    for (SimPackage p : packages) {
      assertNotEquals(Colour.NONE, p.getColour());
      assertTrue(p.getProgressPercent() >= 0 && p.getProgressPercent() <= 100);
      assertFalse(p.getMachineName().isEmpty());
      if (p.isCompleted()) {
        assertEquals(100, p.getProgressPercent());
        assertEquals("HighBay01", p.getMachineName());
      } else {
        assertTrue(p.getProgressPercent() < 100);
      }
    }
  }

  @Test
  void aboveOneHundredPackagesExactly100RemainWithTheHighestIds() {
    // the line generates about 86 packages in 150 minutes, so run 6 simulated hours
    assertEquals(null, controller.start(0, 6, 0, 60, 1.0, ones()));
    run(360_000);
    int generated = FtdtManager.getSimulationService().getGeneratedPackages();
    assertTrue(generated >= 150, "generated " + generated);
    List<SimPackage> packages = stored();
    assertEquals(100, packages.size());
    TreeSet<Long> ids = new TreeSet<>();
    for (SimPackage p : packages) {
      ids.add(p.getPackageId());
    }
    assertEquals(generated - 100L, ids.first().longValue());
    assertEquals(generated - 1L, ids.last().longValue());
    assertEquals(100, ids.size());
  }

  @Test
  void aPackageIsUpdatedWhileItTravelsAndNeverDuplicated() {
    startDefaultLength();
    run(2_000);
    long firstId = new TreeSet<>(idsOf(stored())).first();
    SimPackage first = null;
    for (SimPackage p : stored()) {
      if (p.getPackageId() == firstId) {
        first = p;
      }
    }
    int before = first.getProgressPercent();
    run(20_000);
    assertTrue(first.getProgressPercent() >= before);
    int count = 0;
    for (SimPackage p : stored()) {
      if (p.getPackageId() == firstId) {
        count++;
      }
    }
    assertEquals(1, count);
    assertTrue(first.isCompleted() || first.getProgressPercent() > before);
  }

  private static List<Long> idsOf(List<SimPackage> packages) {
    List<Long> ids = new ArrayList<>();
    for (SimPackage p : packages) {
      ids.add(p.getPackageId());
    }
    return ids;
  }

  @Test
  void aNewRunDeletesThePackagesOfTheEarlierRun() {
    startDefaultLength();
    run(40_000);
    assertFalse(stored().isEmpty());
    controller.stop();
    assertFalse(stored().isEmpty(), "the packages of an ended run stay until the next start");
    assertEquals(null, controller.start(0, 2, 30, 60, 1.0, ones()));
    for (SimPackage p : stored()) {
      assertTrue(p.getPackageId() <= 2, "only packages of the new run: " + p.getPackageId());
    }
  }

  @Test
  void clearingRemovesStrayPackagesAtStartUp() {
    FtdtManager.simPackageBuilder().packageId(77L).colour(Colour.RED).machineName("SortingLine01")
        .progressPercent(10).completed(false).build().get();
    assertEquals(1, stored().size());
    new SingletonRunStatusSink().clearPackages();
    assertEquals(0, stored().size());
  }
}
