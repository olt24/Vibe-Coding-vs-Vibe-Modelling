package ftdt.sim;

import ftdt.Colour;
import ftdt.FtdtManager;
import ftdt.FtdtServerApplication;
import ftdt.SimPackage;
import ftdt.SimulationService;
import ftdt.ingest.MachineCatalog;
import ftdt.test_infrastructure.FtdtSQLDBTestSetup;
import org.junit.jupiter.api.Test;
import umlp.test_rte.ClientSetup;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import java.util.stream.LongStream;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

/** The tracked packages of runs driven with a clock that only moves when the test says so. */
class PackageMirrorTest extends FtdtSQLDBTestSetup {

  private long realMs;
  private final RunController controller =
      new RunController(() -> realMs * 1_000_000, LocalDateTime::now, new SharedRandom(7));

  PackageMirrorTest() {
    super(ClientSetup.of(0));
  }

  private static RunParameters parameters(int hours, int speed, double interval) {
    return new RunParameters(0, hours, 0, speed, interval, Collections.nCopies(6, 1.0));
  }

  private static SimulationService service() {
    return FtdtManager.getSimulationService();
  }

  private static List<SimPackage> tracked() {
    return FtdtManager.getSimPackageList().stream()
        .sorted(Comparator.comparingLong(SimPackage::getPackageId))
        .collect(Collectors.toList());
  }

  private void passUntil(long millis) {
    while (realMs < millis) {
      realMs += Math.min(250, millis - realMs);
      controller.tick();
    }
  }

  private static void assertPackage(SimPackage p, String machine, int progress, boolean completed) {
    assertEquals(machine, p.getMachineName());
    assertEquals(progress, p.getProgressPercent());
    assertEquals(completed, p.isCompleted());
  }

  @Test
  void followsAPackageThroughTheLine() {
    getBackend().activate();
    controller.start(parameters(1, 1, 5.0));

    assertEquals(1, tracked().size());
    assertNotEquals(Colour.NONE, tracked().get(0).getColour());
    assertPackage(tracked().get(0), "SortingLine01", 0, false);

    passUntil(35_000);
    assertPackage(tracked().get(0), "ConveyorBelt01", 33, false);

    passUntil(175_000);
    assertPackage(tracked().get(0), "HighBay01", 100, true);
  }

  @Test
  void keepsOnlyTheMostRecentPackages() {
    getBackend().activate();
    controller.start(parameters(23, 500, 2.5));

    while (service().getGeneratedPackages() < 150) {
      realMs += 250;
      controller.tick();
      assertTrue(tracked().size() <= SimConstants.MAX_PACKETS);
    }

    assertEquals(150, service().getGeneratedPackages());
    List<SimPackage> packages = tracked();
    assertEquals(100, packages.size());
    assertEquals(LongStream.range(50, 150).boxed().collect(Collectors.toList()),
        packages.stream().map(SimPackage::getPackageId).collect(Collectors.toList()));
    Set<String> occupied = new HashSet<>();
    for (SimPackage p : packages) {
      assertTrue(MachineCatalog.machineNames().contains(p.getMachineName()), p.getMachineName());
      if (p.isCompleted()) {
        assertEquals(100, p.getProgressPercent());
        assertEquals("HighBay01", p.getMachineName());
      } else {
        assertTrue(List.of(0, 17, 33, 50, 67, 83).contains(p.getProgressPercent()), "" + p.getProgressPercent());
        assertTrue(occupied.add(p.getMachineName()), "two packages in " + p.getMachineName());
      }
    }
    assertEquals(service().getGeneratedPackages() - service().getCompletedPackages(), occupied.size());
  }

  @Test
  void theNextRunStartsWithoutEarlierPackages() {
    getBackend().activate();
    controller.start(parameters(1, 100, 1.0));
    passUntil(10_000);
    controller.stop();
    List<Long> earlier = tracked().stream().map(SimPackage::getGemId).collect(Collectors.toList());
    assertTrue(earlier.size() > 1, "the packages stay until the next run");

    controller.start(parameters(1, 100, 1.0));

    assertEquals(1, tracked().size());
    assertEquals(0, tracked().get(0).getPackageId());
    assertTrue(!earlier.contains(tracked().get(0).getGemId()));
  }

  @Test
  void aStartOfTheBackendRemovesThePackages() {
    getBackend().activate();
    controller.start(parameters(1, 100, 1.0));
    passUntil(5_000);
    assertTrue(tracked().size() > 1);

    new FtdtServerApplication() {
      {
        initEntities();
      }
    };

    assertEquals(new ArrayList<>(), tracked());
  }
}
